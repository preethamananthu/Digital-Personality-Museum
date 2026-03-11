import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { exchangeSpotifyCode } from "@/services/spotify";
import { useAuth } from "@/hooks/useAuth";
import { setSpotifyConnected } from "@/services/rooms";
import { Card } from "@/components/ui/card";

const accessTokenKey = "spotify_access_token";

export function SpotifyCallbackPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [message, setMessage] = useState("Finalizing Spotify connection...");
  const hasAttemptedExchange = useRef(false);

  useEffect(() => {
    if (hasAttemptedExchange.current) {
      return;
    }

    const code = searchParams.get("code");
    const error = searchParams.get("error");

    if (error) {
      setMessage(`Spotify returned an error: ${error}`);
      return;
    }

    if (!code) {
      setMessage("Missing Spotify authorization code.");
      return;
    }

    hasAttemptedExchange.current = true;

    exchangeSpotifyCode(code)
      .then(async (token) => {
        localStorage.setItem(accessTokenKey, token.access_token);
        const authUser = user ?? (await supabase.auth.getUser()).data.user;

        if (authUser) {
          await setSpotifyConnected(authUser.id, true);
        }

        navigate("/dashboard", { replace: true });
      })
      .catch((err) => {
        setMessage(err instanceof Error ? err.message : "Could not connect Spotify.");
      });
  }, [navigate, searchParams, user]);

  return (
    <div className="container flex min-h-[60vh] items-center justify-center py-16">
      <Card className="max-w-xl p-8 text-center">
        <h1 className="font-display text-3xl font-bold">Spotify connection</h1>
        <p className="mt-4 text-sm leading-6 text-muted-foreground">{message}</p>
        <Link className="mt-6 inline-block text-sm font-semibold text-slate-900 underline" to="/dashboard">
          Return to dashboard
        </Link>
      </Card>
    </div>
  );
}
