import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { SongView } from "@/types";
import { Edit, Image, MoreVertical, Music, Trash2 } from "lucide-react";

interface SongCardProps {
  song: SongView;
  index: number;
  onEdit: (song: SongView) => void;
  onDelete: (song: SongView) => void;
  onEditLyrics: (song: SongView) => void;
  onEditCover: (song: SongView) => void;
  onSelect: (song: SongView) => void;
  isSelected?: boolean;
}

export function SongCard({
  song,
  index,
  onEdit,
  onDelete,
  onEditLyrics,
  onEditCover,
  onSelect,
  isSelected,
}: SongCardProps) {
  const coverUrl = song.coverArt?.getDirectURL();

  return (
    <button
      type="button"
      aria-label={`Select ${song.name}`}
      data-ocid={`library.item.${index}`}
      className={`group bg-card rounded-lg border overflow-hidden cursor-pointer transition-smooth hover:shadow-lg hover:-translate-y-0.5 text-left w-full ${
        isSelected ? "border-accent/60 shadow-md" : "border-border/40"
      }`}
      onClick={() => onSelect(song)}
    >
      {/* Cover Art */}
      <div className="aspect-square relative bg-muted/40">
        {coverUrl ? (
          <img
            src={coverUrl}
            alt={song.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <Music className="h-10 w-10 text-muted-foreground/40" />
          </div>
        )}
        {isSelected && (
          <div className="absolute top-2 right-2">
            <Badge
              variant="default"
              className="bg-accent text-accent-foreground text-xs px-1.5 py-0.5"
            >
              ♪
            </Badge>
          </div>
        )}
      </div>

      {/* Info + Actions */}
      <div className="p-3 flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-display font-semibold text-sm text-card-foreground truncate">
            {song.name}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            {song.artist}
          </p>
          <p className="text-xs text-muted-foreground/60 truncate">
            {song.album}
          </p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              data-ocid={`library.edit_button.${index}`}
              className="h-7 w-7 shrink-0 opacity-0 group-hover:opacity-100 transition-smooth text-muted-foreground hover:text-foreground"
            >
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            data-ocid={`library.dropdown_menu.${index}`}
          >
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                onEdit(song);
              }}
              data-ocid={`library.edit_details.${index}`}
            >
              <Edit className="h-3.5 w-3.5 mr-2" /> Edit Details
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                onEditLyrics(song);
              }}
              data-ocid={`library.edit_lyrics.${index}`}
            >
              <Music className="h-3.5 w-3.5 mr-2" /> Edit Lyrics
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={(e) => {
                e.stopPropagation();
                onEditCover(song);
              }}
              data-ocid={`library.edit_cover.${index}`}
            >
              <Image className="h-3.5 w-3.5 mr-2" /> Change Cover
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              variant="destructive"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(song);
              }}
              data-ocid={`library.delete_button.${index}`}
            >
              <Trash2 className="h-3.5 w-3.5 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </button>
  );
}
