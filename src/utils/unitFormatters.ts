import { UnitSystem } from '../context/SettingsContext';

export function formatLength(
  meters: number,
  unitSystem: UnitSystem,
  style: 'short' | 'long' = 'short'
): string {
  if (unitSystem === 'imperial') {
    const feet = meters * 3.28084;
    const rounded = feet >= 10 ? feet.toFixed(1) : feet.toFixed(1);
    return style === 'long' ? `${rounded} feet` : `${rounded} ft`;
  }
  const rounded = Number.isInteger(meters) ? meters.toString() : meters.toFixed(1);
  return style === 'long' ? `${rounded} meters` : `${rounded} m`;
}

export function formatMass(
  massKg: number,
  unitSystem: UnitSystem,
  style: 'short' | 'long' = 'short'
): string {
  if (unitSystem === 'imperial') {
    const lbs = massKg * 2.20462;
    if (lbs >= 2000) {
      const shortTons = lbs / 2000;
      const val = shortTons.toFixed(1);
      return style === 'long' ? `${val} short tons` : `${val} ST`;
    }
    const roundedLbs = Math.round(lbs).toLocaleString();
    return `${roundedLbs} lbs`;
  }
  if (massKg >= 1000) {
    const tonnes = (massKg / 1000).toFixed(1);
    return style === 'long' ? `${tonnes} tonnes` : `${tonnes} t`;
  }
  return `${Math.round(massKg).toLocaleString()} kg`;
}

function decimalToDms(deg: number, isLat: boolean): string {
  const absolute = Math.abs(deg);
  const degrees = Math.floor(absolute);
  const minutes = Math.round((absolute - degrees) * 60);
  const dir = isLat ? (deg >= 0 ? 'N' : 'S') : deg >= 0 ? 'E' : 'W';
  return `${degrees}°${String(minutes).padStart(2, '0')}'${dir}`;
}

export function formatCoordinates(
  lat: number,
  lng: number,
  unitSystem: UnitSystem
): string {
  if (unitSystem === 'imperial') {
    return `${decimalToDms(lat, true)}, ${decimalToDms(lng, false)}`;
  }
  return `${lat.toFixed(2)}°, ${lng.toFixed(2)}°`;
}
