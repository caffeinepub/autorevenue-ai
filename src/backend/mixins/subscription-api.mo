import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import Types "../types/subscription";
import SubLib "../lib/subscription";

mixin (
  accessControlState : AccessControl.AccessControlState,
  subscriptions : Map.Map<Principal, Types.UserSubscription>,
) {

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

  /// Payment system pending — returns informational message.
  public shared ({ caller }) func createSubscriptionCheckout(_successUrl : Text, _cancelUrl : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    "payment_pending: Payment gateway integration is pending. Subscription features are currently free.";
  };

  /// Activates subscription directly without Stripe verification.
  public shared ({ caller }) func activateSubscription(_stripeSessionId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let now = Time.now();
    switch (SubLib.getSubscription(subscriptions, caller)) {
      case (?existing) {
        existing.status := #active;
        existing.stripeSubscriptionId := "free";
        existing.periodStart := now;
      };
      case null {
        let sub : Types.UserSubscription = {
          userId = caller;
          var status = #active;
          var monthlyAiCallCount = 0;
          var periodStart = now;
          var stripeSubscriptionId = "free";
        };
        SubLib.upsertSubscription(subscriptions, sub);
      };
    };
  };

  /// AI text enhancement — free for all authenticated users.
  public shared ({ caller }) func enhanceText(text : Text) : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let prompt = "Enhance and improve the following text, making it more professional and clear: " # text;
    let requestBody = "{\"model\":\"gpt-4o-mini\",\"messages\":[{\"role\":\"user\",\"content\":\"" # prompt # "\"}],\"max_tokens\":500}";
    let headers : [OutCall.Header] = [
      { name = "Content-Type"; value = "application/json" },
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
