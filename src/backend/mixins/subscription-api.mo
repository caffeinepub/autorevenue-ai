import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Stripe "mo:caffeineai-stripe/stripe";
import Types "../types/subscription";
import SubLib "../lib/subscription";

mixin (
  accessControlState : AccessControl.AccessControlState,
  getStripeConfiguration : () -> ?Stripe.StripeConfiguration,
  subscriptions : Map.Map<Principal, Types.UserSubscription>,
) {
  func getSubStripeConfig() : Stripe.StripeConfiguration {
    switch (getStripeConfiguration()) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?cfg) { cfg };
    };
  };

  /// Returns the caller's current subscription status.
  public query ({ caller }) func getMySubscription() : async ?Types.UserSubscriptionPublic {
    switch (SubLib.getSubscription(subscriptions, caller)) {
      case null { null };
      case (?sub) {
        ?{
          userId = sub.userId;
          status = sub.status;
          monthlyAiCallCount = sub.monthlyAiCallCount;
          periodStart = sub.periodStart;
          stripeSubscriptionId = sub.stripeSubscriptionId;
        };
      };
    };
  };

  /// Creates a Stripe subscription checkout session ($9.99/mo).
  public shared ({ caller }) func createSubscriptionCheckout(successUrl : Text, cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let items : [Stripe.ShoppingItem] = [{
      currency = "usd";
      productName = "Monthly Subscription";
      productDescription = "AI-powered text enhancement — $9.99/month";
      priceInCents = 999;
      quantity = 1;
    }];
    await Stripe.createCheckoutSession(getSubStripeConfig(), caller, items, successUrl, cancelUrl, transformSubscription);
  };

  /// Webhook-style: Called after successful Stripe payment to activate subscription.
  public shared ({ caller }) func activateSubscription(stripeSessionId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let now = Time.now();
    switch (SubLib.getSubscription(subscriptions, caller)) {
      case (?existing) {
        existing.status := #active;
        existing.stripeSubscriptionId := stripeSessionId;
        existing.periodStart := now;
      };
      case null {
        let sub : Types.UserSubscription = {
          userId = caller;
          var status = #active;
          var monthlyAiCallCount = 0;
          var periodStart = now;
          var stripeSubscriptionId = stripeSessionId;
        };
        SubLib.upsertSubscription(subscriptions, sub);
      };
    };
  };

  /// Calls OpenAI text enhancement (subscriber-only).
  public shared ({ caller }) func enhanceText(text : Text) : async Text {
    if (not SubLib.isActive(subscriptions, caller)) {
      Runtime.trap("Active subscription required");
    };
    let prompt = "Enhance and improve the following text, making it more professional and clear: " # text;
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":500}";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
      { name = "Authorization"; value = "Bearer OPENAI_API_KEY_PLACEHOLDER" },
    ];
    let response = await OutCall.httpPostRequest(
      "https://api.openai.com/v1/chat/completions",
      headers,
      requestBody,
      transformSubscription,
    );
    SubLib.incrementAiCallCount(subscriptions, caller);
    response;
  };

  /// Transform callback required by IC HTTP outcalls.
  public query func transformSubscription(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
