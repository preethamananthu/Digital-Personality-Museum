import { SPOTIFY_API_BASE, SPOTIFY_AUTH_BASE, SPOTIFY_SCOPES, SPOTIFY_TOKEN_URL } from "@/lib/constants";
import { env } from "@/lib/env";
import type { SpotifyArtist, SpotifyProfile, SpotifyTrack } from "@/types/spotify";

const verifierKey = "spotify_code_verifier";

function getLoopbackOrigin(origin: string) {
  const url = new URL(origin);

  if (url.hostname === "localhost" || url.hostname === "::1" || url.hostname === "[::1]") {
    return `http://127.0.0.1${url.port ? `:${url.port}` : ""}`;
  }

  return origin;
}

function getRedirectUri() {
  const origin = typeof window === "undefined" ? env.appUrl : getLoopbackOrigin(window.location.origin);
  return `${origin}/spotify/callback`;
}

function randomString(length: number) {
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const values = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(values, (value) => charset[value % charset.length]).join("");
}

async function sha256(plain: string) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return crypto.subtle.digest("SHA-256", data);
}

async function createCodeChallenge(verifier: string) {
  const digest = await sha256(verifier);
  return btoa(String.fromCharCode(...new Uint8Array(digest)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

export async function beginSpotifyLogin() {
  if (!env.spotifyClientId) {
    throw new Error("Missing VITE_SPOTIFY_CLIENT_ID.");
  }

  const verifier = randomString(64);
  const challenge = await createCodeChallenge(verifier);
  localStorage.setItem(verifierKey, verifier);

  const params = new URLSearchParams({
    client_id: env.spotifyClientId,
    response_type: "code",
    redirect_uri: getRedirectUri(),
    code_challenge_method: "S256",
    code_challenge: challenge,
    scope: SPOTIFY_SCOPES.join(" "),
  });

  window.location.href = `${SPOTIFY_AUTH_BASE}?${params.toString()}`;
}

export async function exchangeSpotifyCode(code: string) {
  const verifier = localStorage.getItem(verifierKey);

  if (!env.spotifyClientId || !verifier) {
    throw new Error("Spotify PKCE verification is missing.");
  }

  const response = await fetch(SPOTIFY_TOKEN_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      client_id: env.spotifyClientId,
      grant_type: "authorization_code",
      code,
      redirect_uri: getRedirectUri(),
      code_verifier: verifier,
    }),
  });

  if (!response.ok) {
    let message = "Failed to exchange Spotify code.";

    try {
      const errorData = (await response.json()) as { error?: string; error_description?: string };
      if (errorData.error || errorData.error_description) {
        message = [errorData.error, errorData.error_description].filter(Boolean).join(": ");
      }
    } catch {
      // Ignore JSON parsing failures and keep the generic message.
    }

    throw new Error(message);
  }

  localStorage.removeItem(verifierKey);
  return (await response.json()) as {
    access_token: string;
    refresh_token?: string;
    expires_in: number;
  };
}

async function spotifyFetch<T>(accessToken: string, path: string): Promise<T> {
  const response = await fetch(`${SPOTIFY_API_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!response.ok) {
    throw new Error(`Spotify request failed for ${path}.`);
  }

  return response.json() as Promise<T>;
}

export async function fetchSpotifyProfile(accessToken: string): Promise<SpotifyProfile> {
  const profile = await spotifyFetch<{
    id: string;
    email: string;
    display_name: string;
  }>(accessToken, "/me");

  return {
    id: profile.id,
    email: profile.email,
    displayName: profile.display_name,
  };
}

export async function fetchTopArtists(accessToken: string): Promise<SpotifyArtist[]> {
  const data = await spotifyFetch<{
    items: Array<{
      id: string;
      name: string;
      genres: string[];
      images: Array<{ url: string }>;
      external_urls: { spotify: string };
      popularity: number;
    }>;
  }>(accessToken, "/me/top/artists?limit=10&time_range=medium_term");

  return data.items.map((artist) => ({
    id: artist.id,
    name: artist.name,
    image: artist.images[0]?.url ?? null,
    genres: artist.genres,
    externalUrl: artist.external_urls.spotify,
    popularity: artist.popularity,
  }));
}

export async function fetchTopTracks(accessToken: string): Promise<SpotifyTrack[]> {
  const data = await spotifyFetch<{
    items: Array<{
      id: string;
      name: string;
      preview_url: string | null;
      external_urls: { spotify: string };
      album: {
        name: string;
        images: Array<{ url: string }>;
      };
      artists: Array<{ name: string }>;
    }>;
  }>(accessToken, "/me/top/tracks?limit=10&time_range=medium_term");

  return data.items.map((track) => ({
    id: track.id,
    name: track.name,
    previewUrl: track.preview_url,
    albumName: track.album.name,
    albumImage: track.album.images[0]?.url ?? null,
    artists: track.artists.map((artist) => artist.name),
    externalUrl: track.external_urls.spotify,
  }));
}
