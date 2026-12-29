import { Dinosaur, GeologicalPeriod } from '../types';

export interface PaleoEpoch {
  id: string;
  name: string;
  period: GeologicalPeriod;
  stageName: string;
  ageMa: number; // Million years ago
  minMa: number;
  maxMa: number;
  label: string;
  tagline: string;
  tectonicSummary: string;
  paleoClimate: {
    meanTempC: number;
    oxygenPercent: number;
    co2Ppm: number;
    seaLevelRelativeM: number;
    climateZone: string;
  };
  supercontinents: string[];
  keyOceans: string[];
  majorGeologicalEvents: string[];
  // Plate centers for drawing continental landmasses at this epoch (lat, lng, radiusX, radiusY, rotationDeg, shapeType)
  plates: PaleoPlate[];
  // Shallow epicontinental seas / seaways
  seaways: PaleoSeaway[];
}

export interface PaleoPlate {
  id: string;
  name: string;
  paleoCenter: [number, number]; // [lat, lng] in degrees (-90 to 90, -180 to 180)
  size: [number, number]; // [radiusLat, radiusLng]
  rotation: number; // degrees
  labelOffset?: [number, number];
  color: string;
  elevation: 'highland' | 'lowland' | 'volcanic';
  points?: [number, number][]; // optional polygon path for high fidelity rendering
}

export interface PaleoSeaway {
  id: string;
  name: string;
  center: [number, number];
  size: [number, number];
  description: string;
}

export interface DinosaurPaleoRecord {
  speciesId: string;
  name: string;
  commonName: string;
  clade: string;
  diet: 'Carnivore' | 'Herbivore' | 'Omnivore' | 'Piscivore';
  minAgeMa: number;
  maxAgeMa: number;
  peakAgeMa: number;
  period: GeologicalPeriod;
  epochStr: string;
  paleoCoords: [number, number]; // [lat, lng] on the paleoglobe during its life
  modernCoords: [number, number]; // [lat, lng] on modern Earth where fossils are dug
  paleoContinent: string;
  formation: string;
  modernCountry: string;
  paleoHabitat: string;
  fossilSpecimens: string;
  thumbnail: string;
  lengthM: number;
  massKg: number;
  notableFeatures: string;
}

export const PALEO_EPOCHS: PaleoEpoch[] = [
  {
    id: 'early-triassic',
    name: 'Early Triassic',
    period: 'Triassic',
    stageName: 'Induan – Olenekian',
    ageMa: 250,
    minMa: 242,
    maxMa: 252,
    label: '250 Ma',
    tagline: 'The Great Pangaea Supercontinent & The Panthalassa Ocean',
    tectonicSummary: 'All planetary landmasses are consolidated into the colossal C-shaped supercontinent Pangaea. The vast Panthalassa Ocean covers 70% of the Earth, with the Paleo-Tethys and Tethys gulfs indenting the eastern margin.',
    paleoClimate: {
      meanTempC: 22,
      oxygenPercent: 15,
      co2Ppm: 2100,
      seaLevelRelativeM: -40,
      climateZone: 'Extreme hyper-arid interior deserts; lush humid belts restricted to high-latitude polar caps (no ice sheets).',
    },
    supercontinents: ['Pangaea'],
    keyOceans: ['Panthalassa Ocean', 'Paleo-Tethys Ocean'],
    majorGeologicalEvents: [
      'Post-Permian recovery radiation',
      'Assembly of Central Pangaean Mountains (Hercynian-Alleghanian orogeny)',
      'Extreme thermal runaway in continental interior'
    ],
    plates: [
      // Unified Pangaea
      { id: 'pangaea-north', name: 'Northern Pangaea (Proto-Laurasia)', paleoCenter: [35, 10], size: [30, 45], rotation: 10, color: '#3A5A40', elevation: 'highland' },
      { id: 'pangaea-central', name: 'Central Pangaean Orogeny', paleoCenter: [5, 5], size: [18, 30], rotation: -15, color: '#588157', elevation: 'volcanic' },
      { id: 'pangaea-south', name: 'Southern Pangaea (Proto-Gondwana)', paleoCenter: [-30, 15], size: [35, 50], rotation: -20, color: '#344E41', elevation: 'highland' },
      { id: 'cathaysia', name: 'Cathaysia (South China Block)', paleoCenter: [15, 95], size: [12, 16], rotation: 0, color: '#588157', elevation: 'lowland' },
      { id: 'cimmeria', name: 'Cimmerian Terranes', paleoCenter: [-15, 65], size: [8, 25], rotation: 45, color: '#588157', elevation: 'lowland' },
    ],
    seaways: [
      { id: 'tethys-embayment', name: 'Tethys Gulf', center: [0, 45], size: [25, 40], description: 'Warm equatorial seaway separating northern and southern arms of Pangaea' }
    ]
  },
  {
    id: 'late-triassic',
    name: 'Late Triassic',
    period: 'Triassic',
    stageName: 'Carnian – Rhaetian',
    ageMa: 220,
    minMa: 201,
    maxMa: 237,
    label: '220 Ma',
    tagline: 'Dawn of Dinosaurs & Incipient Continental Rifting',
    tectonicSummary: 'Pangaea remains contiguous from pole to pole, but thermal plumes beneath the crust begin creating nascent rift valleys along the future Atlantic suture. The Carnian Pluvial Episode triggers lush floral radiation.',
    paleoClimate: {
      meanTempC: 20,
      oxygenPercent: 16,
      co2Ppm: 1850,
      seaLevelRelativeM: -10,
      climateZone: 'Mega-monsoons break global drought; seasonal river systems crisscross Chinle and Ischigualasto basins.',
    },
    supercontinents: ['Pangaea (Nascent Central Atlantic Rifting)'],
    keyOceans: ['Panthalassa Ocean', 'Tethys Ocean'],
    majorGeologicalEvents: [
      'Carnian Pluvial Episode: global surge in rainfall fueling dinosaur radiation',
      'Early Newark Supergroup grabens and rift basins opening',
      'Manicouagan asteroid impact event (~214 Ma)'
    ],
    plates: [
      { id: 'pangaea-laurasia', name: 'Laurasian Sector', paleoCenter: [38, -5], size: [32, 48], rotation: 12, color: '#3A5A40', elevation: 'highland' },
      { id: 'pangaea-gondwana', name: 'Gondwanan Sector', paleoCenter: [-28, 12], size: [38, 52], rotation: -18, color: '#344E41', elevation: 'highland' },
      { id: 'proto-north-america', name: 'Laurentian Arc', paleoCenter: [15, -20], size: [20, 25], rotation: 5, color: '#588157', elevation: 'lowland' },
      { id: 'proto-south-america', name: 'South American Craton', paleoCenter: [-25, -5], size: [22, 24], rotation: -10, color: '#3A5A40', elevation: 'lowland' },
      { id: 'indo-madagascar', name: 'Indo-Madagascar Block', paleoCenter: [-45, 50], size: [18, 22], rotation: -30, color: '#344E41', elevation: 'highland' },
      { id: 'proto-australia-antarctica', name: 'Australo-Antarctic Margin', paleoCenter: [-65, 80], size: [25, 45], rotation: 20, color: '#2F3E2E', elevation: 'highland' },
    ],
    seaways: [
      { id: 'newark-rift-system', name: 'Proto-Atlantic Rift Lakes', center: [18, -10], size: [8, 12], description: 'Linear rift valley lakes akin to modern East African Rift' },
      { id: 'tethys-inlet', name: 'Western Tethys Seaway', center: [5, 30], size: [20, 35], description: 'Tropical epicontinental seaway' }
    ]
  },
  {
    id: 'early-jurassic',
    name: 'Early Jurassic',
    period: 'Jurassic',
    stageName: 'Hettangian – Toarcian',
    ageMa: 190,
    minMa: 174,
    maxMa: 201,
    label: '190 Ma',
    tagline: 'The Splitting of Pangaea into Laurasia & Gondwana',
    tectonicSummary: 'The Central Atlantic Magmatic Province (CAMP) completes its cataclysmic eruptions. Seawater rushes into the widening fracture, decisively tearing Pangaea into northern Laurasia and southern Gondwana.',
    paleoClimate: {
      meanTempC: 18,
      oxygenPercent: 18,
      co2Ppm: 1500,
      seaLevelRelativeM: +25,
      climateZone: 'Equatorial desert greening; humid temperate belts spreading toward poles with abundant bennettitaleans and conifers.',
    },
    supercontinents: ['Laurasia', 'Gondwana'],
    keyOceans: ['Panthalassa Ocean', 'Tethys Ocean', 'Nascent Central Atlantic Seaway'],
    majorGeologicalEvents: [
      'Central Atlantic Ocean opens, severing North America from Northwest Africa',
      'Toarcian Oceanic Anoxic Event',
      'Early radiation of megalosauroid theropods and primitive sauropods'
    ],
    plates: [
      { id: 'laurasia-main', name: 'Laurasia', paleoCenter: [42, -20], size: [30, 52], rotation: 15, color: '#3B5E3C', elevation: 'highland' },
      { id: 'gondwana-west', name: 'Western Gondwana (SA-Africa)', paleoCenter: [-18, 5], size: [32, 45], rotation: -12, color: '#446648', elevation: 'highland' },
      { id: 'gondwana-east', name: 'Eastern Gondwana (India-Antarctica-Aus)', paleoCenter: [-52, 60], size: [32, 50], rotation: -25, color: '#2F482F', elevation: 'highland' },
      { id: 'eurasian-archipelago', name: 'European Archipelagos', paleoCenter: [35, 25], size: [14, 28], rotation: 5, color: '#588157', elevation: 'lowland' },
      { id: 'sino-korean', name: 'Sino-Korean Block', paleoCenter: [45, 80], size: [18, 25], rotation: 10, color: '#446648', elevation: 'lowland' },
    ],
    seaways: [
      { id: 'proto-central-atlantic', name: 'Central Atlantic Gateway', center: [20, -15], size: [10, 22], description: 'Narrow nascent oceanic seaway lined by evaporite basins' },
      { id: 'hispanic-corridor', name: 'Hispanic Corridor', center: [12, -35], size: [8, 14], description: 'Marine strait connecting Tethys to eastern Panthalassa' }
    ]
  },
  {
    id: 'late-jurassic',
    name: 'Late Jurassic',
    period: 'Jurassic',
    stageName: 'Oxfordian – Tithonian',
    ageMa: 150,
    minMa: 145,
    maxMa: 163,
    label: '150 Ma',
    tagline: 'Age of Colossal Sauropods & The Great Morrison Floodplains',
    tectonicSummary: 'Laurasia and Gondwana drift further apart. North America pulls away from Eurasia as the Arctic seaway deepens. The Caribbean opens; shallow warm epicontinental shelf seas cover Western Europe.',
    paleoClimate: {
      meanTempC: 19,
      oxygenPercent: 20,
      co2Ppm: 1400,
      seaLevelRelativeM: +70,
      climateZone: 'Warm global greenhouse; lush river plains with seasonal monsoons nourish gigantic sauropod biomass.',
    },
    supercontinents: ['Laurasia', 'Gondwana (Beginning South Atlantic rifting)'],
    keyOceans: ['Tethys Ocean', 'Panthalassa Ocean', 'Proto-North Atlantic Ocean', 'Sundance Seaway'],
    majorGeologicalEvents: [
      'Deposition of the Morrison Formation in North America and Tendaguru in Tanzania',
      'Deposition of Solnhofen lithographic limestone preserving Archaeopteryx feathers',
      'Opening of the Somali and Mozambique oceanic basins'
    ],
    plates: [
      { id: 'north-america-jurassic', name: 'North America (Laurentia)', paleoCenter: [36, -55], size: [25, 32], rotation: 18, color: '#3A5A40', elevation: 'highland' },
      { id: 'eurasia-jurassic', name: 'Eurasian Landmass', paleoCenter: [48, 40], size: [26, 50], rotation: 8, color: '#3D6142', elevation: 'highland' },
      { id: 'south-america-jurassic', name: 'South America', paleoCenter: [-15, -25], size: [24, 25], rotation: -8, color: '#466D48', elevation: 'lowland' },
      { id: 'africa-jurassic', name: 'African Continent', paleoCenter: [-5, 15], size: [28, 30], rotation: -5, color: '#446648', elevation: 'highland' },
      { id: 'indo-madagascar-jurassic', name: 'India & Madagascar', paleoCenter: [-38, 45], size: [16, 20], rotation: -20, color: '#355337', elevation: 'lowland' },
      { id: 'australia-antarctica-jurassic', name: 'Australo-Antarctica', paleoCenter: [-68, 70], size: [28, 48], rotation: 15, color: '#2B422D', elevation: 'highland' },
    ],
    seaways: [
      { id: 'sundance-sea', name: 'Sundance Epicontinental Sea', center: [45, -60], size: [14, 18], description: 'Shallow inland marine gulf flooding central North America' },
      { id: 'solnhofen-lagoon', name: 'Solnhofen Archipelago Lagoons', center: [32, 18], size: [8, 12], description: 'Hypersaline calm coral reef lagoons' }
    ]
  },
  {
    id: 'early-cretaceous',
    name: 'Early Cretaceous',
    period: 'Cretaceous',
    stageName: 'Berriasian – Albian',
    ageMa: 120,
    minMa: 100,
    maxMa: 145,
    label: '120 Ma',
    tagline: 'Breakup of Gondwana & The Flowering Plant Revolution',
    tectonicSummary: 'South America begins violently rifting from Africa, unzipping the South Atlantic from south to north. India detaches from Madagascar-Antarctica and sprints northward across the Tethys.',
    paleoClimate: {
      meanTempC: 21,
      oxygenPercent: 23,
      co2Ppm: 1250,
      seaLevelRelativeM: +120,
      climateZone: 'Warm greenhouse; angiosperms (flowering plants) first radiate; temperate forests thrive even within Antarctic circle.',
    },
    supercontinents: ['Laurasia (fragmenting)', 'Gondwana (fragmenting)'],
    keyOceans: ['South Atlantic Ocean (opening)', 'Tethys Ocean', 'Pacific Ocean', 'Arctic Basin'],
    majorGeologicalEvents: [
      'Opening of the South Atlantic ocean floor',
      'Jehol Biota radiation in northeastern China (feathered dromaeosaurs, birds, early mammals)',
      'First radiation of angiosperms transforming terrestrial ecosystems'
    ],
    plates: [
      { id: 'north-america-cret-early', name: 'North America', paleoCenter: [42, -68], size: [26, 30], rotation: 12, color: '#3A5A40', elevation: 'highland' },
      { id: 'eurasia-cret-early', name: 'Eurasia & Asian Plate', paleoCenter: [48, 65], size: [28, 55], rotation: 5, color: '#3D6142', elevation: 'highland' },
      { id: 'south-america-cret-early', name: 'South America (Island Continent)', paleoCenter: [-18, -35], size: [25, 22], rotation: -4, color: '#466D48', elevation: 'lowland' },
      { id: 'africa-cret-early', name: 'Africa (Continental Block)', paleoCenter: [2, 18], size: [28, 28], rotation: 0, color: '#446648', elevation: 'highland' },
      { id: 'india-drifting', name: 'India (Fast Northward Drift)', paleoCenter: [-32, 55], size: [12, 14], rotation: -15, color: '#3F6843', elevation: 'volcanic' },
      { id: 'madagascar-isolated', name: 'Madagascar Block', paleoCenter: [-26, 38], size: [8, 8], rotation: -10, color: '#355337', elevation: 'highland' },
      { id: 'australia-antarctica-cret-early', name: 'Antarctica & Australia', paleoCenter: [-65, 85], size: [28, 45], rotation: 10, color: '#2C442E', elevation: 'highland' },
    ],
    seaways: [
      { id: 'south-atlantic-rift', name: 'South Atlantic Rifting Channel', center: [-25, -15], size: [12, 10], description: 'Incipient ocean floor unzipping between Brazil and Angola' },
      { id: 'tethyan-reef-belt', name: 'Tropical Tethyan Carbonate Belt', center: [15, 30], size: [18, 45], description: 'Megareef complexes and rudist bivalve platforms' }
    ]
  },
  {
    id: 'late-cretaceous-campanian',
    name: 'Late Cretaceous',
    period: 'Cretaceous',
    stageName: 'Turonian – Campanian',
    ageMa: 75,
    minMa: 70,
    maxMa: 90,
    label: '75 Ma',
    tagline: 'Western Interior Seaway Bisects North America into Laramidia & Appalachia',
    tectonicSummary: 'Global sea levels reach near-peak heights. North America is bisected down the middle by the vast Western Interior Seaway, isolating western Laramidia where tyrannosaurs and ceratopsians diversify into endemic lineages.',
    paleoClimate: {
      meanTempC: 24,
      oxygenPercent: 25,
      co2Ppm: 1000,
      seaLevelRelativeM: +180,
      climateZone: 'Super-greenhouse with ice-free poles; crocodilians thrive in the high Arctic; tropical broadleaf rainforests.',
    },
    supercontinents: ['Laramidia', 'Appalachia', 'Eurasia', 'South America', 'Africa', 'India Island'],
    keyOceans: ['Western Interior Seaway', 'Atlantic Ocean', 'Tethys Seaway', 'Pacific Ocean'],
    majorGeologicalEvents: [
      'Western Interior Seaway completely divides North America for over 15 million years',
      'Peak diversity of ceratopsids, hadrosaurs, ankylosaurs, and dromaeosaurids',
      'India approaches the equator as an isolated raft harboring unique faunas'
    ],
    plates: [
      { id: 'laramidia', name: 'Laramidia (Western North America)', paleoCenter: [48, -90], size: [28, 14], rotation: 10, color: '#3A5A40', elevation: 'highland' },
      { id: 'appalachia', name: 'Appalachia (Eastern North America)', paleoCenter: [40, -60], size: [20, 16], rotation: 12, color: '#446648', elevation: 'highland' },
      { id: 'south-america-late-cret', name: 'South America (Island Continent)', paleoCenter: [-22, -45], size: [25, 20], rotation: -2, color: '#466D48', elevation: 'lowland' },
      { id: 'eurasia-late-cret', name: 'Eurasian Archipelago & Plate', paleoCenter: [45, 60], size: [26, 52], rotation: 4, color: '#3D6142', elevation: 'highland' },
      { id: 'africa-late-cret', name: 'Africa (Trans-Saharan Seaway)', paleoCenter: [5, 20], size: [27, 26], rotation: 0, color: '#446648', elevation: 'highland' },
      { id: 'india-island', name: 'Indian Subcontinent (Island)', paleoCenter: [-15, 68], size: [14, 15], rotation: -10, color: '#4A754E', elevation: 'volcanic' },
      { id: 'australia-antarctica-late-cret', name: 'Australo-Antarctica', paleoCenter: [-62, 110], size: [26, 42], rotation: 5, color: '#2B422D', elevation: 'highland' },
    ],
    seaways: [
      { id: 'western-interior-seaway', name: 'Western Interior Seaway', center: [44, -75], size: [32, 14], description: 'Warm inland epicontinental sea teeming with Mosasaurus, Pteranodon, and ammonites' },
      { id: 'trans-saharan-seaway', name: 'Trans-Saharan Seaway', center: [12, 15], size: [16, 10], description: 'Floods north-central Africa connecting Tethys to proto-Gulf of Guinea' }
    ]
  },
  {
    id: 'end-cretaceous-maastrichtian',
    name: 'End Cretaceous',
    period: 'Cretaceous',
    stageName: 'Maastrichtian',
    ageMa: 66,
    minMa: 65,
    maxMa: 70,
    label: '66 Ma',
    tagline: 'The Maastrichtian Twilight & The Chicxulub K-Pg Extinction',
    tectonicSummary: 'Continents approach recognizable modern configurations. The Western Interior Seaway begins draining. Massive flood basalts erupt at the Deccan Traps in India, followed by the Chicxulub asteroid impact in the Yucatán.',
    paleoClimate: {
      meanTempC: 19,
      oxygenPercent: 26,
      co2Ppm: 900,
      seaLevelRelativeM: +110,
      climateZone: 'Seasonal humid subtropical climates in Hell Creek; volcanism causes acid rain and ocean acidification prior to bolide strike.',
    },
    supercontinents: ['North America (Reuniting)', 'Eurasia', 'South America', 'Africa', 'India', 'Australia/Antarctica'],
    keyOceans: ['Atlantic Ocean (North & South Widened)', 'Tethys Seaway (Narrowing)', 'Pacific Ocean'],
    majorGeologicalEvents: [
      'Chicxulub Asteroid Impact (~10 km bolide strikes Yucatán platform at 66.04 Ma)',
      'Deccan Traps flood basalt mega-eruptions in western India',
      'Mass extinction ending non-avian dinosaurs, pterosaurs, ammonites, and marine reptiles'
    ],
    plates: [
      { id: 'north-america-66', name: 'North America', paleoCenter: [46, -85], size: [28, 28], rotation: 6, color: '#3A5A40', elevation: 'highland' },
      { id: 'eurasia-66', name: 'Eurasia', paleoCenter: [46, 50], size: [26, 55], rotation: 2, color: '#3D6142', elevation: 'highland' },
      { id: 'south-america-66', name: 'South America', paleoCenter: [-20, -50], size: [25, 20], rotation: 0, color: '#466D48', elevation: 'lowland' },
      { id: 'africa-66', name: 'Africa', paleoCenter: [6, 22], size: [28, 26], rotation: 0, color: '#446648', elevation: 'highland' },
      { id: 'india-66', name: 'India (Deccan Traps Active)', paleoCenter: [-5, 70], size: [14, 15], rotation: -5, color: '#7E4038', elevation: 'volcanic' },
      { id: 'antarctica-66', name: 'Antarctica', paleoCenter: [-78, 0], size: [20, 35], rotation: 0, color: '#2D442E', elevation: 'highland' },
      { id: 'australia-66', name: 'Australia', paleoCenter: [-45, 130], size: [20, 25], rotation: 0, color: '#3E5C3E', elevation: 'lowland' },
    ],
    seaways: [
      { id: 'shrinking-wis', name: 'Regressing Western Interior Seaway', center: [48, -78], size: [18, 8], description: 'Draining marine seaway leaving brackish coastal marsh floodplains of the Hell Creek' },
      { id: 'yucatan-target', name: 'Yucatán Carbonate Platform (Impact Site)', center: [21, -89], size: [6, 6], description: 'Shallow sea over anhydrite platform: target point of the 10-km Chicxulub bolide' }
    ]
  }
];

export const DINOSAUR_PALEO_RECORDS: DinosaurPaleoRecord[] = [
  {
    speciesId: 'tyrannosaurus-rex',
    name: 'Tyrannosaurus rex',
    commonName: 'T. rex',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 66,
    maxAgeMa: 68,
    peakAgeMa: 67,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [47.5, -78.0],
    modernCoords: [47.2, -106.6], // Hell Creek, Montana
    paleoContinent: 'Laramidia (Eastern Coastal Floodplain)',
    formation: 'Hell Creek Formation',
    modernCountry: 'United States (Montana, Wyoming, South Dakota) & Canada',
    paleoHabitat: 'Dense subtropical forest with meandering rivers, bayous, and coastal delta marshes bordering the regressing Western Interior Seaway.',
    fossilSpecimens: 'FMNH PR 2081 ("Sue"), BHI 3033 ("Stan"), AMNH 5027 (Holotype)',
    thumbnail: '/src/assets/images/trex_life_portrait_1788623451585.jpg',
    lengthM: 12.3,
    massKg: 8400,
    notableFeatures: 'Bone-crushing bite force up to 35,000 Newtons, forward-facing binocular stereoscopic vision, serrated banana-shaped ziphodont teeth.'
  },
  {
    speciesId: 'triceratops',
    name: 'Triceratops horridus',
    commonName: 'Triceratops',
    clade: 'Marginocephalia',
    diet: 'Herbivore',
    minAgeMa: 66,
    maxAgeMa: 68,
    peakAgeMa: 67,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [46.8, -79.2],
    modernCoords: [44.4, -103.8], // Black Hills / Lance / Hell Creek
    paleoContinent: 'Laramidia (Lowland River Basins)',
    formation: 'Hell Creek & Lance Formations',
    modernCountry: 'United States (Wyoming, Montana, North Dakota)',
    paleoHabitat: 'Cypress floodplains, palmetto meadows, and open angiosperm woodlands.',
    fossilSpecimens: 'YPM 1820 (Holotype), MOR 3027, "Big John" (largest complete skull)',
    thumbnail: '/src/assets/images/triceratops_life_portrait_1788623465816.jpg',
    lengthM: 9.0,
    massKg: 9000,
    notableFeatures: 'Solid bone parietal-squamosal neck frill (up to 2.5m wide), 1-meter brow horns, shearing dental battery containing 800+ replacement teeth.'
  },
  {
    speciesId: 'velociraptor',
    name: 'Velociraptor mongoliensis',
    commonName: 'Velociraptor',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 71,
    maxAgeMa: 75,
    peakAgeMa: 73,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Campanian)',
    paleoCoords: [41.2, 58.5],
    modernCoords: [44.2, 103.7], // Flaming Cliffs, Gobi Desert
    paleoContinent: 'Asian Landmass (Gobi Basin)',
    formation: 'Djadochta Formation',
    modernCountry: 'Mongolia (Omnogovi Province)',
    paleoHabitat: 'Semi-arid dune field deserts with seasonal ephemeral streams and oasis vegetation.',
    fossilSpecimens: 'AMNH 6515 (Holotype), MPC-D 100/25 ("Fighting Dinosaurs" locked with Protoceratops)',
    thumbnail: '/src/assets/images/velociraptor_life_portrait_1788623093448.jpg',
    lengthM: 2.07,
    massKg: 15,
    notableFeatures: 'Hypertrophied sickle claw on second toe for restraint, quill knobs on ulna proving pennaceous flight feathers, long stiffened bony tail rod.'
  },
  {
    speciesId: 'stegosaurus',
    name: 'Stegosaurus stenops',
    commonName: 'Stegosaurus',
    clade: 'Thyreophora',
    diet: 'Herbivore',
    minAgeMa: 150,
    maxAgeMa: 155,
    peakAgeMa: 152,
    period: 'Jurassic',
    epochStr: 'Late Jurassic (Kimmeridgian – Tithonian)',
    paleoCoords: [34.0, -48.0],
    modernCoords: [40.4, -107.5], // Morrison Formation, Colorado/Utah
    paleoContinent: 'Laurasia (Western North American Basin)',
    formation: 'Morrison Formation',
    modernCountry: 'United States (Colorado, Utah, Wyoming)',
    paleoHabitat: 'Semi-arid conifer-fern savannah with pronounced dry seasons and broad meandering floodplains.',
    fossilSpecimens: 'USNM 4934 ("Roadkill" specimen), NHMUK PV R36730 ("Sophie")',
    thumbnail: '/src/assets/images/stegosaurus_life_portrait_1788623126269.jpg',
    lengthM: 9.0,
    massKg: 4500,
    notableFeatures: 'Alternating osteoderm dorsal plates utilized for thermoregulation and visual display; four horizontal tail spines ("thagomizer").'
  },
  {
    speciesId: 'brachiosaurus',
    name: 'Brachiosaurus altithorax',
    commonName: 'Brachiosaurus',
    clade: 'Sauropodomorpha',
    diet: 'Herbivore',
    minAgeMa: 150,
    maxAgeMa: 154,
    peakAgeMa: 153,
    period: 'Jurassic',
    epochStr: 'Late Jurassic (Kimmeridgian – Tithonian)',
    paleoCoords: [33.5, -46.5],
    modernCoords: [39.1, -108.6], // Fruita / Grand Junction, Colorado
    paleoContinent: 'Laurasia (Morrison Basin)',
    formation: 'Morrison Formation',
    modernCountry: 'United States (Colorado, Utah, Wyoming)',
    paleoHabitat: 'Riparian galleries and high conifer canopy forests; capable of browsing tree ferns and araucarians at 13 meters height.',
    fossilSpecimens: 'FMNH P 25107 (Holotype discovered by Elmer Riggs, 1900)',
    thumbnail: '/src/assets/images/brachiosaurus_life_portrait_1788623140311.jpg',
    lengthM: 26.0,
    massKg: 46000,
    notableFeatures: 'Forelimbs significantly longer than hindlimbs, elevated shoulders, massive pneumatic vertebrae reducing skeleton weight.'
  },
  {
    speciesId: 'spinosaurus',
    name: 'Spinosaurus aegyptiacus',
    commonName: 'Spinosaurus',
    clade: 'Theropoda',
    diet: 'Piscivore',
    minAgeMa: 93,
    maxAgeMa: 99,
    peakAgeMa: 95,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Cenomanian)',
    paleoCoords: [8.5, 8.0],
    modernCoords: [31.2, -4.1], // Kem Kem Beds, Morocco
    paleoContinent: 'Gondwana (Northern African Delta)',
    formation: 'Kem Kem Beds & Bahariya Formation',
    modernCountry: 'Morocco & Egypt',
    paleoHabitat: 'Vast mangrove swamps, estuarine tidal channels, and massive river systems teeming with giant coelacanths, Onchopristis, and dipnoans.',
    fossilSpecimens: 'IPHG 1912 VIII 19 (Holotype, destroyed in 1944 Munich bombing), FSAC-KK 11888 (Neotype)',
    thumbnail: '/src/assets/images/spinosaurus_life_portrait_1788623111906.jpg',
    lengthM: 15.0,
    massKg: 7500,
    notableFeatures: 'Paddle-like finned tail with elongated neural spines, dense osteosclerotic bones for aquatic ballast, sensory neurovascular snout pits for aquatic prey.'
  },
  {
    speciesId: 'allosaurus',
    name: 'Allosaurus fragilis',
    commonName: 'Allosaurus',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 145,
    maxAgeMa: 155,
    peakAgeMa: 150,
    period: 'Jurassic',
    epochStr: 'Late Jurassic (Kimmeridgian – Tithonian)',
    paleoCoords: [34.5, -47.2],
    modernCoords: [39.3, -110.7], // Cleveland-Lloyd Dinosaur Quarry, Utah
    paleoContinent: 'Laurasia (Morrison Basin)',
    formation: 'Morrison Formation & Lourinhã Formation',
    modernCountry: 'United States & Portugal',
    paleoHabitat: 'Semi-arid floodplains and fern prairies dotted with conifer copses and waterholes.',
    fossilSpecimens: 'UUVP 6000 (Cleveland-Lloyd quarry holotype), MOR 693 ("Big Al")',
    thumbnail: '/src/assets/images/allosaurus_life_portrait_1788623205420.jpg',
    lengthM: 9.7,
    massKg: 2300,
    notableFeatures: 'Wide cranial gape mechanism functioning like a hatchet or shearing axe against large sauropod prey; prominent lacrimal crests above eyes.'
  },
  {
    speciesId: 'ankylosaurus',
    name: 'Ankylosaurus magniventris',
    commonName: 'Ankylosaurus',
    clade: 'Thyreophora',
    diet: 'Herbivore',
    minAgeMa: 66,
    maxAgeMa: 68,
    peakAgeMa: 67,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [47.0, -78.8],
    modernCoords: [47.4, -107.1], // Montana
    paleoContinent: 'Laramidia (Coastal Lowlands)',
    formation: 'Hell Creek Formation & Scollard Formation',
    modernCountry: 'United States & Canada',
    paleoHabitat: 'Lush sub-tropical wetlands, ferns, cycads, and low-growing ground cover.',
    fossilSpecimens: 'AMNH 5895 (Holotype found by Barnum Brown in 1906), CMN 8880 (complete skull)',
    thumbnail: '/src/assets/images/ankylosaurus_life_portrait_1788623191633.jpg',
    lengthM: 8.0,
    massKg: 6000,
    notableFeatures: 'Complete interlocking osteoderm carapace covering back, neck, and eyelids; massive terminal tail club of ossified bone and tendons capable of shattering bone.'
  },
  {
    speciesId: 'parasaurolophus',
    name: 'Parasaurolophus walkeri',
    commonName: 'Parasaurolophus',
    clade: 'Ornithopoda',
    diet: 'Herbivore',
    minAgeMa: 73,
    maxAgeMa: 76,
    peakAgeMa: 75,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Campanian)',
    paleoCoords: [50.2, -82.0],
    modernCoords: [50.7, -111.5], // Dinosaur Provincial Park, Alberta
    paleoContinent: 'Laramidia (Deltaic Plains)',
    formation: 'Dinosaur Park Formation & Kaiparowits Formation',
    modernCountry: 'Canada (Alberta) & United States (Utah, New Mexico)',
    paleoHabitat: 'River delta marshes, warm temperate coastal wetlands bordering the Western Interior Seaway.',
    fossilSpecimens: 'ROM 768 (Holotype with complete cranial crest), RAM 14000 ("Joe" baby specimen)',
    thumbnail: '/src/assets/images/parasaurolophus_life_portrait_1788623221744.jpg',
    lengthM: 9.5,
    massKg: 3500,
    notableFeatures: 'Hollow backward-curving tubular cranial crest (up to 1.8m) enclosing intricate nasal passages functioning as a low-frequency acoustic resonator (~30–100 Hz).'
  },
  {
    speciesId: 'diplodocus',
    name: 'Diplodocus carnegii',
    commonName: 'Diplodocus',
    clade: 'Sauropodomorpha',
    diet: 'Herbivore',
    minAgeMa: 152,
    maxAgeMa: 154,
    peakAgeMa: 153,
    period: 'Jurassic',
    epochStr: 'Late Jurassic (Kimmeridgian)',
    paleoCoords: [35.2, -45.8],
    modernCoords: [41.9, -106.0], // Sheep Creek, Wyoming
    paleoContinent: 'Laurasia (Morrison Basin)',
    formation: 'Morrison Formation',
    modernCountry: 'United States (Wyoming, Colorado, Utah)',
    paleoHabitat: 'Broad alluvial plains, riparian fern meadows, and horsetail marshes.',
    fossilSpecimens: 'CM 84 ("Dippy" cast in museums worldwide), USNM 10865',
    thumbnail: '/src/assets/images/diplodocus_life_portrait_1788623237371.jpg',
    lengthM: 26.0,
    massKg: 15000,
    notableFeatures: 'Extremely elongated whip-like tail with 80+ vertebrae capable of breaking sound barrier (supersonic crack), peg-like teeth for stripping fern foliage.'
  },
  {
    speciesId: 'carnotaurus',
    name: 'Carnotaurus sastrei',
    commonName: 'Carnotaurus',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 69,
    maxAgeMa: 72,
    peakAgeMa: 71,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [-40.0, -42.0],
    modernCoords: [-43.2, -67.8], // Chubut Province, Patagonia
    paleoContinent: 'South America (Patagonian Island)',
    formation: 'La Colonia Formation',
    modernCountry: 'Argentina',
    paleoHabitat: 'Coastal estuaries, tidal mudflats, and seasonally dry forests with conifer and araucarian stands.',
    fossilSpecimens: 'MACN-CH 894 (Holotype skeleton with extraordinary fossilized skin impressions)',
    thumbnail: '/src/assets/images/carnotaurus_life_portrait_1788623254095.jpg',
    lengthM: 8.0,
    massKg: 1800,
    notableFeatures: 'Thick bull-like frontal horns for ritual combat, vestigial four-fingered forelimbs, massive caudofemoralis muscle making it one of the fastest sprinting large theropods (up to 55 km/h).'
  },
  {
    speciesId: 'pachycephalosaurus',
    name: 'Pachycephalosaurus wyomingensis',
    commonName: 'Pachycephalosaurus',
    clade: 'Marginocephalia',
    diet: 'Herbivore',
    minAgeMa: 66,
    maxAgeMa: 70,
    peakAgeMa: 68,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [46.9, -79.5],
    modernCoords: [44.8, -104.2], // Wyoming/Montana
    paleoContinent: 'Laramidia (Floodplain Slopes)',
    formation: 'Hell Creek & Lance Formations',
    modernCountry: 'United States',
    paleoHabitat: 'Upland scrub, floodplain margins, and mixed conifer-angiosperm woodland.',
    fossilSpecimens: 'AMNH 1696 (Holotype skull dome), MPM 8111 (magnificent complete skull)',
    thumbnail: '/src/assets/images/pachycephalo_life_portrait_1788623269556.jpg',
    lengthM: 4.5,
    massKg: 450,
    notableFeatures: 'Extremely thickened dome-like skull roof (up to 25 cm of solid fibro-lamellar bone) surrounded by keratinous spikes, used for intra-specific head- or flank-butting.'
  },
  {
    speciesId: 'archaeopteryx',
    name: 'Archaeopteryx lithographica',
    commonName: 'Archaeopteryx',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 148,
    maxAgeMa: 150,
    peakAgeMa: 149,
    period: 'Jurassic',
    epochStr: 'Late Jurassic (Tithonian)',
    paleoCoords: [31.5, 12.0],
    modernCoords: [48.9, 11.0], // Solnhofen, Bavaria
    paleoContinent: 'European Tethys Archipelago',
    formation: 'Solnhofen Limestone',
    modernCountry: 'Germany',
    paleoHabitat: 'Arid scrubland islands surrounding hypersaline, anoxic coral reef lagoons in the shallow northern Tethys Ocean.',
    fossilSpecimens: 'London Specimen (NHMUK PV 37001), Berlin Specimen (MB.Av.100, the most iconic fossil in history)',
    thumbnail: '/src/assets/images/archaeopteryx_life_portrait_1788623302770.jpg',
    lengthM: 0.5,
    massKg: 0.8,
    notableFeatures: 'Transitional evolutionary milestone: toothed jaws, clawed fingers, and long bony reptilian tail paired with modern asymmetrical flight feathers and fused wishbone (furcula).'
  },
  {
    speciesId: 'dilophosaurus',
    name: 'Dilophosaurus wetherilli',
    commonName: 'Dilophosaurus',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 186,
    maxAgeMa: 193,
    peakAgeMa: 190,
    period: 'Jurassic',
    epochStr: 'Early Jurassic (Sinemurian – Pliensbachian)',
    paleoCoords: [18.5, -28.0],
    modernCoords: [36.0, -111.2], // Kayenta Formation, Navajo Nation, Arizona
    paleoContinent: 'Laurasia (Nascent Central Atlantic Rifting)',
    formation: 'Kayenta Formation',
    modernCountry: 'United States (Arizona)',
    paleoHabitat: 'River oasis corridors cutting through vast migrating eolian sand dune fields.',
    fossilSpecimens: 'UCMP 37302 (Holotype), UCMP 77270 (showing intact cranial crests)',
    thumbnail: '/src/assets/images/dilophosaurus_life_portrait_1788623286144.jpg',
    lengthM: 7.0,
    massKg: 400,
    notableFeatures: 'Pair of delicate, high semi-circular bony crests running along roof of skull for sexual display and species recognition; powerful grasping arms with sharp raptorial claws.'
  },
  {
    speciesId: 'therizinosaurus',
    name: 'Therizinosaurus cheloniformis',
    commonName: 'Therizinosaurus',
    clade: 'Theropoda',
    diet: 'Herbivore',
    minAgeMa: 68,
    maxAgeMa: 72,
    peakAgeMa: 70,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [42.8, 62.0],
    modernCoords: [43.6, 101.5], // Nemegt Basin, Gobi
    paleoContinent: 'Asia (Nemegt River Basin)',
    formation: 'Nemegt Formation',
    modernCountry: 'Mongolia',
    paleoHabitat: 'Vast braided river channels and riparian gallery forests nestled in an otherwise semi-arid inland continental basin.',
    fossilSpecimens: 'PIN 551-483 (Giant 1-meter claw unguals discovered by Evgeny Maleev, 1948)',
    thumbnail: '/src/assets/images/therizinosaurus_life_portrait_1788623318464.jpg',
    lengthM: 10.0,
    massKg: 5000,
    notableFeatures: 'Enormous 1-meter scythe-like ungual claws on hand for stripping tree vegetation, pot-bellied gut for fermenting plant matter, plumage of primitive filaments.'
  },
  {
    speciesId: 'microraptor',
    name: 'Microraptor gui',
    commonName: 'Microraptor',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 118,
    maxAgeMa: 122,
    peakAgeMa: 120,
    period: 'Cretaceous',
    epochStr: 'Early Cretaceous (Aptian)',
    paleoCoords: [41.0, 78.5],
    modernCoords: [41.5, 120.4], // Liaoning Province, China
    paleoContinent: 'Asia (Jehol Volcanic Lacustrine Basin)',
    formation: 'Jiufotang Formation',
    modernCountry: 'China (Liaoning)',
    paleoHabitat: 'Temperate volcanic mountain lakes surrounded by dense ginkgo, conifer, and cycad forests subject to periodic ash falls (Lagerstätte).',
    fossilSpecimens: 'IVPP V 13352 (Holotype displaying four-winged configuration), BMNHC PH881',
    thumbnail: '/src/assets/images/microraptor_life_portrait_1788623364774.jpg',
    lengthM: 0.8,
    massKg: 1.0,
    notableFeatures: 'Four-winged aerodynamic glider with flight feathers on both forewings and hindlegs; melanosome chemical analysis proves iridescent glossy black plumage like a raven.'
  },
  {
    speciesId: 'pteranodon',
    name: 'Pteranodon longiceps',
    commonName: 'Pteranodon',
    clade: 'Pterosauria',
    diet: 'Piscivore',
    minAgeMa: 84,
    maxAgeMa: 88,
    peakAgeMa: 86,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Coniacian – Santonian)',
    paleoCoords: [38.2, -72.0],
    modernCoords: [39.0, -99.8], // Niobrara Chalk, Kansas
    paleoContinent: 'Western Interior Seaway (Pelagic Waters)',
    formation: 'Niobrara Chalk Formation',
    modernCountry: 'United States (Kansas, Nebraska)',
    paleoHabitat: 'Open pelagic epicontinental sea waters hundreds of kilometers from nearest shores; dynamic ocean soaring.',
    fossilSpecimens: 'YPM 1177 (Holotype discovered by Othniel Charles Marsh, 1870)',
    thumbnail: '/src/assets/images/pteranodon_life_portrait_1788623349249.jpg',
    lengthM: 3.0,
    massKg: 35,
    notableFeatures: 'Toothless dagger-shaped beak, 7-meter wingspan supported by hyper-extended fourth digit, backward-pointing cranial crest for flight stabilization.'
  },
  {
    speciesId: 'mosasaurus',
    name: 'Mosasaurus hoffmannii',
    commonName: 'Mosasaurus',
    clade: 'Mosasauroidea',
    diet: 'Carnivore',
    minAgeMa: 66,
    maxAgeMa: 70,
    peakAgeMa: 68,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Maastrichtian)',
    paleoCoords: [35.5, 14.5],
    modernCoords: [50.8, 5.7], // Maastricht, Netherlands
    paleoContinent: 'European Chalk Seaway & Atlantic Margins',
    formation: 'Maastricht Formation',
    modernCountry: 'Netherlands, Belgium, & North America',
    paleoHabitat: 'Warm coastal shallow seas, coral reefs, and open pelagic waters apex predator.',
    fossilSpecimens: 'MNHN AC 9648 ("Grand Animal de Maestricht" captured by French revolutionary army)',
    thumbnail: '/src/assets/images/mosasaurus_life_portrait_1788623333581.jpg',
    lengthM: 17.0,
    massKg: 14000,
    notableFeatures: 'Marine squamate with paddle flippers, two-lobed shark-like hypocercal tail fluke, intramandibular jaw joint and pterygoid palate teeth to prevent prey escape.'
  },
  {
    speciesId: 'coelophysis',
    name: 'Coelophysis bauri',
    commonName: 'Coelophysis',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 205,
    maxAgeMa: 220,
    peakAgeMa: 215,
    period: 'Triassic',
    epochStr: 'Late Triassic (Norian)',
    paleoCoords: [12.0, -14.0],
    modernCoords: [36.3, -106.4], // Ghost Ranch, New Mexico
    paleoContinent: 'Pangaea (Equatorial Arid Interior)',
    formation: 'Chinle Formation (Rock Point Member)',
    modernCountry: 'United States (New Mexico)',
    paleoHabitat: 'Semi-arid floodplains subject to monsoonal flash-flooding, dotted with giant conifers and horsetails.',
    fossilSpecimens: 'AMNH 7224, Ghost Ranch bonebed containing hundreds of articulated skeletons',
    thumbnail: '/src/assets/images/coelophysis_life_portrait_1788623413500.jpg',
    lengthM: 3.0,
    massKg: 20,
    notableFeatures: 'Extremely gracile hollow-boned early theropod, forward-facing stereoscopic eyes, furcula (wishbone), flexible S-curved neck for catching agile lizards and archosaurs.'
  },
  {
    speciesId: 'plateosaurus',
    name: 'Plateosaurus trossingensis',
    commonName: 'Plateosaurus',
    clade: 'Sauropodomorpha',
    diet: 'Herbivore',
    minAgeMa: 204,
    maxAgeMa: 214,
    peakAgeMa: 210,
    period: 'Triassic',
    epochStr: 'Late Triassic (Norian)',
    paleoCoords: [28.0, 16.0],
    modernCoords: [48.1, 8.6], // Trossingen, Germany
    paleoContinent: 'Pangaea (Central European Lowlands)',
    formation: 'Löwenstein / Trossingen Formation',
    modernCountry: 'Germany, Switzerland, & France',
    paleoHabitat: 'Seasonal arid scrub and mudflats periodically inundated by braided rivers; mud-trapping death assemblages.',
    fossilSpecimens: 'SMNS 13200 (Trossingen holotype), over 100 skeletons catalogued in European museums',
    thumbnail: '/src/assets/images/plateosaurus_life_portrait_1788623429815.jpg',
    lengthM: 8.0,
    massKg: 4000,
    notableFeatures: 'Obligate bipedal early prosauropod, large curved thumb claw for grasping vegetation or defense, flexible long neck accessing tree canopies up to 4m.'
  },
  {
    speciesId: 'giganotosaurus',
    name: 'Giganotosaurus carolinii',
    commonName: 'Giganotosaurus',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 96,
    maxAgeMa: 98,
    peakAgeMa: 97,
    period: 'Cretaceous',
    epochStr: 'Late Cretaceous (Cenomanian)',
    paleoCoords: [-35.0, -38.0],
    modernCoords: [-39.3, -69.2], // Neuquén Province, Argentina
    paleoContinent: 'Gondwana (South American Island)',
    formation: 'Candeleros Formation',
    modernCountry: 'Argentina (Patagonia)',
    paleoHabitat: 'Semi-arid floodplain crisscrossed by sandy braided river channels and open fern-conifer parklands.',
    fossilSpecimens: 'MMCh-PV 95 (70% complete holotype discovered by Rubén Carolini in 1993)',
    thumbnail: '/src/assets/images/giganotosaurus_life_portrait_1788623382387.jpg',
    lengthM: 13.2,
    massKg: 8500,
    notableFeatures: 'Colossal carcharodontosaurid apex predator, 1.8-meter skull, flattened blade-like teeth optimized for slicing deep flesh wounds into giant titanosaur sauropods.'
  },
  {
    speciesId: 'deinonychus',
    name: 'Deinonychus antirrhopus',
    commonName: 'Deinonychus',
    clade: 'Theropoda',
    diet: 'Carnivore',
    minAgeMa: 108,
    maxAgeMa: 115,
    peakAgeMa: 110,
    period: 'Cretaceous',
    epochStr: 'Early Cretaceous (Aptian – Albian)',
    paleoCoords: [42.0, -66.0],
    modernCoords: [44.9, -108.5], // Cloverly Formation, Montana
    paleoContinent: 'Laurasia (Western North America)',
    formation: 'Cloverly Formation & Antlers Formation',
    modernCountry: 'United States (Montana, Wyoming, Oklahoma)',
    paleoHabitat: 'Tropical to subtropical lowland floodplains, swamp forests, and lakes.',
    fossilSpecimens: 'YPM 5205 (Holotype discovered by John Ostrom, 1964 sparking the Dinosaur Renaissance)',
    thumbnail: '/src/assets/images/deinonychus_life_portrait_1788623397602.jpg',
    lengthM: 3.4,
    massKg: 73,
    notableFeatures: 'Iconic 13-cm hyperextensible sickle claw on second toe, ossified rod-stiffened balancing tail; the definitive fossil that proved birds evolved directly from theropod dinosaurs.'
  }
];
