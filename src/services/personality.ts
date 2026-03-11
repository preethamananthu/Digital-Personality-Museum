import type { GeneratedRoom, PersonalitySummary, RoomObject } from "@/types/room";
import type { SpotifyArtist, SpotifyTrack } from "@/types/spotify";

function getDominantGenre(genres: string[]) {
  return genres[0] ?? "eclectic";
}

function classifyPersonality(genres: string[], tracks: SpotifyTrack[]): PersonalitySummary {
  const joinedGenres = genres.join(" ").toLowerCase();
  const trackNames = tracks.map((track) => track.name).join(" ").toLowerCase();

  if (joinedGenres.includes("indie") || joinedGenres.includes("alternative")) {
    return {
      archetype: "Indie Explorer",
      mainVibe: "Indie Experimental",
      energyLevel: "Chill",
      era: "Mostly 2010-2020",
      mood: "Melancholic",
      description: "You treat music like a trail map, always looking for texture, intimacy, and a little mystery.",
    };
  }

  if (joinedGenres.includes("hip hop") || joinedGenres.includes("trap")) {
    return {
      archetype: "Urban Beat Architect",
      mainVibe: "Rhythmic and bold",
      energyLevel: "High",
      era: "Mostly 2015-now",
      mood: "Confident",
      description: "You gravitate toward sharp production, memorable hooks, and records that feel built for momentum.",
    };
  }

  if (joinedGenres.includes("electronic") || joinedGenres.includes("house") || joinedGenres.includes("edm")) {
    return {
      archetype: "Digital Dreamer",
      mainVibe: "Future-facing",
      energyLevel: "Medium-high",
      era: "Mostly 2012-now",
      mood: "Transportive",
      description: "Your listening taste leans immersive, polished, and tuned to atmosphere as much as melody.",
    };
  }

  if (trackNames.includes("love") || trackNames.includes("heart")) {
    return {
      archetype: "Romantic Archivist",
      mainVibe: "Sentimental pop",
      energyLevel: "Medium",
      era: "Cross-era favorites",
      mood: "Warm",
      description: "You collect songs by emotional residue. You return to melody when you want memory to feel physical.",
    };
  }

  return {
    archetype: "Genre Cartographer",
    mainVibe: "Eclectic curation",
    energyLevel: "Balanced",
    era: "Wide-ranging",
    mood: "Curious",
    description: "Your taste resists one box. The room reflects someone who values contrast, range, and discovery.",
  };
}

function buildObjects(
  personality: PersonalitySummary,
  dominantGenre: string,
  artists: SpotifyArtist[],
  tracks: SpotifyTrack[],
): RoomObject[] {
  const vinylTrack = tracks[0];
  const posters = artists.slice(0, 3).map((artist, index) => ({
    id: `poster-${artist.id}`,
    type: "poster" as const,
    title: artist.name,
    subtitle: `Top artist #${index + 1}`,
    image: artist.image,
    color: ["#f97316", "#fb7185", "#22c55e"][index % 3],
    details: artist.genres.length
      ? `Genres: ${artist.genres.slice(0, 3).join(", ")}`
      : "A defining artist in this room's atmosphere.",
    href: artist.externalUrl,
  }));

  return [
    {
      id: `vinyl-${vinylTrack?.id ?? "featured"}`,
      type: "vinyl",
      title: vinylTrack?.name ?? "Featured Track",
      subtitle: vinylTrack ? vinylTrack.artists.join(", ") : "Top track",
      image: vinylTrack?.albumImage,
      color: "#38bdf8",
      details: vinylTrack
        ? `Most replayed energy in the room. Album: ${vinylTrack.albumName}.`
        : "The centerpiece track of this room.",
      previewUrl: vinylTrack?.previewUrl,
      href: vinylTrack?.externalUrl,
    },
    ...posters,
    {
      id: "shelf-favorites",
      type: "shelf",
      title: "Album Shelf",
      subtitle: `${tracks.slice(0, 5).length} essential picks`,
      color: "#facc15",
      details: tracks
        .slice(0, 5)
        .map((track) => `${track.name} by ${track.artists.join(", ")}`)
        .join(" • "),
    },
    {
      id: "neon-genre",
      type: "neon",
      title: dominantGenre,
      subtitle: personality.archetype,
      color: "#c084fc",
      details: `Main vibe: ${personality.mainVibe}. Mood: ${personality.mood}.`,
    },
  ];
}

export function generateRoomFromSpotifyData(artists: SpotifyArtist[], tracks: SpotifyTrack[]): GeneratedRoom {
  const genreFrequency = new Map<string, number>();

  artists.forEach((artist) => {
    artist.genres.forEach((genre) => {
      genreFrequency.set(genre, (genreFrequency.get(genre) ?? 0) + 1);
    });
  });

  const genres = [...genreFrequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([genre]) => genre);

  const dominantGenre = getDominantGenre(genres);
  const personality = classifyPersonality(genres, tracks);

  return {
    theme: `${personality.archetype} Studio`,
    dominantGenre,
    personality,
    objects: buildObjects(personality, dominantGenre, artists, tracks),
    topArtists: artists,
    topTracks: tracks,
    genres,
  };
}
