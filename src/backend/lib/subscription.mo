import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/subscription";
import CommonTypes "../types/common";

module {
  public func getSubscription(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    userId : CommonTypes.UserId,
  ) : ?Types.UserSubscription {
    subscriptions.get(userId);
  };

  public func upsertSubscription(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    sub : Types.UserSubscription,
  ) : () {
    subscriptions.add(sub.userId, sub);
  };

  public func isActive(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    userId : CommonTypes.UserId,
  ) : Bool {
    switch (subscriptions.get(userId)) {
      case (?sub) { sub.status == #active };
      case null { false };
    };
  };

  public func incrementAiCallCount(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    userId : CommonTypes.UserId,
  ) : () {
    switch (subscriptions.get(userId)) {
      case (?sub) { sub.monthlyAiCallCount := sub.monthlyAiCallCount + 1 };
      case null {};
    };
  };

  public func resetMonthlyCount(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    userId : CommonTypes.UserId,
  ) : () {
    switch (subscriptions.get(userId)) {
      case (?sub) { sub.monthlyAiCallCount := 0 };
      case null {};
    };
  };

  public func totalActiveCount(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
  ) : Nat {
    subscriptions.values().filter(func(sub : Types.UserSubscription) : Bool { sub.status == #active }).size();
  };

  public func totalRevenue(
    subscriptions : Map.Map<Principal, Types.UserSubscription>,
    pricePerMonthCents : Nat,
  ) : Nat {
    totalActiveCount(subscriptions) * pricePerMonthCents;
  };
};
