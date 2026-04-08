module {
  public type RevenueStats = {
    totalSubscriptionRevenue : Nat;
    totalProductSalesRevenue : Nat;
    totalPayPerUseRevenue : Nat;
  };

  public type Transaction = {
    id : Nat;
    userId : Principal;
    amountInCents : Nat;
    description : Text;
    occurredAt : Int;
    category : TransactionCategory;
  };

  public type TransactionCategory = {
    #subscription;
    #productSale;
    #payPerUse;
  };

  public type NewProductRequest = {
    title : Text;
    description : Text;
    priceInCents : Nat;
  };
};
