import Map "mo:core/Map";
import List "mo:core/List";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Common "../types/common";
import Types "../types/listings";

module {
  public func createListing(
    listings : Map.Map<Common.ListingId, Types.Listing>,
    counter : { var value : Nat },
    caller : Common.UserId,
    args : Types.CreateListingArgs,
  ) : Types.Listing {
    let id = counter.value;
    counter.value += 1;
    let listing : Types.Listing = {
      id;
      userId = caller;
      title = args.title;
      description = args.description;
      price = args.price;
      sourceUrl = args.sourceUrl;
      createdAt = Time.now();
    };
    listings.add(id, listing);
    listing;
  };

  public func listUserListings(
    listings : Map.Map<Common.ListingId, Types.Listing>,
    caller : Common.UserId,
  ) : [Types.Listing] {
    let userListings = List.empty<Types.Listing>();
    for ((_, listing) in listings.entries()) {
      if (Principal.equal(listing.userId, caller)) {
        userListings.add(listing);
      };
    };
    // Sort descending by createdAt
    let sorted = userListings.sort(func(a, b) {
      if (a.createdAt > b.createdAt) #less
      else if (a.createdAt < b.createdAt) #greater
      else #equal
    });
    sorted.toArray();
  };

  public func getListing(
    listings : Map.Map<Common.ListingId, Types.Listing>,
    caller : Common.UserId,
    id : Common.ListingId,
  ) : ?Types.Listing {
    switch (listings.get(id)) {
      case (?listing) {
        if (Principal.equal(listing.userId, caller)) ?listing
        else Runtime.trap("Unauthorized: Listing belongs to another user");
      };
      case null null;
    };
  };

  public func updateListing(
    listings : Map.Map<Common.ListingId, Types.Listing>,
    caller : Common.UserId,
    args : Types.UpdateListingArgs,
  ) : Types.Listing {
    let existing = switch (listings.get(args.id)) {
      case (?l) l;
      case null Runtime.trap("Listing not found");
    };
    if (not Principal.equal(existing.userId, caller)) {
      Runtime.trap("Unauthorized: Listing belongs to another user");
    };
    let updated : Types.Listing = {
      existing with
      title = args.title;
      description = args.description;
      price = args.price;
    };
    listings.add(args.id, updated);
    updated;
  };

  public func deleteListing(
    listings : Map.Map<Common.ListingId, Types.Listing>,
    caller : Common.UserId,
    id : Common.ListingId,
  ) : () {
    let existing = switch (listings.get(id)) {
      case (?l) l;
      case null Runtime.trap("Listing not found");
    };
    if (not Principal.equal(existing.userId, caller)) {
      Runtime.trap("Unauthorized: Listing belongs to another user");
    };
    listings.remove(id);
  };
};
