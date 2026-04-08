import List "mo:core/List";
import Principal "mo:core/Principal";
import Types "../types/payperuse";
import CommonTypes "../types/common";

module {
  public func recordUsage(
    usageHistory : List.List<Types.UsageRecord>,
    userId : CommonTypes.UserId,
    toolType : Types.AiToolType,
    stripeSessionId : Text,
    priceInCents : Nat,
    now : Int,
  ) : () {
    let record : Types.UsageRecord = {
      userId;
      toolType;
      usedAt = now;
      stripeSessionId;
      priceInCents;
    };
    usageHistory.add(record);
  };

  public func usageForUser(
    usageHistory : List.List<Types.UsageRecord>,
    userId : CommonTypes.UserId,
  ) : [Types.UsageRecord] {
    usageHistory.filter<Types.UsageRecord>(func(r) : Bool { r.userId == userId }).toArray();
  };

  public func totalRevenue(usageHistory : List.List<Types.UsageRecord>) : Nat {
    usageHistory.foldLeft<Nat, Types.UsageRecord>(0, func(acc, r) { acc + r.priceInCents });
  };
};
