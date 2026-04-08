module {
  public type SubscriptionStatus = {
    #active;
    #inactive;
    #cancelled;
  };

  public type UserSubscription = {
    userId : Principal;
    var status : SubscriptionStatus;
    var monthlyAiCallCount : Nat;
    var periodStart : Int;
    var stripeSubscriptionId : Text;
  };

  // Shared-safe immutable view for API boundary
  public type UserSubscriptionPublic = {
    userId : Principal;
    status : SubscriptionStatus;
    monthlyAiCallCount : Nat;
    periodStart : Int;
    stripeSubscriptionId : Text;
  };
};
