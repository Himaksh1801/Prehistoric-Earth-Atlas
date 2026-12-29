export interface EpochDetail {
  name: string;
  timespan: string;
  keyEvents: string[];
  characteristicFlora: string;
  representativeFauna: string[];
}

export interface PeriodInfo {
  id: 'Triassic' | 'Jurassic' | 'Cretaceous';
  name: string;
  startMya: number;
  endMya: number;
  durationMya: number;
  colorHex: string;
  tagline: string;
  climate: string;
  atmosphere: string;
  geography: string;
  overview: string;
  epochs: EpochDetail[];
  majorMilestones: string[];
  dinosaurIds: string[];
}

export const GEOLOGICAL_PERIODS: PeriodInfo[] = [
  {
    id: 'Triassic',
    name: 'Triassic Period',
    startMya: 251.9,
    endMya: 201.3,
    durationMya: 50.6,
    colorHex: '#a855f7',
    tagline: 'Dawn of the Archosaurs & The First Dinosaurs',
    climate: 'Hot, arid, and seasonal interior monsoons; polar ice caps were absent.',
    atmosphere: 'O₂ levels ~15% (lower than modern 21%), CO₂ levels high (~1,200–2,000 ppm).',
    geography: 'Single supercontinent Pangaea centered on the equator, surrounded by the global Panthalassa Ocean.',
    overview: 'Rising from the ashes of the catastrophic Permian–Triassic extinction ("The Great Dying"), the Triassic witnessed the evolutionary radiation of archosaurs, culminating in the appearance of the first true dinosaurs in the Late Triassic (~233 MYA) alongside crocodylomorphs and pterosaurs.',
    epochs: [
      {
        name: 'Early Triassic (Induan–Olenekian)',
        timespan: '251.9 – 247.2 MYA',
        keyEvents: ['Biosphere recovery following the Great Dying', 'Lystrosaurus disaster taxa dominate terrestrial ecosystems'],
        characteristicFlora: 'Pteridophytes, lichens, Pleuromeia quillworts',
        representativeFauna: ['Lystrosaurus', 'Proterosuchus', 'Early cynodonts'],
      },
      {
        name: 'Middle Triassic (Anisian–Ladinian)',
        timespan: '247.2 – 237.0 MYA',
        keyEvents: ['Diversification of archosaurian reptiles', 'First stem-dinosaur dinosauromorphs emerge (Lagerpetidae, Silesauridae)'],
        characteristicFlora: 'Cycadophytes, seed ferns (Dicroidium), early conifers',
        representativeFauna: ['Marasuchus', 'Ticinosuchus', 'Early ichthyosaurs'],
      },
      {
        name: 'Late Triassic (Carnian–Rhaetian)',
        timespan: '237.0 – 201.3 MYA',
        keyEvents: ['Carnian Pluvial Episode: intense global humidity fosters dinosaur expansion', 'Earliest true dinosaurs emerge in western Gondwana (Ischigualasto)'],
        characteristicFlora: 'Extensive conifer forests, Ginkgoales, giant equisetalean horsetails',
        representativeFauna: ['Herrerasaurus', 'Eoraptor', 'Coelophysis', 'Plateosaurus'],
      },
    ],
    majorMilestones: [
      'Origin of Dinosaurs (~233 MYA in South America)',
      'Origin of Pterosaurs (first active vertebrate flight)',
      'Origin of early Mammaliaformes (~210 MYA)',
      'End-Triassic Extinction (CAMP basalt volcanism clears competitors)',
    ],
    dinosaurIds: ['coelophysis-bauri', 'plateosaurus-trossingensis'],
  },
  {
    id: 'Jurassic',
    name: 'Jurassic Period',
    startMya: 201.3,
    endMya: 145.0,
    durationMya: 56.3,
    colorHex: '#3b82f6',
    tagline: 'The Age of Giants & The Evolution of Avian Flight',
    climate: 'Warm, equable, and humid; expanding inland shallow seas softened global temperatures.',
    atmosphere: 'O₂ levels rising to ~19%, CO₂ ~1,500 ppm, lush vegetation flourishing.',
    geography: 'Pangaea fractures into northern Laurasia and southern Gondwana, opening the young Central Atlantic.',
    overview: 'Following the extinction of competing pseudosuchian reptiles, dinosaurs achieved complete terrestrial dominance. Sauropods grew to immense lengths, plated stegosaurs roamed conifer savannas, allosauroids ruled the apex carnivore niche, and small theropods evolved feathered wings.',
    epochs: [
      {
        name: 'Early Jurassic (Hettangian–Toarcian)',
        timespan: '201.3 – 174.1 MYA',
        keyEvents: ['Dinosaurs achieve ecological dominance', 'Early sauropodomorphs and crested theropods radiate'],
        characteristicFlora: 'Extensive Araucaria conifer forests, Bennettitales, Osmundaceae ferns',
        representativeFauna: ['Dilophosaurus', 'Scelidosaurus', 'Heterodontosaurus'],
      },
      {
        name: 'Middle Jurassic (Aalenian–Callovian)',
        timespan: '174.1 – 163.5 MYA',
        keyEvents: ['Appearance of true neosauropods and stegosaurs', 'Early megalosauroids diversify'],
        characteristicFlora: 'Cycads, ginkgoes, tree ferns, podocarps',
        representativeFauna: ['Megalosaurus', 'Shunosaurus', 'Pliosaurus'],
      },
      {
        name: 'Late Jurassic (Oxfordian–Tithonian)',
        timespan: '163.5 – 145.0 MYA',
        keyEvents: ['Morrison and Tendaguru mega-herbivore golden age', 'First known avialan Archaeopteryx in Solnhofen lagoons'],
        characteristicFlora: 'Conifer-dominated woodlands, ginkgo groves, cycads',
        representativeFauna: ['Allosaurus', 'Brachiosaurus', 'Stegosaurus', 'Diplodocus', 'Archaeopteryx'],
      },
    ],
    majorMilestones: [
      'Evolution of extreme sauropod gigantism (diplodocids and macronarians)',
      'Development of sophisticated osteoderm armor (stegosaurian plates & thagomizers)',
      'Transition from non-avian theropods to early avialans (Archaeopteryx, ~150 MYA)',
      'Proliferation of giant marine pliosaurs and ammonite reefs',
    ],
    dinosaurIds: ['allosaurus-fragilis', 'stegosaurus-stenops', 'brachiosaurus-altithorax', 'diplodocus-carnegii', 'archaeopteryx-lithographica', 'dilophosaurus-wetherilli'],
  },
  {
    id: 'Cretaceous',
    name: 'Cretaceous Period',
    startMya: 145.0,
    endMya: 66.0,
    durationMya: 79.0,
    colorHex: '#10b981',
    tagline: 'Peak Diversity, Flowering Plants & The Asteroid Impact',
    climate: 'Hyper-greenhouse super-warm climate, highest global sea levels, ice-free poles.',
    atmosphere: 'O₂ levels reached 23% (higher than modern), creating rich biological productivity.',
    geography: 'Continents drifted toward modern positions; the Western Interior Seaway bisected North America.',
    overview: 'The longest and most biodiverse period of the Mesozoic. Flowering plants (angiosperms) revolutionized terrestrial ecosystems, sparking an explosion in pollinating insects and specialized herbivorous dinosaurs: horned ceratopsians, duck-billed hadrosaurs, and armored ankylosaurs, hunted by apex tyrannosaurs and abelisaurs.',
    epochs: [
      {
        name: 'Early Cretaceous (Berriasian–Albian)',
        timespan: '145.0 – 100.5 MYA',
        keyEvents: ['The Angiosperm Revolution: first flowering plants appear and rapidly radiate', 'Feathered theropods thrive in Jehol Biota'],
        characteristicFlora: 'Early flowering magnoliids, water lilies, cycads, conifers',
        representativeFauna: ['Deinonychus', 'Microraptor', 'Iguanodon', 'Borealopelta'],
      },
      {
        name: 'Middle Cretaceous (Cenomanian–Turonian)',
        timespan: '100.5 – 89.8 MYA',
        keyEvents: ['Global Cretaceous Thermal Maximum with sea surface temperatures exceeding 35°C', 'Gigantic predators in Africa and South America'],
        characteristicFlora: 'Broadleaf angiosperm forests expanding into mid-latitudes',
        representativeFauna: ['Spinosaurus', 'Giganotosaurus', 'Argentinosaurus', 'Carcharodontosaurus'],
      },
      {
        name: 'Late Cretaceous (Coniacian–Maastrichtian)',
        timespan: '89.8 – 66.0 MYA',
        keyEvents: ['Golden age of Hell Creek and Djadokhta faunas', 'Chicxulub asteroid impact terminates non-avian dinosaurs'],
        characteristicFlora: 'Modern hardwood forests: oaks, laurels, sycamores, palms',
        representativeFauna: ['Tyrannosaurus rex', 'Triceratops', 'Velociraptor', 'Ankylosaurus', 'Parasaurolophus'],
      },
    ],
    majorMilestones: [
      'The Angiosperm Radiation (Origin of flowering plants & modern fruits)',
      'Radiation of advanced dromaeosaurids, hadrosaurids, and ceratopsids',
      'Evolution of apex marine predators (Mosasauridae)',
      'The Chicxulub 10-km bolide impact (K–Pg Mass Extinction at 66.04 MYA)',
    ],
    dinosaurIds: ['tyrannosaurus-rex', 'triceratops-horridus', 'velociraptor-mongoliensis', 'spinosaurus-aegyptiacus', 'ankylosaurus-magniventris', 'parasaurolophus-walkeri', 'carnotaurus-sastrei', 'pachycephalosaurus-wyomingensis', 'therizinosaurus-cheloniformis', 'microraptor-gui', 'pteranodon-longiceps', 'mosasaurus-hoffmannii', 'giganotosaurus-carolinii', 'deinonychus-antirrhopus'],
  },
];

export const DEEP_TIME_STATS = {
  earthAgeYears: 4540000000,
  dinosaurReignYears: 165000000, // 231 to 66 mya
  humanHistoryYears: 300000, // Homo sapiens
  recordedCivilizationYears: 6000,
  dinosaurShareOfEarthPct: 3.63,
  humanShareOfEarthPct: 0.0066,
  civilizationShareOfEarthPct: 0.00013,
};
