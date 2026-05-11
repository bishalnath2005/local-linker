import { haversineKm } from "./stations";

export interface Waypoint { id: string; name: string; lat: number; lng: number; }

/** Nearest-neighbor TSP heuristic + 2-opt improvement. Origin is fixed at index 0. */
export function optimizeRoute(points: Waypoint[]): { order: Waypoint[]; distanceKm: number } {
  if (points.length <= 2) return { order: points, distanceKm: totalDistance(points) };
  const visited = new Set<number>([0]);
  const order = [points[0]];
  let cur = 0;
  while (visited.size < points.length) {
    let best = -1, bestD = Infinity;
    for (let i = 0; i < points.length; i++) {
      if (visited.has(i)) continue;
      const d = haversineKm(points[cur], points[i]);
      if (d < bestD) { bestD = d; best = i; }
    }
    visited.add(best); order.push(points[best]); cur = best;
  }
  // 2-opt
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 1; i < order.length - 2; i++) {
      for (let j = i + 1; j < order.length - 1; j++) {
        const a = order[i - 1], b = order[i], c = order[j], d = order[j + 1];
        const before = haversineKm(a, b) + haversineKm(c, d);
        const after  = haversineKm(a, c) + haversineKm(b, d);
        if (after + 1e-9 < before) {
          const seg = order.slice(i, j + 1).reverse();
          order.splice(i, seg.length, ...seg);
          improved = true;
        }
      }
    }
  }
  return { order, distanceKm: totalDistance(order) };
}

export function totalDistance(pts: Waypoint[]) {
  let d = 0;
  for (let i = 1; i < pts.length; i++) d += haversineKm(pts[i - 1], pts[i]);
  return d;
}
