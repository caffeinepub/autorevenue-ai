module {
  type StripeConfiguration = {
    secretKey : Text;
    allowedCountries : [Text];
  };

  type OldActor = {
    var stripeConfiguration : ?StripeConfiguration;
  };

  type NewActor = {
    var stripeConfig : ?StripeConfiguration;
  };

  public func run(old : OldActor) : NewActor {
    { var stripeConfig = old.stripeConfiguration };
  };
};
