import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { getMapsKey, setMapsKey } from "@/lib/mapsKey";
import { useAuth } from "@/contexts/AuthContext";
import { useVehicle } from "@/contexts/VehicleContext";
import { toast } from "sonner";
import { ExternalLink } from "lucide-react";

export default function Settings() {
  const { user } = useAuth();
  const { vehicle } = useVehicle();
  const [key, setKey] = useState(getMapsKey());

  const save = () => {
    setMapsKey(key);
    toast.success("Maps key saved");
    setTimeout(() => location.reload(), 400);
  };

  return (
    <div className="p-4 md:p-8 max-w-3xl mx-auto space-y-6">
      <div>
        <div className="text-xs uppercase tracking-widest text-muted-foreground">Preferences</div>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Settings</h1>
      </div>

      <section className="rounded-2xl bg-card border border-border p-6 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold">Google Maps API key</h2>
          <p className="text-sm text-muted-foreground">
            Required to render the live map. Stored locally on this device only.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="gmaps">API key</Label>
          <Input id="gmaps" value={key} onChange={(e) => setKey(e.target.value)} placeholder="AIza..." />
        </div>
        <div className="flex items-center justify-between gap-3">
          <a
            href="https://developers.google.com/maps/documentation/javascript/get-api-key"
            target="_blank" rel="noreferrer"
            className="text-xs text-primary hover:underline inline-flex items-center gap-1"
          >
            How to get a key <ExternalLink className="w-3 h-3" />
          </a>
          <Button className="bg-gradient-electric text-white" onClick={save}>Save & reload</Button>
        </div>
      </section>

      <section className="rounded-2xl bg-card border border-border p-6 space-y-2">
        <h2 className="font-display text-lg font-bold">Account</h2>
        <div className="text-sm"><span className="text-muted-foreground">Email:</span> {user?.email}</div>
        <div className="text-sm"><span className="text-muted-foreground">Selected EV:</span> {vehicle.brand} {vehicle.name}</div>
      </section>
    </div>
  );
}
