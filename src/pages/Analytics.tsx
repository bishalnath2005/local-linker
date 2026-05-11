import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend } from "recharts";
import { TrendingUp, Leaf, Zap, IndianRupee } from "lucide-react";

const monthly = [
  { m: "Jan", km: 740, kwh: 110 },
  { m: "Feb", km: 820, kwh: 121 },
  { m: "Mar", km: 980, kwh: 138 },
  { m: "Apr", km: 1120, kwh: 152 },
  { m: "May", km: 940, kwh: 130 },
  { m: "Jun", km: 1340, kwh: 178 },
];
const charging = [
  { name: "Home", value: 62, color: "hsl(212 100% 50%)" },
  { name: "DC Fast", value: 28, color: "hsl(152 76% 45%)" },
  { name: "Public AC", value: 10, color: "hsl(38 95% 55%)" },
];

export default function Analytics() {
  return (
    <div className="p-4 md:p-8 max-w-[1500px] mx-auto space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Insights</div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Your EV analytics</h1>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Stat icon={TrendingUp} label="Total distance" value="5,940 km" sub="Last 6 months" />
        <Stat icon={Zap} label="Energy used" value="829 kWh" sub="≈ 139 Wh/km" />
        <Stat icon={IndianRupee} label="Money saved" value="₹47,820" sub="vs petrol" accent />
        <Stat icon={Leaf} label="CO₂ avoided" value="612 kg" sub="≈ 28 trees" accent />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl bg-card border border-border p-5">
          <div className="font-display font-bold text-lg">Monthly distance & energy</div>
          <div className="h-72 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthly}>
                <XAxis dataKey="m" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip contentStyle={{ background: "hsl(var(--card))", border: "1px solid hsl(var(--border))", borderRadius: 8 }} />
                <Bar dataKey="km" fill="hsl(var(--primary))" radius={[6,6,0,0]} />
                <Bar dataKey="kwh" fill="hsl(var(--accent))" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-5">
          <div className="font-display font-bold text-lg">Charging mix</div>
          <div className="h-72 mt-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={charging} dataKey="value" innerRadius={60} outerRadius={95} paddingAngle={3}>
                  {charging.map((c) => <Cell key={c.name} fill={c.color} />)}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, sub, accent }: any) {
  return (
    <div className="rounded-2xl bg-card p-5 border border-border">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{label}</span>
        <div className={`w-9 h-9 rounded-lg grid place-items-center ${accent ? "bg-accent/15" : "bg-secondary"}`}>
          <Icon className={`w-4 h-4 ${accent ? "text-accent" : "text-primary"}`} />
        </div>
      </div>
      <div className="font-display text-2xl font-bold mt-2">{value}</div>
      <div className="text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}
