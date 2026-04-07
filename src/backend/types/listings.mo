import Common "common";

module {
  public type Listing = {
    id : Common.ListingId;
    userId : Common.UserId;
    title : Text;
    description : Text;
    price : ?Text;
    sourceUrl : ?Text;
    createdAt : Common.Timestamp;
  };

  public type CreateListingArgs = {
    title : Text;
    description : Text;
    price : ?Text;
    sourceUrl : ?Text;
  };

  public type UpdateListingArgs = {
    id : Common.ListingId;
    title : Text;
    description : Text;
    price : ?Text;
  };
};
