import Map "mo:core/Map";
import List "mo:core/List";
import Principal "mo:core/Principal";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/store";
import CommonTypes "../types/common";

module {
  public func getProduct(
    products : Map.Map<Nat, Types.Product>,
    id : CommonTypes.ProductId,
  ) : ?Types.Product {
    products.get(id);
  };

  public func listProducts(
    products : Map.Map<Nat, Types.Product>,
  ) : [Types.Product] {
    products.values().toArray();
  };

  public func addProduct(
    products : Map.Map<Nat, Types.Product>,
    nextId : Nat,
    title : Text,
    description : Text,
    priceInCents : Nat,
    fileKey : Storage.ExternalBlob,
  ) : Types.Product {
    let product : Types.Product = {
      id = nextId;
      title;
      description;
      priceInCents;
      fileKey;
    };
    products.add(nextId, product);
    product;
  };

  public func hasPurchased(
    purchases : List.List<Types.Purchase>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
  ) : Bool {
    switch (purchases.find<Types.Purchase>(func(p) : Bool { p.userId == userId and p.productId == productId })) {
      case (?_) { true };
      case null { false };
    };
  };

  public func recordPurchase(
    purchases : List.List<Types.Purchase>,
    userId : CommonTypes.UserId,
    productId : CommonTypes.ProductId,
    stripeSessionId : Text,
    now : Int,
  ) : () {
    let purchase : Types.Purchase = {
      userId;
      productId;
      purchasedAt = now;
      stripeSessionId;
    };
    purchases.add(purchase);
  };

  public func purchasesForUser(
    purchases : List.List<Types.Purchase>,
    userId : CommonTypes.UserId,
  ) : [Types.Purchase] {
    purchases.filter<Types.Purchase>(func(p) : Bool { p.userId == userId }).toArray();
  };

  public func totalSalesRevenue(
    purchases : List.List<Types.Purchase>,
    products : Map.Map<Nat, Types.Product>,
  ) : Nat {
    purchases.foldLeft<Nat, Types.Purchase>(
      0,
      func(acc, p) {
        switch (products.get(p.productId)) {
          case (?prod) { acc + prod.priceInCents };
          case null { acc };
        };
      },
    );
  };
};
