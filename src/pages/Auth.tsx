import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Zap, Battery, Navigation, Sparkles } from "lucide-react";

export default function Auth() {
  const { user, signIn, signUp, loading } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  if (!loading && user) return <Navigate to="/" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signin") await signIn(email, password);
      else await signUp(email, password, name);
      nav("/");
    } catch {} finally { setBusy(false); }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-background">
      {/* Brand panel */}
      <div className="relative hidden lg:flex flex-col justify-between p-12 text-white bg-gradient-dark overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-20 -left-20 w-96 h-96 rounded-full bg-primary/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-10 w-[28rem] h-[28rem] rounded-full bg-accent/20 blur-3xl" />

        <div className="relative flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-electric grid place-items-center glow-primary">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="font-display text-xl font-bold">EV SmartRoute</div>
            <div className="text-xs uppercase tracking-widest text-white/60">Charge smarter. Drive further.</div>
          </div>
        </div>

        <div className="relative max-w-md space-y-6">
          <h1 className="font-display text-5xl font-bold leading-tight">
            Smarter routes.<br />
            <span className="text-gradient">Greener miles.</span>
          </h1>
          <p className="text-white/70">
            Real-time battery intelligence, TSP-optimized multi-stop routing, and a live network of charging stations — built for the EV era.
          </p>
          <div className="grid grid-cols-3 gap-3 pt-6">
            {[
              { icon: Battery, label: "Live battery" },
              { icon: Navigation, label: "TSP routing" },
              { icon: Sparkles, label: "Smart charging" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="glass rounded-xl p-3 text-center">
                <Icon className="w-5 h-5 mx-auto text-primary-glow" />
                <div className="text-xs mt-2 text-white/80">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative text-xs text-white/50">© {new Date().getFullYear()} EV SmartRoute</div>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm animate-slide-up">
          <h2 className="font-display text-3xl font-bold">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h2>
          <p className="text-muted-foreground text-sm mt-1">
            {mode === "signin" ? "Sign in to continue your EV journey." : "Start optimizing your EV routes today."}
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Alex Driver" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@drive.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </div>
            <Button type="submit" disabled={busy} className="w-full bg-gradient-electric text-white hover:opacity-90 h-11">
              {busy ? "Please wait…" : mode === "signin" ? "Sign In" : "Create Account"}
            </Button>
          </form>

          <button
            onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
            className="mt-6 text-sm text-muted-foreground hover:text-primary"
          >
            {mode === "signin" ? "New here? Create an account →" : "Already have an account? Sign in →"}
          </button>
        </div>
      </div>
    </div>
  );
}
