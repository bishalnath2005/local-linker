import { EV_CATALOG } from "@/lib/evData";
import { useVehicle } from "@/contexts/VehicleContext";
import { Check, Battery, Zap, Gauge, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";

export default function Vehicles() {
  const { vehicle, selectVehicle } = useVehicle();
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4 md:p-8 max-w-[1500px] mx-auto space-y-6">
      <div className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">Garage</div>
          <h1 className="font-display text-3xl md:text-4xl font-bold">Choose your EV</h1>
          <p className="text-muted-foreground mt-1">Vehicle specs power range estimation and TSP routing.</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="bg-gradient-electric text-white"><Plus className="w-4 h-4 mr-2" />Custom EV</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader><DialogTitle>Add custom vehicle</DialogTitle></DialogHeader>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-2"><Label>Name</Label><Input placeholder="My EV" /></div>
              <div className="space-y-2"><Label>Battery (kWh)</Label><Input type="number" defaultValue={60} /></div>
              <div className="space-y-2"><Label>Range (km)</Label><Input type="number" defaultValue={400} /></div>
              <div className="space-y-2"><Label>Efficiency (Wh/km)</Label><Input type="number" defaultValue={150} /></div>
              <div className="space-y-2"><Label>Charge speed (kW)</Label><Input type="number" defaultValue={50} /></div>
            </div>
            <Button className="mt-2 bg-gradient-electric text-white" onClick={() => { toast.success("Vehicle saved (demo)"); setOpen(false); }}>Save vehicle</Button>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {EV_CATALOG.map((ev) => {
          const selected = ev.id === vehicle.id;
          return (
            <div
              key={ev.id}
              className={`group rounded-2xl overflow-hidden border bg-card transition-all ${
                selected ? "border-primary shadow-[var(--shadow-glow)]" : "border-border hover:border-primary/40"
              }`}
            >
              <div className="relative h-44 bg-gradient-dark overflow-hidden">
                <img src={ev.image} alt={ev.name} loading="lazy" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 text-white">
                  <div className="text-xs uppercase tracking-widest opacity-70">{ev.brand}</div>
                  <div className="font-display text-xl font-bold">{ev.name}</div>
                </div>
                {selected && (
                  <div className="absolute top-3 right-3 px-2 py-1 rounded-full bg-accent text-accent-foreground text-xs font-medium flex items-center gap-1">
                    <Check className="w-3 h-3" /> Selected
                  </div>
                )}
              </div>
              <div className="p-5 space-y-4">
                <div className="text-sm text-muted-foreground">{ev.tagline}</div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <Spec icon={Battery} value={`${ev.battery_kwh}`} unit="kWh" />
                  <Spec icon={Gauge} value={`${ev.range_km}`} unit="km" />
                  <Spec icon={Zap} value={`${ev.charging_speed_kw}`} unit="kW" />
                </div>
                <Button
                  className={`w-full ${selected ? "bg-secondary text-secondary-foreground" : "bg-gradient-electric text-white"}`}
                  onClick={() => selectVehicle(ev.id)}
                  disabled={selected}
                >
                  {selected ? "Currently selected" : "Select this EV"}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function Spec({ icon: Icon, value, unit }: { icon: any; value: string; unit: string }) {
  return (
    <div className="rounded-xl bg-secondary p-3">
      <Icon className="w-4 h-4 mx-auto text-primary" />
      <div className="font-mono font-bold mt-1">{value}</div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{unit}</div>
    </div>
  );
}
