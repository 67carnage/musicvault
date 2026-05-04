import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { ActiveView } from "@/types";
import { Library, Music, Play, X } from "lucide-react";

interface SidebarProps {
  activeView: ActiveView;
  onNavigate: (view: ActiveView) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const navItems: {
  view: ActiveView;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { view: "library", label: "Library", icon: Library },
  { view: "player", label: "Player", icon: Play },
  { view: "lyrics", label: "Lyrics", icon: Music },
];

export function Sidebar({
  activeView,
  onNavigate,
  isOpen,
  onClose,
}: SidebarProps) {
  return (
    <aside
      data-ocid="sidebar.panel"
      className={`
        fixed inset-y-0 left-0 z-40 w-56 flex flex-col bg-card border-r border-border/40
        transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0 md:z-auto
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
    >
      {/* Logo */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-border/40">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-md bg-accent flex items-center justify-center">
            <Music className="h-4 w-4 text-accent-foreground" />
          </div>
          <span className="font-display font-bold text-base text-card-foreground">
            Melodyne
          </span>
        </div>
        {onClose && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="h-7 w-7 md:hidden"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-4 flex flex-col gap-1">
        {navItems.map(({ view, label, icon: Icon }) => (
          <button
            key={view}
            type="button"
            data-ocid={`sidebar.${view}.tab`}
            onClick={() => {
              onNavigate(view);
              onClose?.();
            }}
            className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-md text-sm font-body transition-smooth ${
              activeView === view
                ? "bg-primary/15 text-primary font-semibold"
                : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </button>
        ))}
      </nav>

      <Separator className="opacity-40" />

      {/* Footer */}
      <div className="px-4 py-4">
        <p className="text-xs text-muted-foreground/50 text-center leading-relaxed">
          © {new Date().getFullYear()}.{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-smooth"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
