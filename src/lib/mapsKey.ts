const KEY = "ev_smartroute_gmaps_key";

export function getMapsKey(): string {
  // env first, then localStorage
  const env = (import.meta as any).env?.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  if (env) return env;
  try { return localStorage.getItem(KEY) || ""; } catch { return ""; }
}

export function setMapsKey(value: string) {
  try { localStorage.setItem(KEY, value.trim()); } catch {}
}
