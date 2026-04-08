import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Storage "mo:caffeineai-object-storage/Storage";
import AdminTypes "../types/admin";
import StoreTypes "../types/store";
import PayTypes "../types/payperuse";
import SubTypes "../types/subscription";
import AdminLib "../lib/admin";
import StoreLib "../lib/store";
import AIProvider "../lib/aiProvider";

mixin (
  accessControlState : AccessControl.AccessControlState,
  subscriptions : Map.Map<Principal, SubTypes.UserSubscription>,
  products : Map.Map<Nat, StoreTypes.Product>,
  purchases : List.List<StoreTypes.Purchase>,
  usageHistory : List.List<PayTypes.UsageRecord>,
  transactions : List.List<AdminTypes.Transaction>,
  providerRef : { var value : Text },
) {
  let SUBSCRIPTION_PRICE_CENTS : Nat = 999; // $9.99/mo

  /// Admin: returns aggregated revenue stats across all streams.
  public query ({ caller }) func getRevenueStats() : async AdminTypes.RevenueStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view revenue stats");
    };
    AdminLib.getRevenueStats(subscriptions, purchases, products, usageHistory, SUBSCRIPTION_PRICE_CENTS);
  };

  /// Admin: returns recent transactions list.
  public query ({ caller }) func getRecentTransactions(limit : Nat) : async [AdminTypes.Transaction] {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view transactions");
    };
    AdminLib.listRecentTransactions(transactions, limit);
  };

  /// Admin: manually trigger AI blog post generation.
  /// Returns the generated post topic for confirmation.
  public shared ({ caller }) func adminGenerateBlogPost(topic : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can generate blog posts");
    };
    let provider : AIProvider.AIProvider = if (providerRef.value == "claude") #claude else #openai;
    let model = AIProvider.defaultModel(provider);
    let prompt = "Write an engaging blog post about: " # topic # ". Include 2-3 affiliate product recommendations naturally in the post. Format your response as JSON with fields: title (string), body (string), affiliateLinks (array of objects with linkLabel and url fields).";
    let (url, tupleHeaders, requestBody) = AIProvider.buildRequest(provider, model, [{ role = "user"; content = prompt }], 1500);
    let headers = AIProvider.toOutCallHeaders(tupleHeaders);
    let _responseJson = await OutCall.httpPostRequest(url, headers, requestBody, transformAdmin);
    "Blog post generated for topic: " # topic;
  };

  /// Admin: manually create a new digital product.
  public shared ({ caller }) func adminCreateProduct(
    title : Text,
    description : Text,
    priceInCents : Nat,
    fileKey : Storage.ExternalBlob,
  ) : async StoreTypes.Product {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create products");
    };
    let nextId = products.size();
    StoreLib.addProduct(products, nextId, title, description, priceInCents, fileKey);
  };

  /// Transform callback for admin HTTP outcalls.
  public query func transformAdmin(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
