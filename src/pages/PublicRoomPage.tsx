import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { usePublicRoom } from "@/hooks/useRoomData";
import { PersonalityPanel } from "@/components/room/PersonalityPanel";
import { RoomScene } from "@/components/room/RoomScene";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export function PublicRoomPage() {
  const { username } = useParams();
  const { data, isLoading, error } = usePublicRoom(username);

  if (isLoading) {
    return (
      <div className="container py-16">
        <Card className="p-8 text-sm text-muted-foreground">Loading public room...</Card>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="container py-16">
        <Card className="p-8">
          <h1 className="font-display text-3xl font-bold">Room not found</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            No public room exists for <span className="font-semibold">{username}</span>.
          </p>
        </Card>
      </div>
    );
  }

  return (
    <div className="container py-10">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <Badge>{data.display_name}</Badge>
        <Badge className="bg-amber-500 text-amber-950">@{data.username}</Badge>
      </div>
      <div className="space-y-6">
        <Card className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-4xl font-extrabold">{data.room_data.theme}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                A public music personality room generated from Spotify listening habits.
              </p>
            </div>
            <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 underline">
              Create your own
              <ExternalLink className="h-4 w-4" />
            </Link>
          </div>
        </Card>

        <PersonalityPanel room={data.room_data} />
        <RoomScene room={data.room_data} />
      </div>
    </div>
  );
}
