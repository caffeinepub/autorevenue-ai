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

actor {
  // --- Authorization ---
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // --- Object Storage ---
  include ObjectStorage();

  // --- Stripe Configuration ---
  var stripeConfiguration : ?Stripe.StripeConfiguration = null;

  func getStripeConfiguration() : ?Stripe.StripeConfiguration {
    stripeConfiguration;
  };

  public query func isStripeConfigured() : async Bool {
    stripeConfiguration != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can configure Stripe");
    };
    stripeConfiguration := ?config;
  };

  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?cfg) {
        await Stripe.createCheckoutSession(cfg, caller, items, successUrl, cancelUrl, transform);
      };
    };
  };

  public func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    switch (stripeConfiguration) {
      case (null) { Runtime.trap("Stripe not configured") };
      case (?cfg) {
        await Stripe.getSessionStatus(cfg, sessionId, transform);
      };
    };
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
  include SubscriptionMixin(accessControlState, getStripeConfiguration, subscriptions);
  include StoreMixin(accessControlState, getStripeConfiguration, products, purchases, transactions);
  include BlogMixin(accessControlState, posts);
  include PayPerUseMixin(accessControlState, getStripeConfiguration, usageHistory, transactions);
  include AdminMixin(accessControlState, subscriptions, products, purchases, usageHistory, transactions);
};
