import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import ObjectStorage "mo:caffeineai-object-storage/Mixin";
import Stripe "mo:caffeineai-stripe/stripe";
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
import Migration "migration";

(with migration = Migration.run)
actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include ObjectStorage();

  // --- Stripe ---
  var stripeConfig : ?Stripe.StripeConfiguration = null;

  func getStripeConfig() : Stripe.StripeConfiguration {
    switch (stripeConfig) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?cfg) { cfg };
    };
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfig != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfig := ?config;
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfig(), caller, items, successUrl, cancelUrl, transform);
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfig(), sessionId, transform);
  };

  // --- HTTP Outcalls Transform ---
  public query func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // --- Shared State ---
  let subscriptions = Map.empty<Principal, SubTypes.UserSubscription>();
  let products = Map.empty<Nat, StoreTypes.Product>();
  let purchases = List.empty<StoreTypes.Purchase>();
  let posts = List.empty<BlogTypes.BlogPost>();
  let usageHistory = List.empty<PayTypes.UsageRecord>();
  let transactions = List.empty<AdminTypes.Transaction>();

  // --- Domain Mixins ---
  include SubscriptionMixin(accessControlState, subscriptions, getStripeConfig);
  include StoreMixin(accessControlState, products, purchases, transactions, getStripeConfig);
  include BlogMixin(accessControlState, posts);
  include PayPerUseMixin(accessControlState, usageHistory, transactions, getStripeConfig);
  include AdminMixin(accessControlState, subscriptions, products, purchases, usageHistory, transactions);
};
