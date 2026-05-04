import { ImageUpload } from "@/components/ImageUpload";
import { SearchBar } from "@/components/SearchBar";
import { SongCard } from "@/components/SongCard";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import {
  useAddSong,
  useDeleteSong,
  useEditSong,
  useSetCoverArt,
  useSetLyrics,
  useSongs,
} from "@/hooks/useSongs";
import type { AddSongArgs, SongView } from "@/types";
import { Music, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

interface LibraryPageProps {
  onSelectSong: (song: SongView | null) => void;
  selectedSong: SongView | null;
}

export function LibraryPage({ onSelectSong, selectedSong }: LibraryPageProps) {
  const { data: songs, isLoading } = useSongs();
  const addSong = useAddSong();
  const editSong = useEditSong();
  const deleteSong = useDeleteSong();
  const setLyrics = useSetLyrics();
  const setCoverArt = useSetCoverArt();

  const [search, setSearch] = useState("");
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<SongView | null>(null);
  const [lyricsTarget, setLyricsTarget] = useState<SongView | null>(null);
  const [coverTarget, setCoverTarget] = useState<SongView | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SongView | null>(null);

  const [form, setForm] = useState<AddSongArgs>({
    name: "",
    artist: "",
    album: "",
    duration: undefined,
  });
  const [editForm, setEditForm] = useState<AddSongArgs>({
    name: "",
    artist: "",
    album: "",
    duration: undefined,
  });
  const [lyricsText, setLyricsText] = useState("");
  const [durationInput, setDurationInput] = useState("");
  const [editDurationInput, setEditDurationInput] = useState("");

  const filtered = (songs ?? []).filter((s) => {
    const q = search.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.artist.toLowerCase().includes(q) ||
      s.album.toLowerCase().includes(q)
    );
  });

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.artist.trim()) return;
    await addSong.mutateAsync({
      ...form,
      duration: durationInput.trim() || undefined,
    });
    setForm({ name: "", artist: "", album: "", duration: undefined });
    setDurationInput("");
    setAddOpen(false);
    toast.success("Song added!");
  };

  const handleEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    await editSong.mutateAsync({
      id: editTarget.id,
      ...editForm,
      duration: editDurationInput.trim() || undefined,
    });
    setEditTarget(null);
    toast.success("Song updated!");
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    await deleteSong.mutateAsync(deleteTarget.id);
    if (selectedSong?.id === deleteTarget.id) onSelectSong(null);
    setDeleteTarget(null);
    toast.success("Song deleted.");
  };

  const handleSaveLyrics = async () => {
    if (!lyricsTarget) return;
    await setLyrics.mutateAsync({ id: lyricsTarget.id, lyrics: lyricsText });
    setLyricsTarget(null);
    toast.success("Lyrics saved!");
  };

  const handleCoverFile = async (file: File) => {
    if (!coverTarget) return;
    await setCoverArt.mutateAsync({ id: coverTarget.id, file });
    toast.success("Cover art updated!");
  };

  return (
    <div className="p-4 md:p-6 flex flex-col gap-6">
      {/* Header row */}
      <div className="flex items-center gap-3">
        <div className="flex-1">
          <SearchBar value={search} onChange={setSearch} />
        </div>
        <Button
          type="button"
          className="shrink-0 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold"
          onClick={() => setAddOpen(true)}
          data-ocid="library.add_button"
        >
          <Plus className="h-4 w-4 mr-1" /> Add Song
        </Button>
      </div>

      {/* Song Grid */}
      {isLoading ? (
        <div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4"
          data-ocid="library.loading_state"
        >
          {Array.from({ length: 8 }, (_, i) => i).map((i) => (
            <div key={i} className="flex flex-col gap-2">
              <Skeleton className="aspect-square rounded-lg" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          className="flex flex-col items-center justify-center py-24 gap-4 text-center"
          data-ocid="library.empty_state"
        >
          <div className="h-16 w-16 rounded-full bg-muted/60 flex items-center justify-center">
            <Music className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <p className="font-display font-semibold text-foreground">
              No songs yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Add your first song to get started.
            </p>
          </div>
          <Button
            type="button"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={() => setAddOpen(true)}
            data-ocid="library.empty_add_button"
          >
            <Plus className="h-4 w-4 mr-1" /> Add Song
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filtered.map((song, i) => (
            <SongCard
              key={String(song.id)}
              song={song}
              index={i + 1}
              isSelected={selectedSong?.id === song.id}
              onSelect={onSelectSong}
              onEdit={(s) => {
                setEditTarget(s);
                setEditForm({
                  name: s.name,
                  artist: s.artist,
                  album: s.album,
                  duration: s.duration,
                });
                setEditDurationInput(s.duration ?? "");
              }}
              onDelete={setDeleteTarget}
              onEditLyrics={(s) => {
                setLyricsTarget(s);
                setLyricsText(s.lyrics ?? "");
              }}
              onEditCover={setCoverTarget}
            />
          ))}
        </div>
      )}

      {/* Add Song Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent data-ocid="library.dialog">
          <DialogHeader>
            <DialogTitle className="font-display">Add New Song</DialogTitle>
            <DialogDescription>
              Fill in the details for your new song.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAdd} className="flex flex-col gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="add-name">Song Title *</Label>
              <Input
                id="add-name"
                data-ocid="library.name.input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="e.g. Bohemian Rhapsody"
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="add-artist">Artist *</Label>
              <Input
                id="add-artist"
                data-ocid="library.artist.input"
                value={form.artist}
                onChange={(e) => setForm({ ...form, artist: e.target.value })}
                placeholder="e.g. Queen"
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="add-album">Album</Label>
              <Input
                id="add-album"
                data-ocid="library.album.input"
                value={form.album}
                onChange={(e) => setForm({ ...form, album: e.target.value })}
                placeholder="e.g. A Night at the Opera"
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="add-duration">Duration</Label>
              <Input
                id="add-duration"
                data-ocid="library.duration.input"
                value={durationInput}
                onChange={(e) => setDurationInput(e.target.value)}
                placeholder="e.g. 3:45"
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setAddOpen(false)}
                data-ocid="library.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={addSong.isPending}
                data-ocid="library.submit_button"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {addSong.isPending ? "Adding..." : "Add Song"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Edit Song Dialog */}
      <Dialog
        open={!!editTarget}
        onOpenChange={(o) => !o && setEditTarget(null)}
      >
        <DialogContent data-ocid="library.edit_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">Edit Song</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleEdit} className="flex flex-col gap-4">
            <div className="grid gap-1.5">
              <Label htmlFor="edit-name">Song Title *</Label>
              <Input
                id="edit-name"
                data-ocid="library.edit_name.input"
                value={editForm.name}
                onChange={(e) =>
                  setEditForm({ ...editForm, name: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="edit-artist">Artist *</Label>
              <Input
                id="edit-artist"
                data-ocid="library.edit_artist.input"
                value={editForm.artist}
                onChange={(e) =>
                  setEditForm({ ...editForm, artist: e.target.value })
                }
                required
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="edit-album">Album</Label>
              <Input
                id="edit-album"
                data-ocid="library.edit_album.input"
                value={editForm.album}
                onChange={(e) =>
                  setEditForm({ ...editForm, album: e.target.value })
                }
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="edit-duration">Duration</Label>
              <Input
                id="edit-duration"
                data-ocid="library.edit_duration.input"
                value={editDurationInput}
                onChange={(e) => setEditDurationInput(e.target.value)}
                placeholder="e.g. 3:45"
              />
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setEditTarget(null)}
                data-ocid="library.edit_cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={editSong.isPending}
                data-ocid="library.edit_submit_button"
                className="bg-accent text-accent-foreground hover:bg-accent/90"
              >
                {editSong.isPending ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Lyrics Dialog */}
      <Dialog
        open={!!lyricsTarget}
        onOpenChange={(o) => !o && setLyricsTarget(null)}
      >
        <DialogContent className="max-w-lg" data-ocid="library.lyrics_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              Edit Lyrics — {lyricsTarget?.name}
            </DialogTitle>
          </DialogHeader>
          <Textarea
            data-ocid="library.lyrics.textarea"
            value={lyricsText}
            onChange={(e) => setLyricsText(e.target.value)}
            rows={12}
            placeholder="Paste or type lyrics here..."
            className="font-mono text-sm resize-y"
          />
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setLyricsTarget(null)}
              data-ocid="library.lyrics_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={setLyrics.isPending}
              onClick={handleSaveLyrics}
              data-ocid="library.lyrics_save_button"
              className="bg-accent text-accent-foreground hover:bg-accent/90"
            >
              {setLyrics.isPending ? "Saving..." : "Save Lyrics"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cover Art Dialog */}
      <Dialog
        open={!!coverTarget}
        onOpenChange={(o) => !o && setCoverTarget(null)}
      >
        <DialogContent data-ocid="library.cover_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">
              Cover Art — {coverTarget?.name}
            </DialogTitle>
            <DialogDescription>
              Upload a square image for best results.
            </DialogDescription>
          </DialogHeader>
          <div className="mx-auto w-48">
            <ImageUpload
              label="Upload Cover Art"
              currentUrl={coverTarget?.coverArt?.getDirectURL()}
              onFile={handleCoverFile}
              isPending={setCoverArt.isPending}
              ocid="library.cover.upload_button"
            />
          </div>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setCoverTarget(null)}
              data-ocid="library.cover_close_button"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirm Dialog */}
      <Dialog
        open={!!deleteTarget}
        onOpenChange={(o) => !o && setDeleteTarget(null)}
      >
        <DialogContent data-ocid="library.delete_dialog">
          <DialogHeader>
            <DialogTitle className="font-display">Delete Song?</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete &ldquo;{deleteTarget?.name}
              &rdquo;? This cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteTarget(null)}
              data-ocid="library.delete_cancel_button"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              disabled={deleteSong.isPending}
              onClick={handleDelete}
              data-ocid="library.delete_confirm_button"
            >
              {deleteSong.isPending ? "Deleting..." : "Delete"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
