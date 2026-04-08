import List "mo:core/List";
import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Array "mo:core/Array";
import Order "mo:core/Order";
import AdminTypes "../types/admin";
import StoreTypes "../types/store";
import PayTypes "../types/payperuse";
import SubTypes "../types/subscription";
import SubLib "subscription";
import StoreLib "store";
import PayLib "payperuse";

module {
  public func getRevenueStats(
    subscriptions : Map.Map<Principal, SubTypes.UserSubscription>,
    purchases : List.List<StoreTypes.Purchase>,
    products : Map.Map<Nat, StoreTypes.Product>,
    usageHistory : List.List<PayTypes.UsageRecord>,
    subscriptionPricePerMonthCents : Nat,
  ) : AdminTypes.RevenueStats {
    {
      totalSubscriptionRevenue = SubLib.totalRevenue(subscriptions, subscriptionPricePerMonthCents);
      totalProductSalesRevenue = StoreLib.totalSalesRevenue(purchases, products);
      totalPayPerUseRevenue = PayLib.totalRevenue(usageHistory);
    };
  };

  func compareTransactionDesc(a : AdminTypes.Transaction, b : AdminTypes.Transaction) : Order.Order {
    if (a.occurredAt > b.occurredAt) #less
    else if (a.occurredAt < b.occurredAt) #greater
    else #equal
  };

  public func listRecentTransactions(
    transactions : List.List<AdminTypes.Transaction>,
    limit : Nat,
  ) : [AdminTypes.Transaction] {
    let arr = transactions.toArray();
    let sorted = arr.sort(compareTransactionDesc);
    if (sorted.size() <= limit) { sorted }
    else { sorted.sliceToArray(0, limit) };
  };

  public func recordTransaction(
    transactions : List.List<AdminTypes.Transaction>,
    nextId : Nat,
    userId : Principal,
    amountInCents : Nat,
    description : Text,
    category : AdminTypes.TransactionCategory,
    now : Int,
  ) : () {
    let tx : AdminTypes.Transaction = {
      id = nextId;
      userId;
      amountInCents;
      description;
      occurredAt = now;
      category;
    };
    transactions.add(tx);
  };
};
