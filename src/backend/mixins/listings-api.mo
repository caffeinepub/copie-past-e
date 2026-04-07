import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Common "../types/common";
import Types "../types/listings";
import ImageTypes "../types/images";
import ListingsLib "../lib/listings";
import ImagesLib "../lib/images";

mixin (
  accessControlState : AccessControl.AccessControlState,
  listings : Map.Map<Common.ListingId, Types.Listing>,
  images : Map.Map<Common.ImageId, ImageTypes.Image>,
  listingCounter : { var value : Nat },
) {
  public shared ({ caller }) func createListing(args : Types.CreateListingArgs) : async Types.Listing {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to create a listing");
    };
    ListingsLib.createListing(listings, listingCounter, caller, args);
  };

  public query ({ caller }) func listListings() : async [Types.Listing] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view listings");
    };
    ListingsLib.listUserListings(listings, caller);
  };

  public query ({ caller }) func getListing(id : Common.ListingId) : async ?Types.Listing {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to view a listing");
    };
    ListingsLib.getListing(listings, caller, id);
  };

  public shared ({ caller }) func updateListing(args : Types.UpdateListingArgs) : async Types.Listing {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to update a listing");
    };
    ListingsLib.updateListing(listings, caller, args);
  };

  public shared ({ caller }) func deleteListing(id : Common.ListingId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in to delete a listing");
    };
    ListingsLib.deleteListing(listings, caller, id);
    ImagesLib.deleteImagesForListing(images, id);
  };
};
