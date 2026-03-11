import { useMemo, useState } from "react";
import { ExternalLink, Headphones } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import type { GeneratedRoom, RoomObject } from "@/types/room";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function RoomItem({ item }: { item: RoomObject }) {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  const style = useMemo(
    () => ({
      "--accent": item.color,
    }) as React.CSSProperties,
    [item.color],
  );

  const handlePreview = () => {
    if (!item.previewUrl) {
      return;
    }

    if (audio) {
      audio.pause();
      setAudio(null);
      return;
    }

    const nextAudio = new Audio(item.previewUrl);
    nextAudio.play().catch(() => undefined);
    nextAudio.onended = () => setAudio(null);
    setAudio(nextAudio);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button
          className={cn(
            "group relative overflow-hidden rounded-[24px] border border-white/70 bg-white/70 p-4 text-left shadow-lg transition hover:-translate-y-1 hover:shadow-xl",
            item.type === "vinyl" && "md:col-span-2 md:row-span-2",
          )}
          style={style}
        >
          <div
            className="absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 30%, white), transparent 45%)",
            }}
          />
          <div className="relative flex h-full flex-col justify-between gap-4">
            <div className="space-y-2">
              <span className="inline-flex rounded-full bg-slate-950 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-white">
                {item.type}
              </span>
              <h3 className="font-display text-xl font-bold">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.subtitle}</p>
            </div>
            {item.image ? (
              <img
                src={item.image}
                alt={item.title}
                className="h-28 w-full rounded-[20px] object-cover"
              />
            ) : (
              <div
                className="flex h-28 items-center justify-center rounded-[20px] text-sm font-medium text-slate-700"
                style={{ backgroundColor: `${item.color}22` }}
              >
                Interactive object
              </div>
            )}
          </div>
        </button>
      </DialogTrigger>

      <DialogContent>
        <DialogTitle className="font-display text-2xl font-bold">{item.title}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted-foreground">{item.subtitle}</DialogDescription>
        <p className="mt-4 text-sm leading-6 text-slate-700">{item.details}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {item.previewUrl ? (
            <Button variant="secondary" onClick={handlePreview}>
              <Headphones className="h-4 w-4" />
              {audio ? "Stop preview" : "Play preview"}
            </Button>
          ) : null}
          {item.href ? (
            <Button asChild variant="outline">
              <a href={item.href} target="_blank" rel="noreferrer">
                <ExternalLink className="h-4 w-4" />
                Open in Spotify
              </a>
            </Button>
          ) : null}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function RoomScene({ room }: { room: GeneratedRoom }) {
  return (
    <section className="space-y-6">
      <div className="museum-room rounded-[36px] border border-white/80 bg-[#fdf7ee]/90 p-5 shadow-room md:p-8">
        <div className="museum-room__shell">
          <div className="museum-room__back-wall" />
          <div className="museum-room__floor" />
          <div className="museum-room__grid">
            {room.objects.map((item) => (
              <RoomItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
