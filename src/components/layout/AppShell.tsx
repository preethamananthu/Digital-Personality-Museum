import { Link, NavLink } from "react-router-dom";
import { Music4, Sparkles } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(251,146,60,0.18),_transparent_30%),linear-gradient(180deg,_#fff8ef_0%,_#fffdf9_45%,_#f6efe3_100%)] text-foreground">
      <header className="sticky top-0 z-20 border-b border-white/60 bg-white/70 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 font-display text-lg font-extrabold tracking-tight">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <Music4 className="h-5 w-5" />
            </span>
            Digital Personality Museum
          </Link>

          <nav className="flex items-center gap-3">
            <NavLink
              to="/"
              className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
            >
              Home
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to="/dashboard"
                  className="text-sm font-medium text-muted-foreground transition hover:text-foreground"
                >
                  Dashboard
                </NavLink>
                <Button variant="outline" size="sm" onClick={() => void signOut()}>
                  Sign out
                </Button>
              </>
            ) : (
              <div className="hidden items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800 md:flex">
                <Sparkles className="h-3.5 w-3.5" />
                Free stack: Supabase + Spotify API
              </div>
            )}
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
