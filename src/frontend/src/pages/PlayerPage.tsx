import { ImageUpload } from "@/components/ImageUpload";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import {
  usePlayerBackground,
  useSetPlayerBackground,
} from "@/hooks/usePlayerBackground";
import { useSongs } from "@/hooks/useSongs";
import type { SongView } from "@/types";
import {
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

// ─── Progress Slider ─────────────────────────────────────────────────────────
function ProgressSlider({
  value,
  onChange,
}: {
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="group flex items-center gap-2">
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        data-ocid="player.progress_slider"
        aria-label="Playback progress"
        className="
          w-full h-1.5 rounded-full appearance-none cursor-pointer
          bg-border/50
          [&::-webkit-slider-thumb]:appearance-none
          [&::-webkit-slider-thumb]:w-3.5
          [&::-webkit-slider-thumb]:h-3.5
          [&::-webkit-slider-thumb]:rounded-full
          [&::-webkit-slider-thumb]:bg-accent
          [&::-webkit-slider-thumb]:shadow-md
          [&::-webkit-slider-thumb]:cursor-pointer
          [&::-webkit-slider-runnable-track]:rounded-full
          [&::-moz-range-thumb]:w-3.5
          [&::-moz-range-thumb]:h-3.5
          [&::-moz-range-thumb]:rounded-full
          [&::-moz-range-thumb]:bg-accent
          [&::-moz-range-thumb]:border-0
        "
        style={{
          background: `linear-gradient(to right, oklch(var(--accent)) ${value}%, oklch(var(--border) / 0.5) ${value}%)`,
        }}
      />
    </div>
  );
}

// ─── Song Row ─────────────────────────────────────────────────────────────────
function SongRow({
  song,
  index,
  isActive,
  onSelect,
}: {
  song: SongView;
  index: number;
  isActive: boolean;
  onSelect: (song: SongView) => void;
}) {
  const coverUrl = song.coverArt?.getDirectURL();
  return (
    <button
      type="button"
      onClick={() => onSelect(song)}
      data-ocid={`player.song.item.${index}`}
      className={`w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-lg transition-smooth group ${
        isActive
          ? "bg-accent/20 border border-accent/40"
          : "hover:bg-muted/60 border border-transparent"
      }`}
    >
      {/* Thumbnail */}
      <div className="w-10 h-10 shrink-0 rounded-md overflow-hidden bg-muted/40">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={song.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <Music className="h-4 w-4 text-muted-foreground/50" />
          </div>
        )}
      </div>
      {/* Info */}
      <div className="min-w-0 flex-1">
        <p
          className={`text-sm font-semibold truncate ${
            isActive ? "text-accent" : "text-foreground"
          }`}
        >
          {song.name}
        </p>
        <p className="text-xs text-muted-foreground truncate">{song.artist}</p>
      </div>
      {/* Duration */}
      {song.duration && (
        <span className="shrink-0 text-xs text-muted-foreground/70 font-mono">
          {song.duration}
        </span>
      )}
    </button>
  );
}

// ─── No Song Empty State ──────────────────────────────────────────────────────
function EmptyPlayerState() {
  return (
    <div
      className="flex flex-col items-center justify-center gap-4 text-center py-12"
      data-ocid="player.empty_state"
    >
      <div className="w-24 h-24 rounded-2xl bg-muted/30 border border-border/30 flex items-center justify-center">
        <Music className="h-12 w-12 text-muted-foreground/40" />
      </div>
      <div>
        <p className="font-display font-bold text-xl text-muted-foreground">
          No song selected
        </p>
        <p className="text-sm text-muted-foreground/60 mt-1">
          Pick a track from the list to start listening
        </p>
      </div>
    </div>
  );
}

// ─── Cover Art ────────────────────────────────────────────────────────────────
function CoverArt({ url, name }: { url?: string; name?: string }) {
  return (
    <div className="relative w-52 h-52 md:w-64 md:h-64 rounded-2xl overflow-hidden shadow-2xl bg-muted/30 flex items-center justify-center shrink-0">
      {url ? (
        <img src={url} alt={name} className="w-full h-full object-cover" />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted/60 to-muted/20">
          <Music className="h-20 w-20 text-muted-foreground/30" />
        </div>
      )}
    </div>
  );
}

// ─── Main PlayerPage ──────────────────────────────────────────────────────────
export default function PlayerPage({
  selectedSong,
  onSelectSong,
}: {
  selectedSong: SongView | null;
  onSelectSong: (song: SongView | null) => void;
}) {
  const { data: songs, isLoading: songsLoading } = useSongs();
  const { data: bg } = usePlayerBackground();
  const setBackground = useSetPlayerBackground();

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showLyrics, setShowLyrics] = useState(false);

  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const bgUrl = bg?.getDirectURL();
  const coverUrl = selectedSong?.coverArt?.getDirectURL();

  // Auto-advance progress when "playing"
  useEffect(() => {
    if (isPlaying) {
      timerRef.current = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            setIsPlaying(false);
            return 0;
          }
          return p + 0.5;
        });
      }, 200);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  // Reset player when song changes
  const prevSongId = useRef<string | undefined>(undefined);
  const currentSongId = selectedSong ? String(selectedSong.id) : undefined;
  if (currentSongId !== prevSongId.current) {
    prevSongId.current = currentSongId;
    setIsPlaying(false);
    setProgress(0);
    setShowLyrics(false);
  }

  const handlePrev = () => {
    if (!songs?.length) return;
    const idx = songs.findIndex((s) => s.id === selectedSong?.id);
    const prev = idx <= 0 ? songs[songs.length - 1] : songs[idx - 1];
    onSelectSong(prev);
  };

  const handleNext = () => {
    if (!songs?.length) return;
    const idx = songs.findIndex((s) => s.id === selectedSong?.id);
    const next =
      idx === -1 || idx >= songs.length - 1 ? songs[0] : songs[idx + 1];
    onSelectSong(next);
  };

  // Fake timestamps derived from progress
  const totalSeconds = (() => {
    if (!selectedSong?.duration) return 0;
    const parts = selectedSong.duration.split(":").map(Number);
    return parts.length === 2 ? (parts[0] ?? 0) * 60 + (parts[1] ?? 0) : 0;
  })();
  const elapsed = Math.round((progress / 100) * totalSeconds);
  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div
      className="relative flex h-full min-h-0 overflow-hidden"
      data-ocid="player.page"
    >
      {/* ── Background image layer ── */}
      {bgUrl && (
        <>
          <div
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(24px) brightness(0.35)",
              transform: "scale(1.1)",
            }}
          />
          <div className="absolute inset-0 z-0 bg-background/60" />
        </>
      )}

      {/* ── Song List (left panel) ── */}
      <aside className="relative z-10 w-64 shrink-0 border-r border-border/30 bg-card/60 backdrop-blur-sm flex flex-col hidden md:flex">
        <div className="px-4 py-4 border-b border-border/30">
          <p className="font-display font-bold text-sm text-foreground">
            Your Library
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {songs?.length ?? 0} songs
          </p>
        </div>

        <ScrollArea className="flex-1">
          <div className="p-3 flex flex-col gap-1">
            {songsLoading ? (
              Array.from({ length: 5 }, (_, i) => i).map((i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 px-3 py-2"
                  data-ocid="player.list.loading_state"
                >
                  <Skeleton className="w-10 h-10 rounded-md shrink-0" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-3/4 mb-1.5" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              ))
            ) : songs?.length ? (
              songs.map((song, i) => (
                <SongRow
                  key={String(song.id)}
                  song={song}
                  index={i + 1}
                  isActive={selectedSong?.id === song.id}
                  onSelect={onSelectSong}
                />
              ))
            ) : (
              <p
                className="text-xs text-muted-foreground/50 px-3 py-4"
                data-ocid="player.songs.empty_state"
              >
                No songs in library yet.
              </p>
            )}
          </div>
        </ScrollArea>

        {/* Background upload */}
        <div className="p-4 border-t border-border/30 flex flex-col gap-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Player Background
          </p>
          <ImageUpload
            label="Upload Background"
            currentUrl={bgUrl}
            onFile={(file) =>
              setBackground.mutate(file, {
                onSuccess: () => toast.success("Background updated!"),
              })
            }
            isPending={setBackground.isPending}
            ocid="player.background.upload_button"
            aspectRatio="wide"
          />
        </div>
      </aside>

      {/* ── Player Panel (center) ── */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-between min-h-0 overflow-y-auto p-6 gap-6">
        {/* Top: cover + info */}
        <div className="flex-1 flex flex-col items-center justify-center gap-6 w-full max-w-sm">
          <CoverArt url={coverUrl} name={selectedSong?.name} />

          {selectedSong ? (
            <div className="text-center min-w-0 w-full">
              <p className="font-display font-bold text-2xl text-foreground truncate">
                {selectedSong.name}
              </p>
              <p className="text-muted-foreground mt-1 truncate">
                {selectedSong.artist}
              </p>
              {selectedSong.album && (
                <p className="text-sm text-muted-foreground/60 truncate">
                  {selectedSong.album}
                </p>
              )}
              {selectedSong.lyrics && (
                <button
                  type="button"
                  onClick={() => setShowLyrics((v) => !v)}
                  data-ocid="player.lyrics_toggle"
                  className="mt-2 text-xs text-accent hover:text-accent/80 underline underline-offset-2 transition-smooth"
                >
                  {showLyrics ? "Hide lyrics" : "Show lyrics"}
                </button>
              )}
            </div>
          ) : (
            <EmptyPlayerState />
          )}

          {/* Lyrics panel */}
          {showLyrics && selectedSong?.lyrics && (
            <div
              className="w-full max-h-44 overflow-y-auto rounded-xl bg-card/70 backdrop-blur-sm border border-border/40 p-4"
              data-ocid="player.lyrics_panel"
            >
              <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-body leading-relaxed">
                {selectedSong.lyrics}
              </pre>
            </div>
          )}
        </div>

        {/* Bottom: controls */}
        <div className="w-full max-w-sm flex flex-col gap-3">
          {/* Progress */}
          <div className="flex flex-col gap-1">
            <ProgressSlider value={progress} onChange={setProgress} />
            <div className="flex justify-between text-xs text-muted-foreground/70 font-mono">
              <span data-ocid="player.elapsed_time">
                {totalSeconds > 0 ? fmt(elapsed) : "0:00"}
              </span>
              <span data-ocid="player.total_time">
                {selectedSong?.duration ?? "0:00"}
              </span>
            </div>
          </div>

          {/* Playback buttons */}
          <div className="flex items-center justify-center gap-4">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handlePrev}
              disabled={!selectedSong || !songs?.length}
              data-ocid="player.prev_button"
              aria-label="Previous track"
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              <SkipBack className="h-5 w-5" />
            </Button>

            <Button
              type="button"
              size="icon"
              onClick={() => setIsPlaying((p) => !p)}
              disabled={!selectedSong}
              data-ocid="player.play_pause_button"
              aria-label={isPlaying ? "Pause" : "Play"}
              className="w-14 h-14 rounded-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg transition-smooth disabled:opacity-40"
            >
              {isPlaying ? (
                <Pause className="h-6 w-6" />
              ) : (
                <Play className="h-6 w-6 ml-0.5" />
              )}
            </Button>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={handleNext}
              disabled={!selectedSong || !songs?.length}
              data-ocid="player.next_button"
              aria-label="Next track"
              className="text-muted-foreground hover:text-foreground transition-smooth"
            >
              <SkipForward className="h-5 w-5" />
            </Button>
          </div>

          {/* Volume + badge */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-muted-foreground/50">
              <Volume2 className="h-4 w-4" />
              <span className="text-xs">Visual mode</span>
            </div>
            {selectedSong && (
              <Badge
                variant="secondary"
                className="text-xs font-mono bg-muted/50 border-border/50"
                data-ocid="player.song_badge"
              >
                {selectedSong.album || "Single"}
              </Badge>
            )}
          </div>
        </div>
      </div>

      {/* ── Mobile Background Upload (bottom sheet hint) ── */}
      <div className="relative z-10 md:hidden absolute bottom-0 left-0 right-0 p-4 border-t border-border/30 bg-card/80 backdrop-blur-sm flex flex-col gap-2">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Player Background
        </p>
        <ImageUpload
          label="Upload Background"
          currentUrl={bgUrl}
          onFile={(file) =>
            setBackground.mutate(file, {
              onSuccess: () => toast.success("Background updated!"),
            })
          }
          isPending={setBackground.isPending}
          ocid="player.background.mobile.upload_button"
          aspectRatio="wide"
        />
      </div>
    </div>
  );
}
