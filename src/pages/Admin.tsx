import { SAMPLE_STATIONS } from "@/lib/stations";
import { Users, Zap, Map, BarChart3 } from "lucide-react";

export default function Admin() {
  return (
    <div className="p-4 md:p-8 max-w-[1500px] mx-auto space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Operations</div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Admin Panel</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Tile icon={Users} label="Active users" value="2,418" />
        <Tile icon={Zap} label="Stations live" value={`${SAMPLE_STATIONS.length}`} />
        <Tile icon={Map} label="Routes today" value="612" />
        <Tile icon={BarChart3} label="kWh delivered" value="38,920" />
      </div>

      <div className="rounded-2xl bg-card border border-border overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <h3 className="font-display font-bold">Charging stations</h3>
          <span className="text-xs text-muted-foreground">{SAMPLE_STATIONS.length} stations</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-xs uppercase tracking-widest text-muted-foreground bg-secondary/60">
              <tr>
                <th className="text-left px-5 py-3">Station</th>
                <th className="text-left px-5 py-3">Operator</th>
                <th className="text-left px-5 py-3">Power</th>
                <th className="text-left px-5 py-3">Availability</th>
                <th className="text-left px-5 py-3">Price</th>
                <th className="text-left px-5 py-3">Rating</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_STATIONS.map((s) => (
                <tr key={s.id} className="border-t border-border hover:bg-secondary/40">
                  <td className="px-5 py-3 font-medium">{s.name}</td>
                  <td className="px-5 py-3 text-muted-foreground">{s.operator}</td>
                  <td className="px-5 py-3 font-mono">{s.power_kw} kW</td>
                  <td className="px-5 py-3"><span className={s.available > 0 ? "text-accent" : "text-destructive"}>{s.available}/{s.total}</span></td>
                  <td className="px-5 py-3 font-mono">₹{s.price_per_kwh}</td>
                  <td className="px-5 py-3">★ {s.rating}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Tile({ icon: Icon, label, value }: any) {
  return (
    <div className="rounded-2xl bg-card border border-border p-5">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
        <div className="w-9 h-9 rounded-lg bg-secondary grid place-items-center"><Icon className="w-4 h-4 text-primary" /></div>
      </div>
      <div className="font-display text-2xl font-bold mt-2">{value}</div>
    </div>
  );
}
