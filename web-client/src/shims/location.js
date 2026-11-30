import { tasks } from './task-manager.js';
export const Accuracy = { Lowest: 1, Low: 2, Balanced: 3, High: 4, Highest: 5 };
const granted = async () => ({ status: 'granted' });
export const requestForegroundPermissionsAsync = granted;
export const requestBackgroundPermissionsAsync = granted;
const toPos = (p) => ({ coords: p.coords, timestamp: p.timestamp });
export const getCurrentPositionAsync = (opts = {}) => new Promise((resolve, reject) => {
  if (!navigator.geolocation) return reject(new Error('Location is not supported in this browser'));
  navigator.geolocation.getCurrentPosition(
    (p) => resolve(toPos(p)),
    (e) => reject(new Error(e.code === 1 ? 'Location permission is required for distance-based matching' : e.message)),
    { enableHighAccuracy: (opts.accuracy || 3) >= 4, timeout: 15000 },
  );
});
export async function geocodeAsync(query) {
  const res = await fetch('https://nominatim.openstreetmap.org/search?format=json&limit=1&q=' + encodeURIComponent(query));
  const rows = await res.json();
  return (rows || []).map((r) => ({ latitude: Number(r.lat), longitude: Number(r.lon) }));
}
const watches = new Map();
export async function startLocationUpdatesAsync(taskName) {
  if (watches.has(taskName)) return;
  const id = navigator.geolocation.watchPosition(
    (p) => tasks.get(taskName)?.({ data: { locations: [toPos(p)] }, error: null }),
    () => {}, { enableHighAccuracy: true, maximumAge: 10000 },
  );
  watches.set(taskName, id);
}
export async function stopLocationUpdatesAsync(taskName) {
  if (watches.has(taskName)) { navigator.geolocation.clearWatch(watches.get(taskName)); watches.delete(taskName); }
}
export const hasStartedLocationUpdatesAsync = async (taskName) => watches.has(taskName);