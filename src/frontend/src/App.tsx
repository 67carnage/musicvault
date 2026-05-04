import { ImageUpload } from "@/components/ImageUpload";
import { Layout } from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { Textarea } from "@/components/ui/textarea";
import {
  usePlayerBackground,
  useSetPlayerBackground,
} from "@/hooks/usePlayerBackground";
import { useSetLyrics, useSongs } from "@/hooks/useSongs";
import { LibraryPage } from "@/pages/LibraryPage";
import type { ActiveView, SongView } from "@/types";
import { useState } from "react";
import { toast } from "sonner";

// ─── Player Page ──────────────────────────────────────────────────────────────
function PlayerPage({ selectedSong }: { selectedSong: SongView | null }) {
  const { data: bg } = usePlayerBackground();
  const setBackground = useSetPlayerBackground();
  const bgUrl = bg?.getDirectURL();
  const coverUrl = selectedSong?.coverArt?.getDirectURL();

  return (
    <div
      data-ocid="player.page"
      className="relative min-h-full flex flex-col items-center justify-center p-6 overflow-hidden"
      style={
        bgUrl
          ? {
              backgroundImage: `url(${bgUrl})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : undefined
      }
    >
      {bgUrl && <div className="absolute inset-0 bg-background/70" />}

      <div className="relative z-10 flex flex-col items-center gap-8 w-full max-w-md">
        {/* Album Art */}
        <div className="w-56 h-56 rounded-2xl overflow-hidden shadow-2xl bg-muted/40 flex items-center justify-center">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={selectedSong?.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src="/assets/generated/music-hero.dim_800x450.jpg"
              alt="Player background"
              className="w-full h-full object-cover opacity-60"
            />
          )}
        </div>

        {/* Song info */}
        <div className="text-center">
          {selectedSong ? (
            <>
              <p className="font-display font-bold text-2xl text-foreground">
                {selectedSong.name}
              </p>
              <p className="text-muted-foreground mt-1">
                {selectedSong.artist}
              </p>
              <p className="text-muted-foreground/60 text-sm">
                {selectedSong.album}
              </p>
              {selectedSong.duration && (
                <p className="text-accent text-sm font-mono mt-1">
                  {selectedSong.duration}
                </p>
              )}
            </>
          ) : (
            <>
              <p className="font-display font-semibold text-lg text-muted-foreground">
                No song selected
              </p>
              <p className="text-sm text-muted-foreground/60 mt-1">
                Pick a song from the Library
              </p>
            </>
          )}
        </div>

        {/* Background Upload */}
        <div className="w-full">
          <p className="text-xs text-muted-foreground text-center mb-3 uppercase tracking-widest">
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
      </div>
    </div>
  );
}

// ─── Lyrics Page ──────────────────────────────────────────────────────────────
function LyricsPage({ selectedSong }: { selectedSong: SongView | null }) {
  const { data: songs } = useSongs();
  const setLyrics = useSetLyrics();
  const [activeSong, setActiveSong] = useState<SongView | null>(selectedSong);
  const [text, setText] = useState(selectedSong?.lyrics ?? "");
  const [dirty, setDirty] = useState(false);

  const handleSelect = (song: SongView) => {
    setActiveSong(song);
    setText(song.lyrics ?? "");
    setDirty(false);
  };

  const handleSave = async () => {
    if (!activeSong) return;
    await setLyrics.mutateAsync({ id: activeSong.id, lyrics: text });
    setDirty(false);
    toast.success("Lyrics saved!");
  };

  return (
    <div className="flex h-full" data-ocid="lyrics.page">
      {/* Song picker */}
      <div className="w-48 shrink-0 border-r border-border/40 bg-card overflow-y-auto">
        <p className="px-3 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-widest">
          Songs
        </p>
        {(songs ?? []).map((s) => (
          <button
            key={String(s.id)}
            type="button"
            onClick={() => handleSelect(s)}
            data-ocid="lyrics.song.tab"
            className={`w-full text-left px-3 py-2.5 text-sm truncate transition-smooth ${
              activeSong?.id === s.id
                ? "bg-primary/15 text-primary font-semibold"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`}
          >
            {s.name}
          </button>
        ))}
        {!songs?.length && (
          <p
            className="px-3 py-2 text-xs text-muted-foreground/50"
            data-ocid="lyrics.empty_state"
          >
            No songs yet
          </p>
        )}
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col min-w-0 p-4 gap-4">
        {activeSong ? (
          <>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="font-display font-bold text-foreground truncate">
                  {activeSong.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activeSong.artist}
                </p>
              </div>
              <Button
                type="button"
                disabled={!dirty || setLyrics.isPending}
                onClick={handleSave}
                data-ocid="lyrics.save_button"
                className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-40"
              >
                {setLyrics.isPending ? "Saving..." : "Save Lyrics"}
              </Button>
            </div>
            <Textarea
              data-ocid="lyrics.lyrics.textarea"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setDirty(true);
              }}
              rows={20}
              placeholder="Paste or type lyrics here..."
              className="flex-1 font-mono text-sm resize-none h-full"
            />
          </>
        ) : (
          <div
            className="flex-1 flex items-center justify-center"
            data-ocid="lyrics.empty_state"
          >
            <p className="text-muted-foreground">
              Select a song to edit its lyrics
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── App Root ────────────────────────────────────────────────────────────────────
export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>("library");
  const [selectedSong, setSelectedSong] = useState<SongView | null>(null);

  const handleSelectSong = (song: SongView | null) => {
    setSelectedSong(song);
  };

  return (
    <>
      <Toaster richColors position="top-right" />
      <Layout activeView={activeView} onNavigate={setActiveView}>
        {activeView === "library" && (
          <LibraryPage
            onSelectSong={handleSelectSong}
            selectedSong={selectedSong}
          />
        )}
        {activeView === "player" && <PlayerPage selectedSong={selectedSong} />}
        {activeView === "lyrics" && <LyricsPage selectedSong={selectedSong} />}
      </Layout>
    </>
  );
}
