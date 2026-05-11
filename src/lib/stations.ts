export interface ChargingStation {
  id: string;
  name: string;
  operator: string;
  lat: number;
  lng: number;
  fast: boolean;
  power_kw: number;
  available: number;
  total: number;
  price_per_kwh: number;
  rating: number;
  amenities: string[];
}

// Bengaluru-area sample charging network (realistic coordinates)
const BASE: Omit<ChargingStation, "lat" | "lng">[] = [
  { id: "s1", name: "Tata Power EZ Charge – Indiranagar", operator: "Tata Power", fast: true,  power_kw: 60,  available: 2, total: 4, price_per_kwh: 19, rating: 4.6, amenities: ["Cafe","Restroom","Wi-Fi"] },
  { id: "s2", name: "Statiq Hub – Koramangala",          operator: "Statiq",     fast: true,  power_kw: 120, available: 1, total: 2, price_per_kwh: 21, rating: 4.4, amenities: ["Lounge","Restroom"] },
  { id: "s3", name: "Ather Grid – HSR Layout",           operator: "Ather",      fast: false, power_kw: 22,  available: 3, total: 4, price_per_kwh: 17, rating: 4.7, amenities: ["Cafe"] },
  { id: "s4", name: "ChargeZone – MG Road",              operator: "ChargeZone", fast: true,  power_kw: 150, available: 0, total: 3, price_per_kwh: 22, rating: 4.5, amenities: ["Mall","Food Court"] },
  { id: "s5", name: "Zeon Charging – Whitefield",        operator: "Zeon",       fast: true,  power_kw: 60,  available: 2, total: 3, price_per_kwh: 18, rating: 4.3, amenities: ["Restroom","Wi-Fi"] },
  { id: "s6", name: "Relux Electric – Jayanagar",        operator: "Relux",      fast: false, power_kw: 22,  available: 4, total: 4, price_per_kwh: 16, rating: 4.2, amenities: ["Cafe"] },
  { id: "s7", name: "Tata Power – Electronic City",      operator: "Tata Power", fast: true,  power_kw: 60,  available: 1, total: 2, price_per_kwh: 19, rating: 4.5, amenities: ["Lounge","Restroom","Wi-Fi"] },
  { id: "s8", name: "Statiq – Hebbal",                   operator: "Statiq",     fast: true,  power_kw: 120, available: 2, total: 4, price_per_kwh: 21, rating: 4.4, amenities: ["Cafe","Restroom"] },
];

const COORDS: [number, number][] = [
  [12.9719, 77.6412], [12.9352, 77.6245], [12.9116, 77.6470], [12.9747, 77.6094],
  [12.9698, 77.7500], [12.9250, 77.5938], [12.8456, 77.6603], [13.0359, 77.5970],
];

export const SAMPLE_STATIONS: ChargingStation[] = BASE.map((b, i) => ({
  ...b, lat: COORDS[i][0], lng: COORDS[i][1],
}));

export const haversineKm = (a: { lat: number; lng: number }, b: { lat: number; lng: number }) => {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
};
