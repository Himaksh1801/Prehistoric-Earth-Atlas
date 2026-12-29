// GeoJSON geometries for world continents and Mesozoic paleogeographic guides
// Provided self-contained to guarantee 100% offline reliability without external CDN dependencies

export interface GeoFeature {
  type: 'Feature';
  properties: {
    name: string;
    continent: string;
    paleoContinent?: 'Laurasia' | 'Gondwana' | 'Pangea' | 'Tethys Margin';
    geologicalFeatures?: string;
  };
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

export interface GeoFeatureCollection {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

export const WORLD_CONTINENTS_GEOJSON: GeoFeatureCollection = {
  type: 'FeatureCollection',
  features: [
    // North America
    {
      type: 'Feature',
      properties: { name: 'North America', continent: 'North America', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-168.0, 65.5], [-160.0, 71.0], [-150.0, 70.0], [-130.0, 69.5], [-120.0, 69.0],
            [-100.0, 70.0], [-80.0, 72.0], [-60.0, 62.0], [-55.0, 52.0], [-60.0, 46.0],
            [-66.0, 44.0], [-70.0, 42.0], [-74.0, 40.5], [-76.0, 35.0], [-81.0, 25.0],
            [-82.0, 29.0], [-88.0, 30.0], [-97.0, 26.0], [-97.0, 20.0], [-90.0, 15.0],
            [-84.0, 10.0], [-78.0, 7.5], [-85.0, 13.0], [-95.0, 16.0], [-105.0, 20.0],
            [-110.0, 23.0], [-115.0, 32.0], [-122.0, 37.0], [-124.0, 48.0], [-130.0, 54.0],
            [-140.0, 59.0], [-155.0, 58.0], [-165.0, 60.0], [-168.0, 65.5]
          ]
        ]
      }
    },
    // Greenland
    {
      type: 'Feature',
      properties: { name: 'Greenland', continent: 'North America', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-44.0, 60.0], [-35.0, 65.0], [-20.0, 70.0], [-18.0, 77.0], [-25.0, 82.0],
            [-40.0, 83.5], [-55.0, 82.0], [-70.0, 78.0], [-58.0, 74.0], [-52.0, 68.0],
            [-50.0, 64.0], [-44.0, 60.0]
          ]
        ]
      }
    },
    // South America
    {
      type: 'Feature',
      properties: { name: 'South America', continent: 'South America', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-77.0, 8.0], [-72.0, 11.5], [-62.0, 10.5], [-50.0, 0.0], [-38.0, -4.0],
            [-35.0, -7.0], [-36.0, -12.0], [-40.0, -20.0], [-48.0, -28.0], [-55.0, -34.0],
            [-65.0, -42.0], [-68.0, -53.0], [-74.0, -52.0], [-75.0, -45.0], [-72.0, -35.0],
            [-70.0, -22.0], [-77.0, -10.0], [-80.0, -4.0], [-80.0, 2.0], [-77.0, 8.0]
          ]
        ]
      }
    },
    // Europe
    {
      type: 'Feature',
      properties: { name: 'Europe', continent: 'Europe', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-9.5, 36.5], [-9.0, 43.0], [-1.0, 44.0], [-5.0, 48.5], [2.0, 51.0],
            [5.0, 58.0], [5.0, 62.0], [15.0, 68.0], [25.0, 71.0], [32.0, 70.0],
            [40.0, 67.0], [55.0, 68.0], [60.0, 55.0], [50.0, 46.0], [40.0, 44.0],
            [35.0, 46.0], [28.0, 41.5], [23.0, 38.0], [20.0, 40.0], [15.0, 42.0],
            [12.0, 44.0], [14.0, 37.0], [9.0, 39.0], [3.0, 42.5], [-3.0, 36.5], [-9.5, 36.5]
          ]
        ]
      }
    },
    // British Isles
    {
      type: 'Feature',
      properties: { name: 'British Isles', continent: 'Europe', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-5.5, 50.0], [1.5, 52.5], [0.0, 55.0], [-2.0, 58.5], [-5.5, 58.5],
            [-6.5, 55.0], [-9.5, 53.5], [-10.5, 51.5], [-6.0, 50.5], [-5.5, 50.0]
          ]
        ]
      }
    },
    // Africa
    {
      type: 'Feature',
      properties: { name: 'Africa', continent: 'Africa', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-5.5, 36.0], [10.0, 37.0], [25.0, 32.0], [32.0, 31.0], [35.0, 27.0],
            [43.0, 12.0], [51.0, 12.0], [48.0, 2.0], [41.0, -4.0], [35.0, -15.0],
            [35.0, -25.0], [30.0, -32.0], [20.0, -34.8], [17.0, -33.0], [12.0, -20.0],
            [9.0, -5.0], [9.0, 4.0], [2.0, 6.0], [-13.0, 9.0], [-17.5, 15.0],
            [-16.0, 22.0], [-10.0, 28.0], [-5.5, 36.0]
          ]
        ]
      }
    },
    // Madagascar
    {
      type: 'Feature',
      properties: { name: 'Madagascar', continent: 'Africa', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [49.5, -12.0], [50.5, -16.0], [48.0, -25.0], [44.0, -25.5], [43.5, -20.0],
            [46.5, -15.5], [49.5, -12.0]
          ]
        ]
      }
    },
    // Asia (mainland)
    {
      type: 'Feature',
      properties: { name: 'Asia', continent: 'Asia', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [60.0, 55.0], [68.0, 68.0], [90.0, 75.0], [120.0, 73.0], [140.0, 72.0],
            [170.0, 68.0], [170.0, 60.0], [160.0, 55.0], [156.0, 50.0], [140.0, 50.0],
            [132.0, 43.0], [128.0, 38.0], [122.0, 32.0], [120.0, 24.0], [108.0, 18.0],
            [104.0, 10.0], [100.0, 4.0], [98.0, 12.0], [92.0, 21.0], [88.0, 22.0],
            [80.0, 16.0], [80.0, 8.0], [76.0, 9.0], [72.0, 20.0], [68.0, 24.0],
            [60.0, 25.0], [54.0, 27.0], [48.0, 30.0], [38.0, 30.0], [35.0, 36.0],
            [42.0, 41.0], [50.0, 46.0], [60.0, 55.0]
          ]
        ]
      }
    },
    // Indian Subcontinent (Gondwanan block that migrated)
    {
      type: 'Feature',
      properties: { name: 'India (Deccan / Gondwana Block)', continent: 'Asia', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [68.0, 24.0], [73.0, 20.0], [76.0, 12.0], [77.5, 8.0], [80.0, 10.0],
            [82.0, 16.0], [87.0, 21.5], [88.0, 26.0], [80.0, 29.0], [72.0, 30.0],
            [68.0, 24.0]
          ]
        ]
      }
    },
    // Japan
    {
      type: 'Feature',
      properties: { name: 'Japan', continent: 'Asia', paleoContinent: 'Laurasia' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [141.0, 43.0], [144.5, 44.0], [141.5, 38.5], [140.0, 35.0], [135.0, 33.5],
            [130.0, 31.5], [131.0, 34.0], [137.0, 37.0], [140.5, 41.0], [141.0, 43.0]
          ]
        ]
      }
    },
    // Australia
    {
      type: 'Feature',
      properties: { name: 'Australia', continent: 'Oceania', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [114.0, -22.0], [122.0, -16.5], [130.0, -12.5], [137.0, -12.0], [142.0, -10.5],
            [146.0, -19.0], [153.5, -28.0], [150.0, -36.5], [146.0, -39.0], [140.0, -38.0],
            [135.0, -34.0], [125.0, -33.5], [115.0, -34.5], [113.0, -26.0], [114.0, -22.0]
          ]
        ]
      }
    },
    // New Zealand
    {
      type: 'Feature',
      properties: { name: 'New Zealand', continent: 'Oceania', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [173.0, -35.0], [178.0, -38.0], [175.5, -41.5], [171.0, -44.0], [168.0, -46.5],
            [167.0, -44.5], [172.5, -41.0], [173.0, -35.0]
          ]
        ]
      }
    },
    // Antarctica
    {
      type: 'Feature',
      properties: { name: 'Antarctica', continent: 'Antarctica', paleoContinent: 'Gondwana' },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [-65.0, -64.0], [-55.0, -72.0], [-20.0, -75.0], [20.0, -70.0], [60.0, -68.0],
            [90.0, -66.0], [120.0, -66.0], [150.0, -68.0], [170.0, -74.0], [175.0, -82.0],
            [-150.0, -80.0], [-120.0, -74.0], [-90.0, -73.0], [-75.0, -72.0], [-65.0, -64.0]
          ]
        ]
      }
    }
  ]
};

// Paleogeographic overlay features: Western Interior Seaway, Tethys Ocean Basin, Tectonic Rift Zones
export interface PaleoLineOverlay {
  id: string;
  name: string;
  period: 'Triassic' | 'Jurassic' | 'Cretaceous' | 'All';
  description: string;
  coordinates: [number, number][]; // [lng, lat]
}

export const PALEO_GEOLOGICAL_LINES: PaleoLineOverlay[] = [
  {
    id: 'western-interior-seaway',
    name: 'Western Interior Seaway (WIS)',
    period: 'Cretaceous',
    description: 'Vast shallow inland sea splitting North America into Laramidia (west) and Appalachia (east) during the Mid-to-Late Cretaceous.',
    coordinates: [
      [-135, 68], [-120, 60], [-110, 52], [-102, 45], [-96, 35], [-92, 28], [-95, 20]
    ]
  },
  {
    id: 'tethys-ocean-corridor',
    name: 'Ancient Tethys Ocean Margin',
    period: 'All',
    description: 'Equatorial seaway separating Laurasia from Gondwana, nurturing warm tropical coral reefs and marine reptiles.',
    coordinates: [
      [-20, 30], [5, 34], [30, 32], [55, 26], [80, 20], [105, 12], [130, 0]
    ]
  },
  {
    id: 'pangean-central-rift',
    name: 'Central Atlantic Magmatic Rift',
    period: 'Jurassic',
    description: 'Massive tectonic rift where North America ripped apart from Africa in the Early Jurassic, opening the North Atlantic.',
    coordinates: [
      [-65, 42], [-45, 35], [-30, 28], [-20, 20], [-15, 10]
    ]
  },
  {
    id: 'gondwana-rift-zone',
    name: 'South Atlantic Gondwanan Suture',
    period: 'Cretaceous',
    description: 'Continental split separating South America from Africa (~130 Ma), isolating titanosaurs and carcharodontosaurids.',
    coordinates: [
      [-36, -6], [-28, -18], [-20, -32], [-15, -45]
    ]
  }
];
