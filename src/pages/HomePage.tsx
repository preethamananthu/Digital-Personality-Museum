import { Link } from "react-router-dom";
import { Disc3, GalleryVerticalEnd, WandSparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function HomePage() {
  const { user, signInWithGoogle } = useAuth();

  return (
    <div className="container py-10 md:py-16">
      <section className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <span className="inline-flex rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            Free MVP stack: Supabase auth + database + Spotify API
          </span>
          <div className="space-y-4">
            <h1 className="max-w-3xl font-display text-5xl font-extrabold tracking-tight text-slate-950 md:text-7xl">
              Turn Spotify taste into a room people can walk through.
            </h1>
            <p className="max-w-2xl text-base leading-7 text-slate-600 md:text-lg">
              Users sign in, connect Spotify, generate a personality room, and share it publicly at a username URL.
              The room is pseudo-3D, interactive, and designed to run on free services.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {user ? (
              <Button asChild size="lg">
                <Link to="/dashboard">Open dashboard</Link>
              </Button>
            ) : (
              <Button size="lg" onClick={() => void signInWithGoogle()}>
                Sign in with Google
              </Button>
            )}
            <Button asChild size="lg" variant="outline">
              <a href="#how-it-works">See how it works</a>
            </Button>
          </div>
        </div>

        <Card className="overflow-hidden p-6 md:p-8">
          <div className="grid gap-4">
            <div className="rounded-[28px] bg-[linear-gradient(135deg,_#101828,_#1d4ed8_55%,_#f97316)] p-6 text-white">
              <p className="text-xs uppercase tracking-[0.25em] text-white/70">Sample room</p>
              <h2 className="mt-3 font-display text-3xl font-bold">Indie Explorer Studio</h2>
              <p className="mt-2 max-w-sm text-sm text-white/80">
                Poster wall for top artists, central vinyl player, shelf of favorite tracks, and a neon dominant genre.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <Feature icon={Disc3} title="Spotify data" copy="Top artists and tracks drive the room layout." />
              <Feature icon={WandSparkles} title="Rule-based vibe" copy="Free personality logic, no paid AI required." />
              <Feature icon={GalleryVerticalEnd} title="Public share page" copy="Each room lives at /room/:username." />
            </div>
          </div>
        </Card>
      </section>

      <section id="how-it-works" className="mt-14 grid gap-4 md:grid-cols-3">
        <Step
          number="01"
          title="Authenticate"
          copy="Google sign-in is handled by Supabase Auth on its free tier."
        />
        <Step
          number="02"
          title="Connect Spotify"
          copy="Spotify OAuth PKCE runs in-browser, so no paid backend is needed."
        />
        <Step
          number="03"
          title="Generate room"
          copy="We store the room JSON in Supabase and expose it on a public route."
        />
      </section>
    </div>
  );
}

function Feature({
  icon: Icon,
  title,
  copy,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  copy: string;
}) {
  return (
    <div className="rounded-[24px] bg-slate-50 p-4">
      <Icon className="h-5 w-5 text-slate-900" />
      <h3 className="mt-4 font-semibold">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{copy}</p>
    </div>
  );
}

function Step({ number, title, copy }: { number: string; title: string; copy: string }) {
  return (
    <Card className="p-6">
      <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{number}</p>
      <h3 className="mt-4 font-display text-2xl font-bold">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">{copy}</p>
    </Card>
  );
}
