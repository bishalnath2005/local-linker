import { ChargingStation } from "@/lib/stations";
import { Zap, MapPin, Star, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StationCard({ s, distance, onNavigate }: { s: ChargingStation; distance?: number; onNavigate?: () => void }) {
  const occ = s.total - s.available;
  const wait = s.available === 0 ? Math.round(8 + occ * 4) : 0;
  return (
    <div className="rounded-2xl bg-card p-5 border border-border hover:border-primary/40 hover:shadow-[var(--shadow-glow)] transition-all group">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <div className={`w-10 h-10 rounded-xl grid place-items-center ${s.fast ? "bg-gradient-electric glow-primary" : "bg-secondary"}`}>
              <Zap className={`w-5 h-5 ${s.fast ? "text-white" : "text-foreground"}`} />
            </div>
            <div className="min-w-0">
              <div className="font-semibold truncate">{s.name}</div>
              <div className="text-xs text-muted-foreground">{s.operator} · {s.fast ? "DC Fast" : "AC"}</div>
            </div>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="font-mono text-lg text-primary">{s.power_kw} kW</div>
          <div className="text-xs text-muted-foreground flex items-center gap-1 justify-end"><Star className="w-3 h-3 fill-warning text-warning" />{s.rating}</div>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
        <div>
          <div className="text-xs text-muted-foreground">Available</div>
          <div className={`font-mono ${s.available > 0 ? "text-accent" : "text-destructive"}`}>{s.available}/{s.total}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />Distance</div>
          <div className="font-mono">{distance != null ? `${distance.toFixed(1)} km` : "—"}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground flex items-center gap-1"><Clock className="w-3 h-3" />Wait</div>
          <div className="font-mono">{wait > 0 ? `~${wait} min` : "Now"}</div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {s.amenities.map((a) => (
          <span key={a} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground">{a}</span>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-sm"><span className="text-muted-foreground">₹</span><span className="font-semibold">{s.price_per_kwh}</span><span className="text-xs text-muted-foreground">/kWh</span></div>
        <Button size="sm" onClick={onNavigate} className="bg-gradient-electric text-white hover:opacity-90">
          Navigate
        </Button>
      </div>
    </div>
  );
}
