import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { GeneratedRoom } from "@/types/room";

export function PersonalityPanel({ room }: { room: GeneratedRoom }) {
  const { personality } = room;

  return (
    <Card className="p-6">
      <div className="flex flex-wrap items-center gap-3">
        <Badge>{personality.archetype}</Badge>
        <Badge className="bg-amber-500 text-amber-950">{room.dominantGenre}</Badge>
      </div>
      <h2 className="mt-4 font-display text-3xl font-extrabold">Music personality</h2>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{personality.description}</p>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <Metric label="Main vibe" value={personality.mainVibe} />
        <Metric label="Energy" value={personality.energyLevel} />
        <Metric label="Era" value={personality.era} />
        <Metric label="Mood" value={personality.mood} />
      </div>
    </Card>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[24px] bg-slate-50 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-2 text-sm font-semibold text-slate-900">{value}</p>
    </div>
  );
}
