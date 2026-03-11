export interface SpotifyArtist {
  id: string;
  name: string;
  image: string | null;
  genres: string[];
  externalUrl: string;
  popularity: number;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  previewUrl: string | null;
  albumName: string;
  albumImage: string | null;
  artists: string[];
  externalUrl: string;
}

export interface SpotifyProfile {
  id: string;
  email: string;
  displayName: string;
}
