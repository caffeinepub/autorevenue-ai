import List "mo:core/List";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Types "../types/blog";

module {
  func comparePostDesc(a : Types.BlogPost, b : Types.BlogPost) : Order.Order {
    if (a.publishedAt > b.publishedAt) #less
    else if (a.publishedAt < b.publishedAt) #greater
    else #equal
  };

  public func listPosts(posts : List.List<Types.BlogPost>) : [Types.BlogPost] {
    // Return newest first by sorting descending by publishedAt
    posts.toArray().sort(comparePostDesc);
  };

  public func getPost(
    posts : List.List<Types.BlogPost>,
    id : Nat,
  ) : ?Types.BlogPost {
    posts.find<Types.BlogPost>(func(p) : Bool { p.id == id });
  };

  public func addPost(
    posts : List.List<Types.BlogPost>,
    nextId : Nat,
    title : Text,
    body : Text,
    affiliateLinks : [Types.AffiliateLink],
    now : Int,
  ) : Types.BlogPost {
    let post : Types.BlogPost = {
      id = nextId;
      title;
      body;
      affiliateLinks;
      publishedAt = now;
    };
    posts.add(post);
    post;
  };
};
