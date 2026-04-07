import Map "mo:core/Map";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Common "types/common";
import ListingTypes "types/listings";
import ImageTypes "types/images";
import ListingsApi "mixins/listings-api";
import ImagesApi "mixins/images-api";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinObjectStorage();

  let listings = Map.empty<Common.ListingId, ListingTypes.Listing>();
  let listingCounter = { var value : Nat = 0 };

  let images = Map.empty<Common.ImageId, ImageTypes.Image>();
  let imageCounter = { var value : Nat = 0 };

  include ListingsApi(accessControlState, listings, images, listingCounter);
  include ImagesApi(accessControlState, images, listings, imageCounter);
};
