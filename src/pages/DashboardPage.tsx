import { useState } from "react";
import { Link } from "react-router-dom";
import { LoaderCircle, Music2, Share2 } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { beginSpotifyLogin, fetchSpotifyProfile, fetchTopArtists, fetchTopTracks } from "@/services/spotify";
import { generateRoomFromSpotifyData } from "@/services/personality";
import { getMyProfile, saveGeneratedRoom, setSpotifyConnected } from "@/services/rooms";
import { useAuth } from "@/hooks/useAuth";
import { useMyProfile, useMyRoom } from "@/hooks/useRoomData";
import { SetupChecklist } from "@/components/dashboard/SetupChecklist";
import { PersonalityPanel } from "@/components/room/PersonalityPanel";
import { RoomScene } from "@/components/room/RoomScene";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const accessTokenKey = "spotify_access_token";

export function DashboardPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [loadingAction, setLoadingAction] = useState<"spotify" | "generate" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const profileQuery = useMyProfile(user?.id);
  const roomQuery = useMyRoom(user?.id);
  const hasSpotifyToken = typeof window !== "undefined" && Boolean(localStorage.getItem(accessTokenKey));
  const spotifyConnected = Boolean(profileQuery.data?.spotify_connected || hasSpotifyToken);

  const handleSpotifyConnect = async () => {
    setError(null);
    setLoadingAction("spotify");

    try {
      await beginSpotifyLogin();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to start Spotify auth.");
      setLoadingAction(null);
    }
  };

  const handleGenerateRoom = async () => {
    if (!user) {
      return;
    }

    const accessToken = localStorage.getItem(accessTokenKey);

    if (!accessToken) {
      setError("Connect Spotify before generating a room.");
      return;
    }

    setError(null);
    setLoadingAction("generate");

    try {
      const [spotifyProfile, artists, tracks, profile] = await Promise.all([
        fetchSpotifyProfile(accessToken),
        fetchTopArtists(accessToken),
        fetchTopTracks(accessToken),
        getMyProfile(user.id),
      ]);

      const room = generateRoomFromSpotifyData(artists, tracks);

      await saveGeneratedRoom({
        userId: user.id,
        username: profile?.username ?? user.id.slice(0, 8),
        displayName: user.user_metadata.full_name ?? spotifyProfile.displayName ?? "Anonymous Listener",
        room,
        spotifyProfileId: spotifyProfile.id,
      });

      await setSpotifyConnected(user.id, true);
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["profile", user.id] }),
        queryClient.invalidateQueries({ queryKey: ["room", "me", user.id] }),
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to generate room.");
    } finally {
      setLoadingAction(null);
    }
  };

  const shareUrl = roomQuery.data ? `${window.location.origin}/room/${roomQuery.data.username}` : null;

  return (
    <div className="container py-10">
      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex flex-wrap items-center gap-3">
              <Badge className="bg-emerald-600">{user?.email}</Badge>
              {spotifyConnected ? (
                <Badge className="bg-sky-600">Spotify connected</Badge>
              ) : (
                <Badge className="bg-slate-700">Spotify not connected</Badge>
              )}
            </div>
            <h1 className="mt-4 font-display text-4xl font-extrabold">Dashboard</h1>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              Generate and update the shareable room attached to your username.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button onClick={() => void handleSpotifyConnect()} disabled={loadingAction !== null}>
                {loadingAction === "spotify" ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Music2 className="h-4 w-4" />}
                Connect Spotify
              </Button>
              <Button variant="secondary" onClick={() => void handleGenerateRoom()} disabled={loadingAction !== null}>
                {loadingAction === "generate" ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                ) : (
                  <Music2 className="h-4 w-4" />
                )}
                Generate room
              </Button>
            </div>
            {shareUrl ? (
              <div className="mt-6 rounded-[24px] bg-slate-50 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Public link</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <Link className="text-sm font-semibold text-slate-900 underline decoration-amber-400 underline-offset-4" to={`/room/${roomQuery.data?.username}`}>
                    {shareUrl}
                  </Link>
                  <Button size="sm" variant="outline" onClick={() => void navigator.clipboard.writeText(shareUrl)}>
                    <Share2 className="h-4 w-4" />
                    Copy
                  </Button>
                </div>
              </div>
            ) : null}
            {error ? <p className="mt-4 text-sm font-medium text-red-600">{error}</p> : null}
          </Card>

          <SetupChecklist
            signedIn={Boolean(user)}
            spotifyConnected={spotifyConnected}
            roomReady={Boolean(roomQuery.data)}
          />
        </div>

        <div className="space-y-6">
          {roomQuery.data ? (
            <>
              <PersonalityPanel room={roomQuery.data.room_data} />
              <RoomScene room={roomQuery.data.room_data} />
            </>
          ) : (
            <Card className="p-8">
              <h2 className="font-display text-3xl font-bold">No room yet</h2>
              <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                Connect Spotify, then generate your room. The app will pull your top artists and tracks, classify your
                taste, and store a public room in Supabase.
              </p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
