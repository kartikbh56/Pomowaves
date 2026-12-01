import {
  ArrowRight,
  ArrowUpRight,
  ChartNoAxesCombined,
  Check,
  Clock3,
  LogIn,
  Sparkles,
  Target,
  Waves,
} from "lucide-react";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const highlights = [
  { icon: Clock3, title: "A rhythm that works", description: "Shape focus and break intervals around your day." },
  { icon: Target, title: "One clear next step", description: "Keep tasks visible without letting them take over." },
  { icon: ChartNoAxesCombined, title: "Progress you can feel", description: "Build consistency with a calm view of your sessions." },
];

export default function PomowavesLanding() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginWithGoogle = useAuthStore((state) => state.loginWithGoogle);
  const testUserLogin = useAuthStore((state) => state.testUserLogin);
  const handleCallback = useAuthStore((state) => state.handleCallback);
  const isLoading = useAuthStore((state) => state.isLoading);
  const error = useAuthStore((state) => state.error);
  const [callbackProcessed, setCallbackProcessed] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const userId = params.get("userId");
    const secret = params.get("secret");
    if (location.pathname === "/auth/callback" && userId && secret && !callbackProcessed) {
      setCallbackProcessed(true);
      handleCallback(userId, secret).then(() => {
        navigate("/");
        window.location.reload();
      });
    }
  }, [location, handleCallback, navigate, callbackProcessed]);

  const handleGoogleLogin = async () => {
    await loginWithGoogle();
  };

  const handleTestLogin = async () => {
    await testUserLogin();
    navigate("/");
    window.location.reload();
  };

  if (location.pathname === "/auth/callback") {
    return (
      <main className="grid min-h-screen place-items-center px-6">
        <div className="w-full max-w-sm rounded-3xl border border-border bg-card p-8 text-center shadow-2xl">
          <div className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-primary/10 text-primary">
            <Waves aria-hidden="true" />
          </div>
          {isLoading ? (
            <p className="text-lg font-semibold">Signing you in…</p>
          ) : error ? (
            <p className="font-semibold text-destructive">{error}</p>
          ) : (
            <p className="text-lg font-semibold">Redirecting…</p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-5 py-6 sm:px-8 lg:px-12 lg:py-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-40 -top-48 size-[34rem] rounded-full bg-primary/10 blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 -left-40 size-[34rem] rounded-full bg-cyan-400/5 blur-[110px]" />

      <header className="relative mx-auto flex w-full max-w-7xl items-center justify-between">
        <a href="/auth" className="flex items-center gap-3 text-foreground" aria-label="Pomowaves home">
          <span className="grid size-10 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/15">
            <Waves className="size-5" aria-hidden="true" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">pomowaves</span>
        </a>
        <span className="hidden items-center gap-2 rounded-full border border-border bg-card/60 px-3.5 py-2 text-xs font-medium text-muted-foreground sm:flex">
          <span className="size-1.5 rounded-full bg-primary" />
          Make space for focus
        </span>
      </header>

      <div className="relative mx-auto grid min-h-[calc(100vh-7rem)] w-full max-w-7xl items-center gap-14 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <section className="max-w-2xl">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-2 text-xs font-semibold text-primary">
            <Sparkles className="size-3.5" aria-hidden="true" />
            A calmer way to get things done
          </div>
          <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-[-0.055em] text-foreground sm:text-6xl lg:text-7xl">
            Find your flow.
            <span className="mt-2 block bg-gradient-to-r from-primary to-cyan-300 bg-clip-text text-transparent">Keep it going.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A simple, distraction-free space for focused work, thoughtful breaks, and the small wins that add up.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleGoogleLogin}
              className="inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-primary px-5 font-semibold text-primary-foreground shadow-lg shadow-primary/15 transition hover:-translate-y-0.5 hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <svg aria-hidden="true" className="size-4" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Continue with Google
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleTestLogin}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-border bg-card/70 px-5 font-semibold text-foreground transition hover:border-primary/40 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <LogIn className="size-4" aria-hidden="true" />
              Try demo
            </button>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-primary" aria-hidden="true" /> Customizable focus sessions</span>
            <span className="inline-flex items-center gap-2"><Check className="size-4 text-primary" aria-hidden="true" /> Your progress, at a glance</span>
          </div>
        </section>

        <section aria-label="Pomowaves features" className="relative mx-auto w-full max-w-xl">
          <div aria-hidden="true" className="absolute -inset-5 rounded-[2.5rem] bg-gradient-to-br from-primary/15 via-transparent to-cyan-400/10 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border/80 bg-card/75 p-6 shadow-2xl shadow-black/25 backdrop-blur-xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-border/70 pb-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">A little structure</p>
                <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">Your day, in rhythm.</h2>
              </div>
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                <Clock3 className="size-5" aria-hidden="true" />
              </span>
            </div>

            <div className="my-7 rounded-2xl border border-border/70 bg-background/65 p-5 sm:p-6">
              <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                <span>FOCUS SESSION</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-1.5 rounded-full bg-primary" /> READY WHEN YOU ARE</span>
              </div>
              <div className="mt-6 flex items-center gap-5">
                <div className="grid size-16 shrink-0 place-items-center rounded-full border-[5px] border-primary/20 border-t-primary text-primary">
                  <span className="size-2 rounded-full bg-primary" />
                </div>
                <div>
                  <p className="font-display text-4xl font-semibold tabular-nums tracking-tight">25:00</p>
                  <p className="mt-1 text-sm text-muted-foreground">One thing at a time.</p>
                </div>
              </div>
              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-muted"><div className="h-full w-1/3 rounded-full bg-gradient-to-r from-primary to-cyan-300" /></div>
              <div className="mt-3 flex justify-between text-xs text-muted-foreground"><span>Focus</span><span>Break</span><span>Reset</span></div>
            </div>

            <div className="divide-y divide-border/70">
              {highlights.map(({ icon: Icon, title, description }, index) => (
                <div key={title} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-secondary text-primary"><Icon className="size-4" aria-hidden="true" /></span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold">{title}</h3>
                    <p className="mt-1 text-sm leading-5 text-muted-foreground">{description}</p>
                  </div>
                  {index === 0 && <ArrowUpRight className="mt-1 size-4 shrink-0 text-muted-foreground" aria-hidden="true" />}
                </div>
              ))}
            </div>
          </div>
          <p className="relative mt-5 text-center text-xs text-muted-foreground">A gentle nudge toward your next good session.</p>
        </section>
      </div>
    </main>
  );
}
