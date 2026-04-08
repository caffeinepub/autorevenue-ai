import Text "mo:core/Text";
import Array "mo:core/Array";
import OutCall "mo:caffeineai-http-outcalls/outcall";

/// AI provider abstraction — routes requests to OpenAI or Claude.
module {
  public type AIProvider = { #openai; #claude };

  /// Returns the default model name for the given provider.
  public func defaultModel(provider : AIProvider) : Text {
    switch provider {
      case (#openai) { "gpt-4o-mini" };
      case (#claude) { "claude-haiku-3-5" };
    };
  };

  /// Builds the (url, headers, body) tuple for an AI chat request.
  public func buildRequest(
    provider : AIProvider,
    model : Text,
    messages : [{ role : Text; content : Text }],
    maxTokens : Nat,
  ) : (Text, [(Text, Text)], Text) {
    // Build messages JSON array
    var messagesJson = "[";
    var first = true;
    for (msg in messages.vals()) {
      if (not first) { messagesJson #= "," };
      messagesJson #= "{"
        # "\u{22}" # "role" # "\u{22}" # ":"
        # "\u{22}" # msg.role # "\u{22}" # ","
        # "\u{22}" # "content" # "\u{22}" # ":"
        # "\u{22}" # msg.content # "\u{22}"
        # "}";
      first := false;
    };
    messagesJson #= "]";

    let maxTokensText = debug_show(maxTokens);

    switch provider {
      case (#openai) {
        let url = "https://api.openai.com/v1/chat/completions";
        let headers : [(Text, Text)] = [
          ("Content-Type", "application/json"),
          ("Authorization", "Bearer OPENAI_KEY"),
        ];
        let body = "{"
          # "\u{22}" # "model" # "\u{22}" # ":" # "\u{22}" # model # "\u{22}" # ","
          # "\u{22}" # "messages" # "\u{22}" # ":" # messagesJson # ","
          # "\u{22}" # "max_tokens" # "\u{22}" # ":" # maxTokensText
          # "}";
        (url, headers, body);
      };
      case (#claude) {
        let url = "https://api.anthropic.com/v1/messages";
        let headers : [(Text, Text)] = [
          ("Content-Type", "application/json"),
          ("x-api-key", "ANTHROPIC_KEY"),
          ("anthropic-version", "2023-06-01"),
        ];
        let body = "{"
          # "\u{22}" # "model" # "\u{22}" # ":" # "\u{22}" # model # "\u{22}" # ","
          # "\u{22}" # "messages" # "\u{22}" # ":" # messagesJson # ","
          # "\u{22}" # "max_tokens" # "\u{22}" # ":" # maxTokensText
          # "}";
        (url, headers, body);
      };
    };
  };

  /// Parses the AI response JSON to extract the text content.
  /// OpenAI: choices[0].message.content path → marker "\u{22}content\u{22}:\u{22}"
  /// Claude:  content[0].text path           → marker "\u{22}text\u{22}:\u{22}"
  public func parseResponse(provider : AIProvider, responseJson : Text) : Text {
    let marker = switch provider {
      case (#openai) { "\u{22}content\u{22}:\u{22}" };
      case (#claude) { "\u{22}text\u{22}:\u{22}" };
    };
    switch (textAfter(responseJson, marker)) {
      case null { responseJson };
      case (?rest) { textUntilQuote(rest) };
    };
  };

  /// Converts (Text, Text) header tuples to OutCall.Header records.
  public func toOutCallHeaders(tuples : [(Text, Text)]) : [OutCall.Header] {
    var result : [OutCall.Header] = [];
    for ((n, v) in tuples.vals()) {
      result := result.concat([{ name = n; value = v }]);
    };
    result;
  };

  // --- Private text helpers ---

  /// Returns the substring of `haystack` that comes after the first occurrence of `needle`.
  private func textAfter(haystack : Text, needle : Text) : ?Text {
    let hChars = haystack.toArray();
    let nChars = needle.toArray();
    let hsLen = hChars.size();
    let ndLen = nChars.size();
    if (ndLen == 0 or hsLen < ndLen) return null;
    var i = 0;
    while (i + ndLen <= hsLen) {
      var match = true;
      var j = 0;
      while (j < ndLen) {
        if (hChars[i + j] != nChars[j]) { match := false };
        j += 1;
      };
      if (match) {
        // slice from i+ndLen to end
        let slice = hChars.sliceToArray(i + ndLen, hsLen);
        return ?Text.fromIter(slice.vals());
      };
      i += 1;
    };
    null;
  };

  /// Extracts text from start up to (but not including) the next unescaped double-quote.
  private func textUntilQuote(text : Text) : Text {
    let chars = text.toArray();
    var result = "";
    var i = 0;
    var escaped = false;
    while (i < chars.size()) {
      let c = chars[i];
      if (escaped) {
        result #= Text.fromChar(c);
        escaped := false;
      } else if (c == '\\') {
        result #= "\\";
        escaped := true;
      } else if (c == '\u{22}') {
        return result;
      } else {
        result #= Text.fromChar(c);
      };
      i += 1;
    };
    result;
  };
};
