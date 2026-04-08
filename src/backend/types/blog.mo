module {
  public type AffiliateLink = {
    linkLabel : Text;
    url : Text;
  };

  public type BlogPost = {
    id : Nat;
    title : Text;
    body : Text;
    affiliateLinks : [AffiliateLink];
    publishedAt : Int;
  };
};
