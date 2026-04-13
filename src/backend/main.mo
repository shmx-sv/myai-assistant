import List "mo:core/List";

actor {
  let waitlist : List.List<Text> = List.empty<Text>();

  public func submitEmail(email : Text) : async { #ok : Text; #err : Text } {
    if (email.size() == 0 or not email.contains(#char '@')) {
      return #err("Invalid email");
    };
    let lower = email.toLower();
    let duplicate = waitlist.find(func(e) { e.toLower() == lower });
    switch (duplicate) {
      case (?_) { #err("Already registered") };
      case null {
        waitlist.add(email);
        #ok("Added to waitlist");
      };
    };
  };

  public query func getWaitlistCount() : async Nat {
    waitlist.size();
  };
};
