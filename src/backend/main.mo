import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Order "mo:core/Order";
import Nat8 "mo:core/Nat8";
import Time "mo:core/Time";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  type Image = {
    id : Text;
    url : Text;
    name : Text;
    size : Nat;
    uploadedBy : Principal;
    uploadedAt : Time.Time;
    blob : ?Storage.ExternalBlob;
  };

  module Image {
    func compareByUploadedAt(image1 : Image, image2 : Image) : Order.Order {
      Int.compare(image1.uploadedAt, image2.uploadedAt);
    };
  };

  type ImageUpdate = {
    id : Text;
    newUrl : ?Text;
    newName : ?Text;
    newBlob : ?Storage.ExternalBlob;
    replacingUser : ?Image;
  };

  type ImageHistory = {
    originalImage : Image;
    updates : [ImageUpdate];
  };

  let images = Map.empty<Text, Image>();
  let imageHistories = Map.empty<Text, ImageHistory>();

  type SiteSettings = {
    socialLinks : [Text];
    otherSettings : Text;
    logo : ?Storage.ExternalBlob;
  };

  var siteSettings : SiteSettings = {
    socialLinks = [];
    otherSettings = "Default";
    logo = null;
  };

  type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  public shared ({ caller }) func updateSiteSettings(newSettings : SiteSettings) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update site settings");
    };
    siteSettings := newSettings;
  };

  public shared ({ caller }) func uploadOriginalImage(image : Image) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can upload images");
    };

    images.add(image.id, image);

    let history : ImageHistory = {
      originalImage = image;
      updates = [];
    };
    imageHistories.add(image.id, history);
  };

  public shared ({ caller }) func replaceImage(update : ImageUpdate) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can replace images");
    };

    switch (images.get(update.id)) {
      case (null) {
        Runtime.trap("Image not found");
      };
      case (?existingImage) {
        let newImage : Image = {
          id = existingImage.id;
          url = switch (
            update.newUrl,
            update.replacingUser,
          ) {
            case (?newUrl, null) { newUrl };
            case (null, ?userImage) { userImage.url };
            case (null, null) { existingImage.url };
            case (_, _) { existingImage.url };
          };
          name = switch (
            update.newName,
            update.replacingUser,
          ) {
            case (?newName, null) { newName };
            case (null, ?userImage) { userImage.name };
            case (null, null) { existingImage.name };
            case (_, _) { existingImage.name };
          };
          size = existingImage.size;
          uploadedBy = existingImage.uploadedBy;
          uploadedAt = existingImage.uploadedAt;
          blob = switch (
            update.newBlob,
            update.replacingUser,
          ) {
            case (?newBlob, null) { ?newBlob };
            case (null, ?userImage) { userImage.blob };
            case (null, null) { existingImage.blob };
            case (_, _) { existingImage.blob };
          };
        };
        images.add(update.id, newImage);

        switch (imageHistories.get(update.id)) {
          case (null) {
            let newHistory : ImageHistory = {
              originalImage = existingImage;
              updates = [update];
            };
            imageHistories.add(update.id, newHistory);
          };
          case (?existingHistory) {
            let updatedHistory : ImageHistory = {
              originalImage = existingHistory.originalImage;
              updates = existingHistory.updates.concat([update]);
            };
            imageHistories.add(update.id, updatedHistory);
          };
        };
      };
    };
  };

  public shared ({ caller }) func deleteImage(imageId : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can delete images");
    };

    switch (images.get(imageId)) {
      case (null) {
        Runtime.trap("Image not found");
      };
      case (?_) {
        ignore images.remove(imageId);
        ignore imageHistories.remove(imageId);
      };
    };
  };

  public query ({ caller }) func getAllImages() : async [Image] {
    images.values().toArray();
  };

  public query ({ caller }) func getUpdateHistory(imageId : Text) : async [ImageUpdate] {
    switch (imageHistories.get(imageId)) {
      case (null) { Runtime.trap("Image history not found") };
      case (?history) { history.updates };
    };
  };

  public query ({ caller }) func getImage(imageId : Text) : async Image {
    switch (images.get(imageId)) {
      case (null) { Runtime.trap("Image not found") };
      case (?image) { image };
    };
  };
};
