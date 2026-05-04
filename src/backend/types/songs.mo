import Storage "mo:caffeineai-object-storage/Storage";

module {
  public type SongId = Nat;

  public type Song = {
    id : SongId;
    var name : Text;
    var artist : Text;
    var album : Text;
    var duration : ?Text;
    var lyrics : Text;
    var coverArt : ?Storage.ExternalBlob;
  };

  public type SongView = {
    id : SongId;
    name : Text;
    artist : Text;
    album : Text;
    duration : ?Text;
    lyrics : Text;
    coverArt : ?Storage.ExternalBlob;
  };

  public type AddSongArgs = {
    name : Text;
    artist : Text;
    album : Text;
    duration : ?Text;
  };

  public type EditSongArgs = {
    id : SongId;
    name : Text;
    artist : Text;
    album : Text;
    duration : ?Text;
  };
};
