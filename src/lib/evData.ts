export interface EV {
  id: string;
  name: string;
  brand: string;
  battery_kwh: number;
  range_km: number;
  efficiency_wh_per_km: number;
  charging_speed_kw: number;
  topSpeed: number;
  acceleration: number; // 0-100 in s
  image: string;
  tagline: string;
}

// Curated, realistic EV catalog
export const EV_CATALOG: EV[] = [
  {
    id: "tata-nexon-ev",
    name: "Nexon EV Max",
    brand: "Tata",
    battery_kwh: 40.5,
    range_km: 453,
    efficiency_wh_per_km: 135,
    charging_speed_kw: 50,
    topSpeed: 150,
    acceleration: 8.9,
    tagline: "India's best-selling electric SUV",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "mg-zs-ev",
    name: "ZS EV",
    brand: "MG",
    battery_kwh: 50.3,
    range_km: 461,
    efficiency_wh_per_km: 142,
    charging_speed_kw: 76,
    topSpeed: 175,
    acceleration: 8.5,
    tagline: "Premium electric SUV with fast charging",
    image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "tesla-model-3",
    name: "Model 3 Long Range",
    brand: "Tesla",
    battery_kwh: 75,
    range_km: 629,
    efficiency_wh_per_km: 138,
    charging_speed_kw: 250,
    topSpeed: 233,
    acceleration: 4.4,
    tagline: "The benchmark of electric performance",
    image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800&q=80&auto=format&fit=crop",
  },
  {
    id: "hyundai-kona",
    name: "Kona Electric",
    brand: "Hyundai",
    battery_kwh: 64,
    range_km: 484,
    efficiency_wh_per_km: 147,
    charging_speed_kw: 100,
    topSpeed: 167,
    acceleration: 7.9,
    tagline: "Long-range crossover for everyday EV life",
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80&auto=format&fit=crop",
  },
];

export const getEV = (id?: string | null) =>
  EV_CATALOG.find((e) => e.id === id) ?? EV_CATALOG[0];
