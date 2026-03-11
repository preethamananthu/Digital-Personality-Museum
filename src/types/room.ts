import type { SpotifyArtist, SpotifyTrack } from "./spotify";

export interface PersonalitySummary {
  archetype: string;
  mainVibe: string;
  energyLevel: string;
  era: string;
  mood: string;
  description: string;
}

export interface RoomObject {
  id: string;
  type: "vinyl" | "poster" | "shelf" | "neon";
  title: string;
  subtitle: string;
  image?: string | null;
  color: string;
  details: string;
  previewUrl?: string | null;
  href?: string;
}

export interface GeneratedRoom {
  theme: string;
  dominantGenre: string;
  personality: PersonalitySummary;
  objects: RoomObject[];
  topArtists: SpotifyArtist[];
  topTracks: SpotifyTrack[];
  genres: string[];
}

export interface RoomRecord {
  id: string;
  user_id: string;
  username: string;
  display_name: string;
  room_data: GeneratedRoom;
  created_at: string;
  updated_at: string;
}
