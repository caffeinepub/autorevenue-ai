import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ObjectStorage "mo:caffeineai-object-storage/Mixin";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import SubTypes "types/subscription";
import StoreTypes "types/store";
import BlogTypes "types/blog";
import PayTypes "types/payperuse";
import AdminTypes "types/admin";
import SubscriptionMixin "mixins/subscription-api";
import StoreMixin "mixins/store-api";
import BlogMixin "mixins/blog-api";
import PayPerUseMixin "mixins/payperuse-api";
import AdminMixin "mixins/admin-api";



actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include ObjectStorage();

  // --- Payment Gateway (pending activation) ---

  /// Returns false — payment gateway is pending activation.
  public query func isStripeConfigured() : async Bool {
    false;
  };

  /// Payment configuration is disabled.
  public shared ({ caller }) func setStripeConfiguration(_config : { secretKey : Text; webhookSecret : Text }) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure payment settings");
    };
    Runtime.trap("Payment configuration disabled: Payment gateway integration is pending");
  };

  /// Payment system pending — returns informational message.
  public shared (_ctx) func createCheckoutSession(_items : [{ currency : Text; productName : Text; productDescription : Text; priceInCents : Nat; quantity : Nat }], _successUrl : Text, _cancelUrl : Text) : async Text {
    "payment_pending: Payment gateway integration is pending";
  };

  /// Payment system pending — returns pending status.
  public func getStripeSessionStatus(_sessionId : Text) : async Text {
    "payment_pending: Payment gateway integration is pending";
  };

  // --- HTTP Outcalls Transform ---
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // --- AI Provider Selection ---
  // Single mutable record — both actor functions and mixins share the same reference
  let aiProviderRef = { var value : Text = "openai" };

  /// Returns the currently selected AI provider ("openai" or "claude").
  public query ({ caller }) func getAiProvider() : async Text {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can read AI provider settings");
    };
    aiProviderRef.value;
  };

  /// Admin: sets the AI provider for all AI features.
  public shared ({ caller }) func setAiProvider(provider : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can change AI provider");
    };
    if (provider != "openai" and provider != "claude") {
      Runtime.trap("Invalid provider: must be 'openai' or 'claude'");
    };
    aiProviderRef.value := provider;
  };

  // --- Shared State ---
  let subscriptions = Map.empty<Principal, SubTypes.UserSubscription>();
  let products = Map.empty<Nat, StoreTypes.Product>();
  let purchases = List.empty<StoreTypes.Purchase>();
  let posts = List.empty<BlogTypes.BlogPost>();
  let usageHistory = List.empty<PayTypes.UsageRecord>();
  let transactions = List.empty<AdminTypes.Transaction>();

  // --- Domain Mixins ---
  include SubscriptionMixin(accessControlState, subscriptions, aiProviderRef);
  include StoreMixin(accessControlState, products, purchases, transactions);
  include BlogMixin(accessControlState, posts, aiProviderRef);
  include PayPerUseMixin(accessControlState, usageHistory, transactions, aiProviderRef);
  include AdminMixin(accessControlState, subscriptions, products, purchases, usageHistory, transactions, aiProviderRef);
};
