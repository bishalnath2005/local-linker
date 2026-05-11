import { createContext, useContext, useEffect, useState } from "react";
import { EV, EV_CATALOG, getEV } from "@/lib/evData";
import { useAuth } from "./AuthContext";
import { supabase } from "@/integrations/supabase/client";

interface Ctx {
  vehicle: EV;
  selectVehicle: (id: string) => void;
  battery: number; // 0..100
  setBattery: (n: number) => void;
  rangeKm: number;
  batteryTempC: number;
}

const VehicleContext = createContext<Ctx | null>(null);

export const VehicleProvider = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const [vehicleId, setVehicleId] = useState<string>(() =>
    localStorage.getItem("ev_vehicle_id") || EV_CATALOG[0].id
  );
  const [battery, setBattery] = useState<number>(() => Number(localStorage.getItem("ev_battery") ?? 78));
  const [batteryTempC, setBatteryTempC] = useState(28);

  const vehicle = getEV(vehicleId);
  const rangeKm = Math.round((battery / 100) * vehicle.range_km);

  // Persist
  useEffect(() => { localStorage.setItem("ev_vehicle_id", vehicleId); }, [vehicleId]);
  useEffect(() => { localStorage.setItem("ev_battery", String(battery)); }, [battery]);

  // Load preference from profile
  useEffect(() => {
    if (!user) return;
    supabase.from("profiles").select("selected_vehicle_id").eq("id", user.id).maybeSingle()
      .then(({ data }) => { if (data?.selected_vehicle_id) setVehicleId(data.selected_vehicle_id); });
  }, [user]);

  // Simulate live battery temperature drift
  useEffect(() => {
    const t = setInterval(() => {
      setBatteryTempC((c) => Math.max(22, Math.min(42, c + (Math.random() - 0.5) * 0.6)));
    }, 3000);
    return () => clearInterval(t);
  }, []);

  const selectVehicle = (id: string) => {
    setVehicleId(id);
    if (user) supabase.from("profiles").update({ selected_vehicle_id: id }).eq("id", user.id).then();
  };

  return (
    <VehicleContext.Provider value={{ vehicle, selectVehicle, battery, setBattery, rangeKm, batteryTempC }}>
      {children}
    </VehicleContext.Provider>
  );
};

export const useVehicle = () => {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error("useVehicle must be used within VehicleProvider");
  return ctx;
};
