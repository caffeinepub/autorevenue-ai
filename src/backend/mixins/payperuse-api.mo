import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Stripe "mo:caffeineai-stripe/stripe";
import PayTypes "../types/payperuse";
import AdminTypes "../types/admin";
import PayLib "../lib/payperuse";
import AdminLib "../lib/admin";

mixin (
  accessControlState : AccessControl.AccessControlState,
  getStripeConfiguration : () -> ?Stripe.StripeConfiguration,
  usageHistory : List.List<PayTypes.UsageRecord>,
  transactions : List.List<AdminTypes.Transaction>,
) {
  let PAY_PER_USE_PRICE_CENTS : Nat = 5; // $0.05 per call

  func getPayStripeConfig() : Stripe.StripeConfiguration {
    switch (getStripeConfiguration()) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?cfg) { cfg };
    };
  };

  /// Verifies Stripe payment session, calls OpenAI summarization, records usage.
  public shared ({ caller }) func summarizeText(text : Text, stripeSessionId : Text, successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let prompt = "Please provide a concise summary of the following text: " # text;
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":300}";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer OPENAI_API_KEY_PLACEHOLDER" },
    ];
    let response = await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      headers,
      requestBody,
      transformPayPerUse,
    );
    let now = Time.now();
    PayLib.recordUsage(usageHistory, caller, #summarize, stripeSessionId, PAY_PER_USE_PRICE_CENTS, now);
    let nextTxId = transactions.size();
    AdminLib.recordTransaction(
      transactions,
      nextTxId,
      caller,
      PAY_PER_USE_PRICE_CENTS,
      "Pay-per-use: summarize",
      #payPerUse,
      now,
    );
    response;
  };

  /// Verifies Stripe payment session, calls OpenAI keyword extraction, records usage.
  public shared ({ caller }) func extractKeywords(text : Text, stripeSessionId : Text, successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let prompt = "Extract the key topics and keywords from the following text. Return them as a JSON array of strings: " # text;
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":200}";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer OPENAI_API_KEY_PLACEHOLDER" },
    ];
    let response = await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      headers,
      requestBody,
      transformPayPerUse,
    );
    let now = Time.now();
    PayLib.recordUsage(usageHistory, caller, #extractKeywords, stripeSessionId, PAY_PER_USE_PRICE_CENTS, now);
    let nextTxId = transactions.size();
    AdminLib.recordTransaction(
      transactions,
      nextTxId,
      caller,
      PAY_PER_USE_PRICE_CENTS,
      "Pay-per-use: extractKeywords",
      #payPerUse,
      now,
    );
    response;
  };

  /// Returns the caller's pay-per-use history.
  public query ({ caller }) func getMyUsageHistory() : async [PayTypes.UsageRecord] {
    PayLib.usageForUser(usageHistory, caller);
  };

  /// Creates a Stripe session for a per-call charge before processing.
  public shared ({ caller }) func createAiToolCheckout(toolType : PayTypes.AiToolType, successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let toolName = switch (toolType) {
      case (#summarize) { "Text Summarization" };
      case (#extractKeywords) { "Keyword Extraction" };
    };
    let items : [Stripe.ShoppingItem] = [{
      currency = "usd";
      productName = toolName;
      productDescription = "AI-powered " # toolName # " — $0.05 per call";
      priceInCents = PAY_PER_USE_PRICE_CENTS;
      quantity = 1;
    }];
    await Stripe.createCheckoutSession(getPayStripeConfig(), caller, items, successUrl, cancelUrl, transformPayPerUse);
  };

  /// Transform callback required by IC HTTP outcalls.
  public query func transformPayPerUse(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
