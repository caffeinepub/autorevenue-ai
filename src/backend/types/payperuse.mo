module {
  public type AiToolType = {
    #summarize;
    #extractKeywords;
  };

  public type UsageRecord = {
    userId : Principal;
    toolType : AiToolType;
    usedAt : Int;
    stripeSessionId : Text;
    priceInCents : Nat;
  };
};
