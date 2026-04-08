module {
  // Old Stripe configuration type (from previous version — defined inline)
  type OldStripeConfiguration = { allowedCountries : [Text]; secretKey : Text };

  // Old actor stable state — includes stripeConfig which is being dropped
  type OldActor = {
    var stripeConfig : ?OldStripeConfiguration;
  };

  // New actor stable state — stripeConfig intentionally dropped
  type NewActor = {};

  /// Migration: explicitly drop the stripeConfig stable variable.
  /// This migration runs once at upgrade time and discards the old Stripe
  /// configuration, which is no longer needed since payment processing
  /// is disabled.
  public func run(_old : OldActor) : NewActor {
    {};
  };
};
