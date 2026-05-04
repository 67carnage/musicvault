import Storage "mo:caffeineai-object-storage/Storage";
import SongLib "../lib/songs";
import Types "../types/songs";

mixin (songs : SongLib.SongList) {

  var nextId : Nat = 0;
  var playerBackground : ?Storage.ExternalBlob = null;

  public func addSong(args : Types.AddSongArgs) : async Types.SongId {
    let song = SongLib.addSong(songs, nextId, args);
    nextId += 1;
    song.id;
  };

  public func editSong(args : Types.EditSongArgs) : async Bool {
    SongLib.editSong(songs, args);
  };

  public func deleteSong(id : Types.SongId) : async Bool {
    SongLib.deleteSong(songs, id);
  };

  public query func getSong(id : Types.SongId) : async ?Types.SongView {
    SongLib.getSong(songs, id);
  };

  public query func listSongs() : async [Types.SongView] {
    SongLib.listSongs(songs);
  };

  public func setLyrics(id : Types.SongId, lyrics : Text) : async Bool {
    SongLib.setLyrics(songs, id, lyrics);
  };

  public func setCoverArt(id : Types.SongId, coverArt : Storage.ExternalBlob) : async Bool {
    SongLib.setCoverArt(songs, id, coverArt);
  };

  public func setPlayerBackground(background : Storage.ExternalBlob) : async () {
    playerBackground := ?background;
  };

  public query func getPlayerBackground() : async ?Storage.ExternalBlob {
    playerBackground;
  };
};
