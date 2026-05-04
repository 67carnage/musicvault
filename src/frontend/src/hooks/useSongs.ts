import { createActor } from "@/backend";
import type { AddSongArgs, EditSongArgs, SongId } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const QK = "songs";

export function useSongs() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [QK],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listSongs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddSong() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: AddSongArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.addSong(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}

export function useEditSong() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (args: EditSongArgs) => {
      if (!actor) throw new Error("Not connected");
      return actor.editSong(args);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}

export function useDeleteSong() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: SongId) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSong(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}

export function useSetLyrics() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, lyrics }: { id: SongId; lyrics: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.setLyrics(id, lyrics);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}

export function useSetCoverArt() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, file }: { id: SongId; file: File }) => {
      if (!actor) throw new Error("Not connected");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const { ExternalBlob } = await import("@/backend");
      const blob = ExternalBlob.fromBytes(bytes);
      return actor.setCoverArt(id, blob);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}
