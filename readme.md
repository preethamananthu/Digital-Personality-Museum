# Digital Personality Museum

A working MVP built from the original spec, using only free-tier services:

- Frontend: Vite, React, TypeScript, Tailwind CSS
- UI primitives: lightweight shadcn-style components built locally
- Auth + database: Supabase
- External API: Spotify Web API with Authorization Code + PKCE
- Visualization: pseudo-3D CSS room

## What the app does

Users can:

1. Sign in with Google via Supabase Auth
2. Connect Spotify without a custom paid backend
3. Generate a personality room from top artists and tracks
4. Click room objects to inspect details and play previews when Spotify provides one
5. Share the room publicly at `/room/:username`

## Why Supabase instead of Firebase

The original spec suggested Firebase, but this implementation uses Supabase because it covers the full MVP on a free tier more cleanly:

- Google auth on the free plan
- Postgres database with public room reads
- Row-level security for private user writes
- No Firebase Functions required

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment file and fill in your keys:

```bash
cp .env.example .env
```

3. Create a Supabase project and run the SQL in `supabase/schema.sql`.

4. In Supabase Auth, enable the Google provider.

5. In Spotify Developer Dashboard, create an app and add this redirect URI:

```text
http://127.0.0.1:5174/spotify/callback
```

For production, replace that with your deployed app URL.

6. Start the app:

```bash
npm run dev
```

## Deploying on Vercel

This app can be deployed on Vercel's free tier as a static Vite app.

1. Push this repo to GitHub.
2. Import the repo into Vercel.
3. Set the framework to `Vite`.
4. Add these environment variables in Vercel:

```text
VITE_APP_URL=https://your-domain.vercel.app
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-supabase-anon-key
VITE_SPOTIFY_CLIENT_ID=your-spotify-client-id
```

5. Deploy.

This repo includes `vercel.json` so client-side routes like `/dashboard` and `/room/:username` rewrite to `index.html`.

### After deployment

Update Supabase:

- `Authentication` -> `URL Configuration`
- `Site URL` = `https://your-domain.vercel.app`
- Add redirect URLs:
  - `https://your-domain.vercel.app/dashboard`

Update Google provider setup:

- In Google Cloud OAuth credentials, add:
  - JavaScript origin: `https://your-domain.vercel.app`
- In Supabase Google provider settings, keep using the Supabase callback URL.

Update Spotify app settings:

- Add redirect URI:
  - `https://your-domain.vercel.app/spotify/callback`

## Required environment variables

See `.env.example`.

- `VITE_APP_URL`
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`
- `VITE_SPOTIFY_CLIENT_ID`

For local development, use:

```text
VITE_APP_URL=http://127.0.0.1:5174
```

## Supabase tables

### `profiles`

- `id`
- `username`
- `spotify_connected`
- `created_at`

### `rooms`

- `user_id`
- `username`
- `display_name`
- `spotify_profile_id`
- `room_data`
- `genres`
- `top_artists`
- `top_tracks`
- `personality`
- `created_at`
- `updated_at`

## Routing

- `/` landing page
- `/dashboard` authenticated room generation page
- `/spotify/callback` Spotify OAuth return route
- `/room/:username` public share page

## Notes

- Spotify previews are only available when Spotify returns a `preview_url`.
- Spotify local development should use `127.0.0.1`, not `localhost`, because Spotify rejects `localhost` redirect URIs.
- This app stores Spotify access tokens in `localStorage` for MVP simplicity. If you want production-hardening, move Spotify token handling into a Supabase Edge Function.
- The personality engine is rule-based, so the MVP has no paid AI dependency.
Avatars  
Full 3D navigation  

These will be future features.

---

# Future Features

Phase 2

Add more personality objects.

Movie shelf → Letterboxd  
Book shelf → Goodreads  
Gaming corner → Steam  

---

Phase 3

Upgrade to full 3D walkable room.

Stack:

React Three Fiber  
Three.js  

---

# Deployment

Hosting

Firebase Hosting

Domain example:

museum.app

---

# Codex / AI Coding Prompt

Use the following prompt with a coding agent.

Prompt:

Build a full-stack web application called Digital Personality Museum.

Tech stack requirements:

- Vite
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Firebase Authentication
- Firebase Firestore
- Spotify Web API

Application features:

Users log in with Google using Firebase Authentication.

Users connect their Spotify account using Spotify OAuth.

Fetch the user's top artists, tracks, and genres from the Spotify API.

Generate a visual personality room that contains:

- a vinyl player representing the top track
- artist posters representing top artists
- an album shelf representing top albums
- a neon sign showing the dominant genre

Use CSS perspective or simple 3D styling to make the room look like an environment.

Users should be able to click objects to reveal information.

Generate a personality summary based on genres.

Example summary:

Main vibe  
Energy level  
Era  
Mood  

Store user and Spotify data in Firebase Firestore.

Create a public shareable page for each user:

/room/:username

Use shadcn/ui components for UI.

Use Tailwind for styling.

Ensure the project structure is modular and clean.

Include:

- Spotify API service
- Firebase config
- React hooks for fetching data
- reusable UI components

Generate all required code to run the application locally using Vite.

Provide instructions for environment variables and deployment to Firebase Hosting.

---

End of specification.
