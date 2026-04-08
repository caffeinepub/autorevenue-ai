import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import PayTypes "../types/payperuse";
import AdminTypes "../types/admin";
import PayLib "../lib/payperuse";
import AdminLib "../lib/admin";
import AIProvider "../lib/aiProvider";

mixin (
  accessControlState : AccessControl.AccessControlState,
  usageHistory : List.List<PayTypes.UsageRecord>,
  transactions : List.List<AdminTypes.Transaction>,
  providerRef : { var value : Text },
) {
  let PAY_PER_USE_PRICE_CENTS : Nat = 0; // Free while payment gateway is pending

  /// AI text summarization — free for all authenticated users.
  public shared ({ caller }) func summarizeText(text : Text, _stripeSessionId : Text, _successUrl : Text, _cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let provider : AIProvider.AIProvider = if (providerRef.value == "claude") #claude else #openai;
    let model = AIProvider.defaultModel(provider);
    let prompt = "Please provide a concise summary of the following text: " # text;
    let (url, tupleHeaders, requestBody) = AIProvider.buildRequest(provider, model, [{ role = "user"; content = prompt }], 300);
    let headers = AIProvider.toOutCallHeaders(tupleHeaders);
    let response = await OutCall.httpPostRequest(url, headers, requestBody, transformPayPerUse);
    let now = Time.now();
    PayLib.recordUsage(usageHistory, caller, #summarize, "free", PAY_PER_USE_PRICE_CENTS, now);
    let nextTxId = transactions.size();
    AdminLib.recordTransaction(transactions, nextTxId, caller, PAY_PER_USE_PRICE_CENTS, "Pay-per-use: summarize", #payPerUse, now);
    response;
  };

  /// AI keyword extraction — free for all authenticated users.
  public shared ({ caller }) func extractKeywords(text : Text, _stripeSessionId : Text, _successUrl : Text, _cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let provider : AIProvider.AIProvider = if (providerRef.value == "claude") #claude else #openai;
    let model = AIProvider.defaultModel(provider);
    let prompt = "Extract the key topics and keywords from the following text. Return them as a JSON array of strings: " # text;
    let (url, tupleHeaders, requestBody) = AIProvider.buildRequest(provider, model, [{ role = "user"; content = prompt }], 200);
    let headers = AIProvider.toOutCallHeaders(tupleHeaders);
    let response = await OutCall.httpPostRequest(url, headers, requestBody, transformPayPerUse);
    let now = Time.now();
    PayLib.recordUsage(usageHistory, caller, #extractKeywords, "free", PAY_PER_USE_PRICE_CENTS, now);
    let nextTxId = transactions.size();
    AdminLib.recordTransaction(transactions, nextTxId, caller, PAY_PER_USE_PRICE_CENTS, "Pay-per-use: extractKeywords", #payPerUse, now);
    response;
  };

  /// Returns the caller's pay-per-use history.
  public query ({ caller }) func getMyUsageHistory() : async [PayTypes.UsageRecord] {
    PayLib.usageForUser(usageHistory, caller);
  };

  /// Payment system pending — returns informational message.
  public shared ({ caller }) func createAiToolCheckout(_toolType : PayTypes.AiToolType, _successUrl : Text, _cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    "payment_pending: Payment gateway integration is pending. AI tools are currently free to use.";
  };

  /// Transform callback required by IC HTTP outcalls.
  public query func transformPayPerUse(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
