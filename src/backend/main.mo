import List "mo:core/List";
import MixinObjectStorage "mo:caffeineai-object-storage/Mixin";
import Storage "mo:caffeineai-object-storage/Storage";
import SongsMixin "mixins/songs-api";
import SongLib "lib/songs";

actor {
  let songs : SongLib.SongList = List.empty();
  include MixinObjectStorage();
  include SongsMixin(songs);
};

