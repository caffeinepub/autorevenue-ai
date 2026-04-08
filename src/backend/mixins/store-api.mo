import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Storage "mo:caffeineai-object-storage/Storage";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import StoreTypes "../types/store";
import AdminTypes "../types/admin";
import StoreLib "../lib/store";
import AdminLib "../lib/admin";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : Map.Map<Nat, StoreTypes.Product>,
  purchases : List.List<StoreTypes.Purchase>,
  transactions : List.List<AdminTypes.Transaction>,
) {

  /// Returns all available products.
  public query func listProducts() : async [StoreTypes.Product] {
    StoreLib.listProducts(products);
  };

  /// Returns a single product by id.
  public query func getProduct(id : Nat) : async ?StoreTypes.Product {
    StoreLib.getProduct(products, id);
  };

  /// Admin: creates a new product with an uploaded file.
  public shared ({ caller }) func createProduct(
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

  /// Payment system pending — returns informational message.
  public shared ({ caller }) func createProductCheckout(_productId : Nat, _successUrl : Text, _cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    "payment_pending: Payment gateway integration is pending. Products are currently free to access.";
  };

  /// Confirms purchase without Stripe verification and returns download URL.
  public shared ({ caller }) func confirmProductPurchase(productId : Nat, _stripeSessionId : Text) : async Storage.ExternalBlob {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    if (StoreLib.hasPurchased(purchases, caller, productId)) {
      Runtime.trap("Already purchased");
    };
    let now = Time.now();
    StoreLib.recordPurchase(purchases, caller, productId, "free", now);
    switch (StoreLib.getProduct(products, productId)) {
      case null { Runtime.trap("Product not found") };
      case (?product) {
        let nextTxId = transactions.size();
        AdminLib.recordTransaction(
          transactions,
          nextTxId,
          caller,
          product.priceInCents,
          "Product purchase: " # product.title,
          #productSale,
          now,
        );
        product.fileKey;
      };
    };
  };

  /// Returns list of products the caller has purchased.
  public query ({ caller }) func getMyPurchases() : async [StoreTypes.Purchase] {
    StoreLib.purchasesForUser(purchases, caller);
  };

  /// Transform callback required by IC HTTP outcalls.
  public query func transformStore(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
