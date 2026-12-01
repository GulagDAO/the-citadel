import Principal "mo:base/Principal";

actor TheCitadel {

  public query func whoami() : async Principal {
    Principal.fromActor(TheCitadel);
  };

};
