import List "mo:core/List";
import Storage "mo:caffeineai-object-storage/Storage";
import Types "../types/songs";

module {
  public type SongList = List.List<Types.Song>;

  public func addSong(songs : SongList, nextId : Nat, args : Types.AddSongArgs) : Types.Song {
    let song : Types.Song = {
      id = nextId;
      var name = args.name;
      var artist = args.artist;
      var album = args.album;
      var duration = args.duration;
      var lyrics = "";
      var coverArt = null;
    };
    songs.add(song);
    song;
  };

  public func editSong(songs : SongList, args : Types.EditSongArgs) : Bool {
    switch (songs.find(func(s : Types.Song) : Bool { s.id == args.id })) {
      case null { false };
      case (?song) {
        song.name := args.name;
        song.artist := args.artist;
        song.album := args.album;
        song.duration := args.duration;
        true;
      };
    };
  };

  public func deleteSong(songs : SongList, id : Types.SongId) : Bool {
    let sizeBefore = songs.size();
    let kept = songs.filter(func(s : Types.Song) : Bool { s.id != id });
    if (kept.size() == sizeBefore) {
      false;
    } else {
      songs.clear();
      songs.append(kept);
      true;
    };
  };

  public func getSong(songs : SongList, id : Types.SongId) : ?Types.SongView {
    switch (songs.find(func(s : Types.Song) : Bool { s.id == id })) {
      case null { null };
      case (?song) { ?toView(song) };
    };
  };

  public func listSongs(songs : SongList) : [Types.SongView] {
    songs.map<Types.Song, Types.SongView>(func(s) { toView(s) }).toArray();
  };

  public func setLyrics(songs : SongList, id : Types.SongId, lyrics : Text) : Bool {
    switch (songs.find(func(s : Types.Song) : Bool { s.id == id })) {
      case null { false };
      case (?song) { song.lyrics := lyrics; true };
    };
  };

  public func setCoverArt(songs : SongList, id : Types.SongId, blob : Storage.ExternalBlob) : Bool {
    switch (songs.find(func(s : Types.Song) : Bool { s.id == id })) {
      case null { false };
      case (?song) { song.coverArt := ?blob; true };
    };
  };

  public func toView(song : Types.Song) : Types.SongView {
    {
      id = song.id;
      name = song.name;
      artist = song.artist;
      album = song.album;
      duration = song.duration;
      lyrics = song.lyrics;
      coverArt = song.coverArt;
    };
  };
};
