import { createActor } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

const QK = "playerBackground";

export function usePlayerBackground() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: [QK],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getPlayerBackground();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetPlayerBackground() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (file: File) => {
      if (!actor) throw new Error("Not connected");
      const bytes = new Uint8Array(await file.arrayBuffer());
      const { ExternalBlob } = await import("@/backend");
      const blob = ExternalBlob.fromBytes(bytes);
      return actor.setPlayerBackground(blob);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: [QK] }),
  });
}
