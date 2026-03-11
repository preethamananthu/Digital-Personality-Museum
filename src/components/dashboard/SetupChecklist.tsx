import { CheckCircle2, CircleDashed } from "lucide-react";
import { Card } from "@/components/ui/card";

export function SetupChecklist({
  signedIn,
  spotifyConnected,
  roomReady,
}: {
  signedIn: boolean;
  spotifyConnected: boolean;
  roomReady: boolean;
}) {
  const items = [
    { label: "Signed in with Google", done: signedIn },
    { label: "Spotify account connected", done: spotifyConnected },
    { label: "Public room generated", done: roomReady },
  ];

  return (
    <Card className="p-6">
      <h3 className="font-display text-2xl font-bold">MVP checklist</h3>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-3">
            {item.done ? (
              <CheckCircle2 className="h-5 w-5 text-emerald-600" />
            ) : (
              <CircleDashed className="h-5 w-5 text-slate-400" />
            )}
            <span className="text-sm font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
