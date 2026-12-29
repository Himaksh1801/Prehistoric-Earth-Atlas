import { PALEO_EPOCHS, PaleoEpoch, PaleoPlate } from '../data/paleoGeographyData';

// Helper to convert lat/lng to canvas x/y (Equirectangular projection)
export function latLngToCanvasXY(
  lat: number,
  lng: number,
  width: number,
  height: number
): [number, number] {
  // lat: 90 -> y: 0; lat: -90 -> y: height
  // lng: -180 -> x: 0; lng: 180 -> x: width
  const x = ((lng + 180) / 360) * width;
  const y = ((90 - lat) / 180) * height;
  return [x, y];
}

// Convert canvas x/y back to lat/lng
export function canvasXYToLatLng(
  x: number,
  y: number,
  width: number,
  height: number
): [number, number] {
  const lng = (x / width) * 360 - 180;
  const lat = 90 - (y / height) * 180;
  return [lat, lng];
}

export interface RenderPaleoMapOptions {
  showPlateLabels?: boolean;
  showSeaways?: boolean;
  showGraticules?: boolean;
  showShelfSeas?: boolean;
  showModernGhost?: boolean;
  highRes?: boolean;
  theme?: 'light' | 'dark';
}

// Interpolate between two epochs given an arbitrary ageMa
export function getInterpolatedEpoch(ageMa: number): {
  prevEpoch: PaleoEpoch;
  nextEpoch: PaleoEpoch;
  t: number; // 0 (closer to prev) to 1 (closer to next)
  interpolatedPlates: PaleoPlate[];
} {
  // Sort epochs descending by age (250 -> 66)
  const sorted = [...PALEO_EPOCHS].sort((a, b) => b.ageMa - a.ageMa);

  if (ageMa >= sorted[0].ageMa) {
    return {
      prevEpoch: sorted[0],
      nextEpoch: sorted[0],
      t: 0,
      interpolatedPlates: sorted[0].plates,
    };
  }

  if (ageMa <= sorted[sorted.length - 1].ageMa) {
    const last = sorted[sorted.length - 1];
    return {
      prevEpoch: last,
      nextEpoch: last,
      t: 1,
      interpolatedPlates: last.plates,
    };
  }

  // Find bounding epochs
  let prev = sorted[0];
  let next = sorted[1];
  for (let i = 0; i < sorted.length - 1; i++) {
    if (ageMa <= sorted[i].ageMa && ageMa >= sorted[i + 1].ageMa) {
      prev = sorted[i];
      next = sorted[i + 1];
      break;
    }
  }

  const range = prev.ageMa - next.ageMa;
  const t = range === 0 ? 0 : (prev.ageMa - ageMa) / range; // 0 at prev.ageMa, 1 at next.ageMa

  // Blend plates
  const interpolatedPlates: PaleoPlate[] = [];
  
  // Match plates by id or name
  for (const pPlate of prev.plates) {
    const match = next.plates.find((np) => np.id === pPlate.id || np.name === pPlate.name);
    if (match) {
      // Interpolate center and size
      const lat = pPlate.paleoCenter[0] + (match.paleoCenter[0] - pPlate.paleoCenter[0]) * t;
      let lngDiff = match.paleoCenter[1] - pPlate.paleoCenter[1];
      // handle wrap around
      if (lngDiff > 180) lngDiff -= 360;
      if (lngDiff < -180) lngDiff += 360;
      const lng = pPlate.paleoCenter[1] + lngDiff * t;

      const sizeLat = pPlate.size[0] + (match.size[0] - pPlate.size[0]) * t;
      const sizeLng = pPlate.size[1] + (match.size[1] - pPlate.size[1]) * t;
      const rot = pPlate.rotation + (match.rotation - pPlate.rotation) * t;

      interpolatedPlates.push({
        id: pPlate.id,
        name: t > 0.5 ? match.name : pPlate.name,
        paleoCenter: [lat, lng],
        size: [sizeLat, sizeLng],
        rotation: rot,
        color: t > 0.5 ? match.color : pPlate.color,
        elevation: t > 0.5 ? match.elevation : pPlate.elevation,
      });
    } else {
      // Plate exists only in prev: fade out size as t increases
      interpolatedPlates.push({
        ...pPlate,
        size: [pPlate.size[0] * (1 - t), pPlate.size[1] * (1 - t)],
      });
    }
  }

  // Plates in next but not in prev: fade in
  for (const nPlate of next.plates) {
    const foundInPrev = prev.plates.some((pp) => pp.id === nPlate.id || pp.name === nPlate.name);
    if (!foundInPrev) {
      interpolatedPlates.push({
        ...nPlate,
        size: [nPlate.size[0] * t, nPlate.size[1] * t],
      });
    }
  }

  return { prevEpoch: prev, nextEpoch: next, t, interpolatedPlates };
}

// Draw realistic continental polygon/shape onto 2D canvas
function drawOrganicPlate(
  ctx: CanvasRenderingContext2D,
  centerLat: number,
  centerLng: number,
  radiusLat: number,
  radiusLng: number,
  rotationDeg: number,
  width: number,
  height: number,
  color: string,
  isHighland: boolean,
  isVolcanic: boolean,
  shelfMargin = 1.35
) {
  if (radiusLat <= 0 || radiusLng <= 0) return;

  const [cx, cy] = latLngToCanvasXY(centerLat, centerLng, width, height);
  const rx = (radiusLng / 360) * width;
  const ry = (radiusLat / 180) * height;

  const rotRad = (rotationDeg * Math.PI) / 180;
  const steps = 36;

  // 1. Draw Continental Shelf Sea (Shallow turquoise/marine water)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rotRad);

  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    // Harmonic organic wobble
    const noise = 1 + 0.12 * Math.sin(angle * 3) + 0.08 * Math.cos(angle * 5) + 0.04 * Math.sin(angle * 7);
    const px = Math.cos(angle) * rx * shelfMargin * noise;
    const py = Math.sin(angle) * ry * shelfMargin * noise;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(26, 83, 92, 0.55)'; // Shallow marine shelf
  ctx.fill();

  // 2. Draw Main Landmass (Base terrain)
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const angle = (i / steps) * Math.PI * 2;
    const noise = 1 + 0.14 * Math.sin(angle * 3) + 0.09 * Math.cos(angle * 5) + 0.05 * Math.sin(angle * 8);
    const px = Math.cos(angle) * rx * noise;
    const py = Math.sin(angle) * ry * noise;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  
  // Create gradient from coastal green to interior arid/highland
  const landGrad = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx * 1.05);
  if (isVolcanic) {
    landGrad.addColorStop(0, '#7A3B2E');
    landGrad.addColorStop(0.5, '#5E3A2F');
    landGrad.addColorStop(1, '#2F482F');
  } else if (isHighland) {
    landGrad.addColorStop(0, '#5C4033'); // highland brown
    landGrad.addColorStop(0.4, '#4D5838');
    landGrad.addColorStop(1, '#2A472E'); // coastal lowland
  } else {
    landGrad.addColorStop(0, '#588157');
    landGrad.addColorStop(0.6, '#3A5A40');
    landGrad.addColorStop(1, '#26432B');
  }
  ctx.fillStyle = landGrad;
  ctx.fill();

  // Subtle shoreline border
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.4)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // 3. Mountain Ridge / Orogeny Spine inside
  if (isHighland || isVolcanic) {
    ctx.beginPath();
    ctx.moveTo(-rx * 0.65, -ry * 0.15);
    ctx.quadraticCurveTo(0, ry * 0.25, rx * 0.65, -ry * 0.1);
    ctx.strokeStyle = isVolcanic ? 'rgba(224, 86, 36, 0.6)' : 'rgba(138, 114, 88, 0.55)';
    ctx.lineWidth = Math.max(2, rx * 0.08);
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  ctx.restore();
}

// Draw Seaway channel
function drawSeawayChannel(
  ctx: CanvasRenderingContext2D,
  centerLat: number,
  centerLng: number,
  radiusLat: number,
  radiusLng: number,
  width: number,
  height: number,
  name: string
) {
  const [cx, cy] = latLngToCanvasXY(centerLat, centerLng, width, height);
  const rx = (radiusLng / 360) * width;
  const ry = (radiusLat / 180) * height;

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
  const seawayGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
  seawayGrad.addColorStop(0, 'rgba(13, 37, 63, 0.85)');
  seawayGrad.addColorStop(0.7, 'rgba(20, 82, 100, 0.55)');
  seawayGrad.addColorStop(1, 'rgba(26, 83, 92, 0)');
  ctx.fillStyle = seawayGrad;
  ctx.fill();
  ctx.restore();
}

// Modern Ghost Outline coordinates (approximate points for continent bounds to anchor user recognition)
const MODERN_GHOST_BOUNDS = [
  // North America
  { name: 'Modern North America', pts: [[70, -140], [60, -125], [45, -124], [32, -117], [25, -97], [29, -82], [42, -70], [50, -56], [60, -64], [72, -80], [70, -140]] },
  // South America
  { name: 'Modern South America', pts: [[10, -75], [5, -52], [-5, -35], [-22, -41], [-40, -62], [-54, -68], [-35, -72], [-15, -75], [0, -80], [10, -75]] },
  // Africa
  { name: 'Modern Africa', pts: [[35, -5], [36, 12], [31, 32], [12, 43], [-10, 40], [-34, 20], [-34, 18], [-15, 12], [4, 9], [5, -1], [15, -17], [35, -5]] },
  // Eurasia
  { name: 'Modern Eurasia', pts: [[70, 20], [65, 45], [72, 85], [73, 140], [60, 160], [40, 140], [30, 120], [22, 114], [10, 105], [20, 85], [25, 60], [30, 40], [42, 28], [55, 10], [70, 20]] },
  // Australia
  { name: 'Modern Australia', pts: [[-12, 131], [-11, 142], [-23, 153], [-37, 150], [-38, 140], [-32, 115], [-22, 114], [-12, 131]] },
];

/**
 * Main function to render the full paleomap texture for a specific Ma
 */
export function renderPaleoTextureToCanvas(
  canvas: HTMLCanvasElement,
  ageMa: number,
  options: RenderPaleoMapOptions = {}
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const width = canvas.width;
  const height = canvas.height;

  const {
    showPlateLabels = true,
    showSeaways = true,
    showGraticules = true,
    showShelfSeas = true,
    showModernGhost = true,
    theme = 'light',
  } = options;

  const isLight = theme === 'light';

  // 1. Deep Ocean Base (Panthalassa / Global Ocean)
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, height);
  if (isLight) {
    // Crisp, luminous museum-grade azure ocean
    oceanGrad.addColorStop(0, '#bae6fd');
    oceanGrad.addColorStop(0.3, '#7dd3fc');
    oceanGrad.addColorStop(0.5, '#38bdf8');
    oceanGrad.addColorStop(0.7, '#7dd3fc');
    oceanGrad.addColorStop(1, '#bae6fd');
  } else {
    oceanGrad.addColorStop(0, '#040F1A');
    oceanGrad.addColorStop(0.3, '#071828');
    oceanGrad.addColorStop(0.5, '#0B2545');
    oceanGrad.addColorStop(0.7, '#071828');
    oceanGrad.addColorStop(1, '#040F1A');
  }
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle bathymetric mid-ocean spreading ridges
  ctx.save();
  ctx.strokeStyle = isLight ? 'rgba(2, 132, 199, 0.35)' : 'rgba(30, 75, 105, 0.25)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  // Spreading ridges in Panthalassa
  ctx.moveTo(0, height * 0.45);
  ctx.bezierCurveTo(width * 0.25, height * 0.35, width * 0.35, height * 0.65, width * 0.5, height * 0.5);
  ctx.bezierCurveTo(width * 0.65, height * 0.35, width * 0.8, height * 0.55, width, height * 0.45);
  ctx.stroke();
  ctx.restore();

  // 2. Graticules (Latitude & Longitude grid)
  if (showGraticules) {
    ctx.save();
    ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(197, 160, 89, 0.08)';
    ctx.lineWidth = 0.75;

    // Latitudes (every 30 degrees)
    for (let lat = -60; lat <= 60; lat += 30) {
      const y = ((90 - lat) / 180) * height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Equator highlight
    const eqY = height * 0.5;
    ctx.strokeStyle = isLight ? '#C2410C' : 'rgba(197, 160, 89, 0.22)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(0, eqY);
    ctx.lineTo(width, eqY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Longitudes (every 45 degrees)
    ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(197, 160, 89, 0.08)';
    ctx.lineWidth = 0.75;
    for (let lng = -135; lng <= 135; lng += 45) {
      const x = ((lng + 180) / 360) * width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 3. Modern Coastline Ghost Overlay (for paleogeographic spatial reference)
  if (showModernGhost) {
    ctx.save();
    ctx.strokeStyle = isLight ? 'rgba(15, 23, 42, 0.22)' : 'rgba(255, 255, 255, 0.12)';
    ctx.lineWidth = 0.75;
    ctx.setLineDash([2, 3]);

    for (const ghost of MODERN_GHOST_BOUNDS) {
      ctx.beginPath();
      ghost.pts.forEach(([glat, glng], idx) => {
        const [gx, gy] = latLngToCanvasXY(glat, glng, width, height);
        if (idx === 0) ctx.moveTo(gx, gy);
        else ctx.lineTo(gx, gy);
      });
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Interpolated Paleogeographic Landmasses for this Age
  const { interpolatedPlates, prevEpoch, nextEpoch, t } = getInterpolatedEpoch(ageMa);

  // Draw organic plates
  for (const plate of interpolatedPlates) {
    drawOrganicPlate(
      ctx,
      plate.paleoCenter[0],
      plate.paleoCenter[1],
      plate.size[0],
      plate.size[1],
      plate.rotation,
      width,
      height,
      plate.color,
      plate.elevation === 'highland',
      plate.elevation === 'volcanic',
      showShelfSeas ? 1.35 : 1.05
    );
  }

  // 5. Draw Major Epicontinental Seaways
  if (showSeaways) {
    const activeSeaways = t < 0.5 ? prevEpoch.seaways : nextEpoch.seaways;
    for (const seaway of activeSeaways) {
      drawSeawayChannel(
        ctx,
        seaway.center[0],
        seaway.center[1],
        seaway.size[0],
        seaway.size[1],
        width,
        height,
        seaway.name
      );
    }
  }

  // 6. Plate & Supercontinent Typography Labels
  if (showPlateLabels) {
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (const plate of interpolatedPlates) {
      if (plate.size[0] < 8 || plate.size[1] < 10) continue; // Skip tiny fragments
      const [px, py] = latLngToCanvasXY(plate.paleoCenter[0], plate.paleoCenter[1], width, height);

      // Plate Label
      ctx.font = 'bold 11px system-ui, -apple-system, sans-serif';
      ctx.fillStyle = isLight ? '#FFFFFF' : 'rgba(0, 0, 0, 0.75)';
      ctx.fillText(plate.name.toUpperCase(), px + 1, py + 1);

      ctx.fillStyle = isLight ? '#0F172A' : '#F2E7D5';
      ctx.fillText(plate.name.toUpperCase(), px, py);
    }

    // Major Oceans Labels
    const oceanLabels: [string, number, number][] = [
      ['PANTHALASSA OCEAN', 0, -140],
      ['PANTHALASSA OCEAN', 0, 150],
      [ageMa > 180 ? 'PALEO-TETHYS' : 'TETHYS OCEAN', 10, 50],
    ];

    if (ageMa < 140) {
      oceanLabels.push(['PROTO-ATLANTIC', 15, -25]);
    }

    ctx.font = 'italic 10px Georgia, serif';
    ctx.fillStyle = isLight ? 'rgba(3, 105, 161, 0.7)' : 'rgba(197, 160, 89, 0.45)';
    for (const [name, olat, olng] of oceanLabels) {
      const [ox, oy] = latLngToCanvasXY(olat, olng, width, height);
      ctx.fillText(name, ox, oy);
    }

    ctx.restore();
  }
}
