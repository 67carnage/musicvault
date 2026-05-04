import type {
  AddSongArgs,
  EditSongArgs,
  ExternalBlob,
  SongId,
  SongView,
} from "@/backend";

export type { SongView, SongId, AddSongArgs, EditSongArgs, ExternalBlob };

export type ActiveView = "library" | "player" | "lyrics";
