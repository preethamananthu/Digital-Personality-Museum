import { slugify } from "@/lib/utils";
import { supabase } from "@/integrations/supabase/client";
import type { GeneratedRoom, RoomRecord } from "@/types/room";

export async function ensureUserProfile(userId: string, email: string | undefined) {
  const username = slugify(email?.split("@")[0] ?? `listener-${userId.slice(0, 6)}`);

  const { error } = await supabase.from("profiles").upsert(
    {
      id: userId,
      username,
    },
    {
      onConflict: "id",
      ignoreDuplicates: false,
    },
  );

  if (error) {
    throw error;
  }
}

export async function setSpotifyConnected(userId: string, connected: boolean) {
  const { error } = await supabase
    .from("profiles")
    .update({ spotify_connected: connected })
    .eq("id", userId);

  if (error) {
    throw error;
  }
}

export async function saveGeneratedRoom(input: {
  userId: string;
  username: string;
  displayName: string;
  room: GeneratedRoom;
  spotifyProfileId: string;
}) {
  const { error } = await supabase.from("rooms").upsert(
    {
      user_id: input.userId,
      username: input.username,
      display_name: input.displayName,
      spotify_profile_id: input.spotifyProfileId,
      room_data: input.room,
      genres: input.room.genres,
      top_artists: input.room.topArtists,
      top_tracks: input.room.topTracks,
      personality: input.room.personality,
    },
    {
      onConflict: "user_id",
      ignoreDuplicates: false,
    },
  );

  if (error) {
    throw error;
  }
}

export async function getRoomByUsername(username: string) {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("username", username)
    .maybeSingle<RoomRecord>();

  if (error) {
    throw error;
  }

  return data;
}

export async function getMyRoom(userId: string) {
  const { data, error } = await supabase
    .from("rooms")
    .select("*")
    .eq("user_id", userId)
    .maybeSingle<RoomRecord>();

  if (error) {
    throw error;
  }

  return data;
}

export async function getMyProfile(userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, spotify_connected")
    .eq("id", userId)
    .maybeSingle<{ id: string; username: string; spotify_connected: boolean }>();

  if (error) {
    throw error;
  }

  return data;
}
