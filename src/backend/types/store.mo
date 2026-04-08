import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type Product = {
    id : Nat;
    title : Text;
    description : Text;
    priceInCents : Nat;
    fileKey : Storage.ExternalBlob;
  };

  public type Purchase = {
    userId : Principal;
    productId : Nat;
    purchasedAt : Int;
    stripeSessionId : Text;
  };

  // Shared-safe version of Product (for API boundary)
  public type ProductPublic = {
    id : Nat;
    title : Text;
    description : Text;
    priceInCents : Nat;
    fileKey : Storage.ExternalBlob;
  };
};
