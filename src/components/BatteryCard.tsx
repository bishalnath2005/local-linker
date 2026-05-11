import { Battery, BatteryCharging, Thermometer } from "lucide-react";
import { useVehicle } from "@/contexts/VehicleContext";

export default function BatteryCard() {
  const { battery, rangeKm, vehicle, batteryTempC } = useVehicle();
  const low = battery < 20;
  const med = battery < 50;

  return (
    <div className="relative overflow-hidden rounded-2xl glass-dark text-white p-6">
      <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-primary/30 blur-3xl" />
      <div className="absolute -bottom-20 -left-10 w-56 h-56 rounded-full bg-accent/20 blur-3xl" />

      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-widest text-white/60">Battery state</div>
            <div className="font-display text-5xl font-bold mt-1 tabular-nums">
              {battery}<span className="text-2xl text-white/60">%</span>
            </div>
          </div>
          <div className={`w-14 h-14 rounded-2xl grid place-items-center ${low ? "bg-destructive/20" : "bg-accent/20"}`}>
            {low ? <Battery className="w-7 h-7 text-destructive" /> : <BatteryCharging className="w-7 h-7 text-accent" />}
          </div>
        </div>

        <div className="mt-5 h-3 rounded-full bg-white/10 overflow-hidden relative">
          <div
            className={`h-full rounded-full transition-all ${low ? "bg-destructive" : med ? "bg-warning" : "bg-gradient-charge"}`}
            style={{ width: `${battery}%` }}
          />
          <div className="absolute inset-0 shimmer rounded-full" />
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3 text-sm">
          <div>
            <div className="text-white/60 text-xs">Range</div>
            <div className="font-mono text-lg">{rangeKm} km</div>
          </div>
          <div>
            <div className="text-white/60 text-xs">Battery</div>
            <div className="font-mono text-lg">{vehicle.battery_kwh} kWh</div>
          </div>
          <div>
            <div className="text-white/60 text-xs flex items-center gap-1"><Thermometer className="w-3 h-3" />Temp</div>
            <div className="font-mono text-lg">{batteryTempC.toFixed(1)}°C</div>
          </div>
        </div>

        {low && (
          <div className="mt-4 px-3 py-2 rounded-lg bg-destructive/20 border border-destructive/40 text-destructive-foreground text-xs">
            ⚠ Low battery — charging recommended within {Math.max(5, rangeKm - 10)} km.
          </div>
        )}
      </div>
    </div>
  );
}
