import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import OutCall "mo:caffeineai-http-outcalls/outcall";
import BlogTypes "../types/blog";
import BlogLib "../lib/blog";
import AIProvider "../lib/aiProvider";

mixin (
  accessControlState : AccessControl.AccessControlState,
  posts : List.List<BlogTypes.BlogPost>,
  providerRef : { var value : Text },
) {
  /// Returns all published blog posts, newest first.
  public query func listBlogPosts() : async [BlogTypes.BlogPost] {
    BlogLib.listPosts(posts);
  };

  /// Returns a single blog post by id.
  public query func getBlogPost(id : Nat) : async ?BlogTypes.BlogPost {
    BlogLib.getPost(posts, id);
  };

  /// Admin: manually triggers AI generation of a new blog post.
  public shared ({ caller }) func generateBlogPost(topic : Text) : async BlogTypes.BlogPost {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can generate blog posts");
    };
    let provider : AIProvider.AIProvider = if (providerRef.value == "claude") #claude else #openai;
    let model = AIProvider.defaultModel(provider);
    let prompt = "Write an engaging blog post about: " # topic # ". Include 2-3 affiliate product recommendations naturally in the post. Format your response as JSON with fields: title (string), body (string), affiliateLinks (array of objects with linkLabel and url fields). Make the affiliate links relevant to the topic.";
    let (url, tupleHeaders, requestBody) = AIProvider.buildRequest(provider, model, [{ role = "user"; content = prompt }], 1500);
    let headers = AIProvider.toOutCallHeaders(tupleHeaders);
    let responseJson = await OutCall.httpPostRequest(url, headers, requestBody, transformBlog);
    // JSON parsing not available in Motoko — store raw AI response as body for frontend to parse
    let now = Time.now();
    let nextId = posts.size();
    BlogLib.addPost(posts, nextId, "AI Generated: " # topic, responseJson, [], now);
  };

  /// Transform callback required by IC HTTP outcalls.
  public query func transformBlog(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };
};
