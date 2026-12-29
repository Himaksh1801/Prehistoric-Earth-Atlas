import { GeologicalPeriod, Continent } from '../types';

export interface FossilDiscoverySite {
  id: string;
  siteName: string;
  formation: string;
  locality: string;
  country: string;
  continent: Continent;
  coordinates: [number, number]; // [lat, lng]
  geologicalPeriod: GeologicalPeriod;
  epoch: string;
  geologicalStage: string;
  ageMa: number; // Millions of years ago (for precise timeline scrubber)
  ageRange: string;
  rockType: string;
  taphonomy: string;
  primaryDinosaurId: string;
  associatedSpecies: string[];
  discoveryYear: number;
  discoverer: string;
  historicExpedition: string;
  holotypeSpecimen: string;
  paleoLatitude: string;
  paleoContinent: 'Laurasia' | 'Gondwana' | 'Pangea';
  description: string;
  isLagerstatte: boolean;
  notableFinds: string[];
}

export const FOSSIL_DISCOVERIES: FossilDiscoverySite[] = [
  // 1. Hell Creek Formation - Tyrannosaurus rex
  {
    id: 'hell-creek-trex',
    siteName: 'Hell Creek Badlands',
    formation: 'Hell Creek Formation',
    locality: 'Garfield County & Jordan, Montana',
    country: 'United States',
    continent: 'North America',
    coordinates: [47.5, -106.6],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 66.8,
    ageRange: '68–66 Ma',
    rockType: 'Fluvial channel sandstones, floodplain siltstones, lignite coals',
    taphonomy: 'Rapid burial by sediment-choked meandering river overbank floods bordering the Western Interior Seaway.',
    primaryDinosaurId: 'tyrannosaurus-rex',
    associatedSpecies: ['Tyrannosaurus rex', 'Triceratops horridus', 'Ankylosaurus magniventris', 'Edmontosaurus annectens', 'Pachycephalosaurus wyomingensis'],
    discoveryYear: 1902,
    discoverer: 'Barnum Brown ("Mr. Bones")',
    historicExpedition: 'American Museum of Natural History (AMNH) 1902 Expedition',
    holotypeSpecimen: 'CM 9380 (formerly AMNH 973) / Sue (FMNH PR 2081)',
    paleoLatitude: '52° N (Subtropical warm-temperate delta)',
    paleoContinent: 'Laurasia',
    description: 'The premier terminal Cretaceous fossil bed on Earth, recording the final two million years of dinosaur dominance directly below the iridium-laced K-Pg asteroid impact layer.',
    isLagerstatte: false,
    notableFinds: ['FMNH PR 2081 "Sue" (90% complete)', 'BHI 3033 "Stan"', 'Duelling Dinosaurs fossil block', 'Skin impression patches']
  },

  // 2. Lance Formation - Triceratops horridus
  {
    id: 'lance-formation-triceratops',
    siteName: 'Buck Creek & Lance Creek Beds',
    formation: 'Lance Formation',
    locality: 'Niobrara County, Wyoming',
    country: 'United States',
    continent: 'North America',
    coordinates: [43.3, -104.5],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 67.2,
    ageRange: '69–66 Ma',
    rockType: 'Yellowish-grey crossbedded sandstones and dark shale',
    taphonomy: 'Overbank flooding in low-gradient coastal estuaries and subtropical marshlands.',
    primaryDinosaurId: 'triceratops-horridus',
    associatedSpecies: ['Triceratops horridus', 'Tyrannosaurus rex', 'Torosaurus latus', 'Pachycephalosaurus', 'Struthiomimus'],
    discoveryYear: 1887,
    discoverer: 'John Bell Hatcher & Othniel Charles Marsh',
    historicExpedition: 'Yale Peabody Museum expeditions during the "Bone Wars"',
    holotypeSpecimen: 'YPM 1820 (Holotype skull collected by Hatcher)',
    paleoLatitude: '48° N (Warm humid coastal plain)',
    paleoContinent: 'Laurasia',
    description: 'John Bell Hatcher famously unearthed over 30 gigantic Triceratops skulls from these rugged Wyoming ravines, resolving Marsh’s early misidentification of horns as giant extinct bison.',
    isLagerstatte: false,
    notableFinds: ['"Lane" skin-mummified Triceratops', 'Over 40 massive ceratopsian skulls', 'Intact horn core sheaths']
  },

  // 3. Djadokhta Formation - Velociraptor mongoliensis
  {
    id: 'flaming-cliffs-velociraptor',
    siteName: 'Flaming Cliffs (Bayanzag)',
    formation: 'Djadokhta Formation',
    locality: 'Ömnögovi Province, Gobi Desert',
    country: 'Mongolia',
    continent: 'Asia',
    coordinates: [44.15, 103.7],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Campanian',
    ageMa: 73.0,
    ageRange: '75–71 Ma',
    rockType: 'Reddish eolian sandstone cliffs and caliche paleosols',
    taphonomy: 'Catastrophic collapse of water-saturated giant barchan sand dunes during severe monsoon rainstorms, entombing animals in life postures.',
    primaryDinosaurId: 'velociraptor-mongoliensis',
    associatedSpecies: ['Velociraptor mongoliensis', 'Protoceratops andrewsi', 'Oviraptor philoceratops', 'Pinacosaurus', 'Shuvuuia deserti'],
    discoveryYear: 1923,
    discoverer: 'Peter Kaisen & Roy Chapman Andrews',
    historicExpedition: 'Central Asiatic Expeditions of the American Museum of Natural History',
    holotypeSpecimen: 'AMNH 6515 (Complete crushed skull and sickle foot claw)',
    paleoLatitude: '42° N (Semi-arid dune basin with oasis pools)',
    paleoContinent: 'Laurasia',
    description: 'Site of the historic 1923 expedition with Dodge touring cars, famous for proving dinosaurs laid eggs and finding the legendary "Fighting Dinosaurs" locked in death combat.',
    isLagerstatte: true,
    notableFinds: ['GIN 100/25 "Fighting Dinosaurs" (Velociraptor clawing Protoceratops)', 'First scientific dinosaur nests and eggs', 'Quill knobs on ulna']
  },

  // 4. Morrison Formation - Stegosaurus stenops
  {
    id: 'morrison-garden-park-stego',
    siteName: 'Garden Park Paleontological Area',
    formation: 'Morrison Formation',
    locality: 'Cañon City, Fremont County, Colorado',
    country: 'United States',
    continent: 'North America',
    coordinates: [38.55, -105.23],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Kimmeridgian to Tithonian',
    ageMa: 153.0,
    ageRange: '155–150 Ma',
    rockType: 'Variegated mudstone, fluvial sandstone, volcanic ash bentonite beds',
    taphonomy: 'Seasonal drought riverbed waterhole concentrations followed by sudden monsoon flash flood burials.',
    primaryDinosaurId: 'stegosaurus-stenops',
    associatedSpecies: ['Stegosaurus stenops', 'Allosaurus fragilis', 'Camarasaurus supremus', 'Ceratosaurus nasicornis', 'Apatosaurus'],
    discoveryYear: 1877,
    discoverer: 'Marshall P. Felch & Othniel Charles Marsh',
    historicExpedition: 'Bone Wars competitive field collection funded by O.C. Marsh',
    holotypeSpecimen: 'USNM 4934 ("The Roadkill Specimen" - complete articulated skeleton)',
    paleoLatitude: '34° N (Arid savanna with perennial braided streams)',
    paleoContinent: 'Laurasia',
    description: 'The benchmark Morrison outcrop where Marsh described Stegosaurus armatus and S. stenops, yielding the quintessential thagomizer tail spikes and double row of dorsal plates.',
    isLagerstatte: false,
    notableFinds: ['USNM 4934 articulated holotype', 'Complete plate series in original dermal alignment', 'Throat armor ossicles']
  },

  // 5. Morrison Formation - Brachiosaurus altithorax
  {
    id: 'morrison-grand-river-brachio',
    siteName: 'Riggs Quarry 13 (Fruita & Grand Junction)',
    formation: 'Morrison Formation (Brushy Basin Member)',
    locality: 'Mesa County, Western Colorado',
    country: 'United States',
    continent: 'North America',
    coordinates: [39.15, -108.7],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Tithonian',
    ageMa: 152.0,
    ageRange: '154–150 Ma',
    rockType: 'Greenish-grey bentonitic claystones and channel sandstone',
    taphonomy: 'Massive crevasse-splay floodplain mud deposition encasing immense sauropod limbs.',
    primaryDinosaurId: 'brachiosaurus-altithorax',
    associatedSpecies: ['Brachiosaurus altithorax', 'Diplodocus', 'Dryosaurus', 'Allosaurus'],
    discoveryYear: 1900,
    discoverer: 'Elmer S. Riggs',
    historicExpedition: 'Field Columbian Museum (now Field Museum of Chicago) Expedition',
    holotypeSpecimen: 'FMNH P 25107 (Humerus, femur, sacrum, and dorsal vertebrae)',
    paleoLatitude: '35° N (Semi-arid seasonal floodplain)',
    paleoContinent: 'Laurasia',
    description: 'Elmer Riggs identified the astonishing proportions of Brachiosaurus: longer forelimbs than hindlimbs, naming it "arm lizard" as the largest known land animal of the early 20th century.',
    isLagerstatte: false,
    notableFinds: ['2.04-meter humerus', 'Gigantic intact sacrum with pneumatic pleurocoels']
  },

  // 6. Bahariya Oasis & Kem Kem - Spinosaurus aegyptiacus
  {
    id: 'kem-kem-spinosaurus',
    siteName: 'Kem Kem Beds & Bahariya Oasis',
    formation: 'Kem Kem Group & Bahariya Formation',
    locality: 'Erfoud & Taouz (Morocco) / Western Desert (Egypt)',
    country: 'Morocco',
    continent: 'Africa',
    coordinates: [31.1, -4.0],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Cenomanian',
    ageMa: 97.0,
    ageRange: '100–93 Ma',
    rockType: 'Cross-stratified red sandstone, mangrove estuarine silts',
    taphonomy: 'Massive tropical delta and tidal channel burials rich in predatory crocodyliforms and giant fish.',
    primaryDinosaurId: 'spinosaurus-aegyptiacus',
    associatedSpecies: ['Spinosaurus aegyptiacus', 'Carcharodontosaurus saharicus', 'Rebbachisaurus garasbae', 'Onchopristis numidus'],
    discoveryYear: 1912,
    discoverer: 'Ernst Freiherr Stromer von Reichenbach (1912) & Nizar Ibrahim (2014–2020)',
    historicExpedition: 'Royal Bavarian Academy of Sciences (1912) & National Geographic Kem Kem Expeditions',
    holotypeSpecimen: 'IPHG 1912 VIII 19 (Destroyed in 1944 Munich bombing) / FSAC-KK 11888 (Neotype)',
    paleoLatitude: '8° N (Equatorial trans-Saharan mangrove river system)',
    paleoContinent: 'Gondwana',
    description: 'Originally documented by Ernst Stromer, the unique sail-backed giant had its holotype destroyed in WWII. In 2014 and 2020, Nizar Ibrahim discovered the semi-aquatic paddle tail in Morocco.',
    isLagerstatte: false,
    notableFinds: ['FSAC-KK 11888 paddle-like caudal fin vertebrae', 'Dense osteosclerotic diving bones', 'Conical fish-gripping teeth']
  },

  // 7. Hell Creek Formation - Ankylosaurus magniventris
  {
    id: 'hell-creek-ankylosaurus',
    siteName: 'Seven Mile Creek Quarry',
    formation: 'Hell Creek Formation',
    locality: 'Dawson County, Montana',
    country: 'United States',
    continent: 'North America',
    coordinates: [47.1, -105.1],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 66.5,
    ageRange: '68–66 Ma',
    rockType: 'Poorly consolidated fluvial sandstone and mudstone',
    taphonomy: 'Riparian mudstone burial preventing scavengers from disarticulating the heavy fused dermal carapace.',
    primaryDinosaurId: 'ankylosaurus-magniventris',
    associatedSpecies: ['Ankylosaurus magniventris', 'Tyrannosaurus rex', 'Thescelosaurus neglectus', 'Triceratops'],
    discoveryYear: 1906,
    discoverer: 'Barnum Brown',
    historicExpedition: 'American Museum of Natural History Expedition of 1906',
    holotypeSpecimen: 'AMNH 5895 (Upper skull, vertebrae, ribs, dermal armor plates)',
    paleoLatitude: '51° N (Coastal floodplains)',
    paleoContinent: 'Laurasia',
    description: 'Barnum Brown named Ankylosaurus ("fused lizard") for the extreme osteoderm co-ossification of its skull bones and armored plates that resisted bone-crushing T. rex bites.',
    isLagerstatte: false,
    notableFinds: ['Complete heavy tail club vertebrae and knob', 'Triangular squamosal head horns', 'Fused orbital armor rings']
  },

  // 8. Cleveland-Lloyd Dinosaur Quarry - Allosaurus fragilis
  {
    id: 'cleveland-lloyd-allosaurus',
    siteName: 'Cleveland-Lloyd Dinosaur Quarry',
    formation: 'Morrison Formation (Brushy Basin Member)',
    locality: 'Emery County, Utah',
    country: 'United States',
    continent: 'North America',
    coordinates: [39.32, -110.69],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Kimmeridgian',
    ageMa: 150.0,
    ageRange: '155–145 Ma',
    rockType: 'Dense calcareous mudstone (lacustrine pond deposits)',
    taphonomy: 'Deadly mud-trap / predator trap around a drying seasonal oxbow waterhole where dying dinosaurs attracted dozens of scavenging carnivores.',
    primaryDinosaurId: 'allosaurus-fragilis',
    associatedSpecies: ['Allosaurus fragilis', 'Ceratosaurus', 'Torvosaurus tanneri', 'Stegosaurus', 'Barosaurus'],
    discoveryYear: 1877,
    discoverer: 'William H. Reed (1877) & William Lee Stokes (1939)',
    historicExpedition: 'University of Utah Paleontological Excavations',
    holotypeSpecimen: 'UUVP quarry series (Over 12,000 bones, 75% belonging to Allosaurus)',
    paleoLatitude: '33° N (Seasonal semi-arid wetland)',
    paleoContinent: 'Laurasia',
    description: 'The densest Jurassic theropod bonebed ever excavated, yielding over 46 individual Allosaurus skeletons of all ontogenetic ages ranging from juveniles to 10-meter adults.',
    isLagerstatte: false,
    notableFinds: ['UUVP 6000 complete skull with lacrimal crests', 'Juvenile allosaur limb series', 'Healed battle trauma rib fractures']
  },

  // 9. Dinosaur Provincial Park - Parasaurolophus walkeri
  {
    id: 'dinosaur-park-parasaurolophus',
    siteName: 'Sand Creek Quarry (Dinosaur Provincial Park)',
    formation: 'Dinosaur Park Formation (Belly River Group)',
    locality: 'Red Deer River Valley, Alberta',
    country: 'Canada',
    continent: 'North America',
    coordinates: [50.75, -111.5],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Campanian',
    ageMa: 75.5,
    ageRange: '76.5–74.8 Ma',
    rockType: 'Meandering channel sandstones, organic overbank splay shales',
    taphonomy: 'Deltaic flood burial near the western coastline of the Western Interior Seaway.',
    primaryDinosaurId: 'parasaurolophus-walkeri',
    associatedSpecies: ['Parasaurolophus walkeri', 'Corythosaurus casuarius', 'Centrosaurus apertus', 'Gorgosaurus libratus', 'Styracosaurus'],
    discoveryYear: 1920,
    discoverer: 'William A. Parks & University of Toronto field crew',
    historicExpedition: 'Royal Ontario Museum Geological Field Expedition',
    holotypeSpecimen: 'ROM 768 (Exceptional skeleton with 1.8-meter tubular cranial crest)',
    paleoLatitude: '58° N (Coastal lowland temperate rainforest)',
    paleoContinent: 'Laurasia',
    description: 'Unearthed along the steep ravines of the Red Deer River badlands, revealing the astonishing hollow resonating chamber crest used for acoustic booming vocalizations.',
    isLagerstatte: false,
    notableFinds: ['ROM 768 complete crest with internal U-shaped nasal loops', 'Pebbled skin impressions along the dorsal flank']
  },

  // 10. Sheep Creek & Bone Cabin - Diplodocus carnegii
  {
    id: 'sheep-creek-diplodocus',
    siteName: 'Sheep Creek Quarry (Bone Cabin)',
    formation: 'Morrison Formation',
    locality: 'Albany County, Wyoming',
    country: 'United States',
    continent: 'North America',
    coordinates: [41.87, -106.0],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Kimmeridgian',
    ageMa: 153.5,
    ageRange: '154–152 Ma',
    rockType: 'Siliceous mudstone and crossbedded braided-stream sandstones',
    taphonomy: 'Channel bar burial in expansive semi-arid floodplain basins.',
    primaryDinosaurId: 'diplodocus-carnegii',
    associatedSpecies: ['Diplodocus carnegii', 'Apatosaurus louisae', 'Camarasaurus lentus', 'Allosaurus'],
    discoveryYear: 1899,
    discoverer: 'Jacob Wortman, Arthur Coggeshall & Andrew Carnegie',
    historicExpedition: 'Carnegie Museum of Natural History Expedition',
    holotypeSpecimen: 'CM 84 / CM 94 ("Dippy")',
    paleoLatitude: '36° N (Warm seasonal flood basin)',
    paleoContinent: 'Laurasia',
    description: 'Industrialist Andrew Carnegie funded the excavation and commissioned 10 bronze/plaster casts gifted to kings and museums worldwide, making Diplodocus an international icon.',
    isLagerstatte: false,
    notableFinds: ['27-meter articulated skeleton', 'Whiplash tail with 80+ vertebrae', 'Pencil-like peg teeth']
  },

  // 11. La Colonia Formation - Carnotaurus sastrei
  {
    id: 'la-colonia-carnotaurus',
    siteName: 'Pocho Sastre Farm (Baja de Moreno)',
    formation: 'La Colonia Formation',
    locality: 'Telsen Department, Chubut Province, Patagonia',
    country: 'Argentina',
    continent: 'South America',
    coordinates: [-43.0, -67.5],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Campanian to Maastrichtian',
    ageMa: 71.0,
    ageRange: '72–69 Ma',
    rockType: 'Estuarine claystones, fine silts, tidal channel sandstones',
    taphonomy: 'Rapid burial in calm coastal lagoon mudstone with zero wave action, preserving continuous skin impressions.',
    primaryDinosaurId: 'carnotaurus-sastrei',
    associatedSpecies: ['Carnotaurus sastrei', 'Plesiohadros', 'Titanosaurs', 'Patagopteryx'],
    discoveryYear: 1984,
    discoverer: 'José Bonaparte & Ángel Sastre',
    historicExpedition: 'Museo Argentino de Ciencias Naturales 1984 Patagonia Expedition',
    holotypeSpecimen: 'MACN-CH 894 (Articulated skeleton with skull, bull horns, and skin impressions)',
    paleoLatitude: '49° S (Cool-temperate coastal estuary)',
    paleoContinent: 'Gondwana',
    description: 'José Bonaparte stunned the world with this apex South American abelisaurid possessing thick brow horns, vestigial four-fingered forelimbs, and non-overlapping scaly armor.',
    isLagerstatte: true,
    notableFinds: ['Direct dermal impressions of large feature scales', 'Intact skull with 15-cm pointed frontal horns', 'Vestigial forelimbs lacking wrist bones']
  },

  // 12. Lance Creek - Pachycephalosaurus wyomingensis
  {
    id: 'lance-pachycephalosaurus',
    siteName: 'Lance Creek Badlands',
    formation: 'Lance Formation',
    locality: 'Niobrara County, Wyoming',
    country: 'United States',
    continent: 'North America',
    coordinates: [43.15, -104.35],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 66.3,
    ageRange: '68–66 Ma',
    rockType: 'Stream channel quartz sandstones and fine floodplain siltstones',
    taphonomy: 'Durable 25-centimeter thick solid bone dome survived heavy stream abrasion after disarticulation.',
    primaryDinosaurId: 'pachycephalosaurus-wyomingensis',
    associatedSpecies: ['Pachycephalosaurus wyomingensis', 'Tyrannosaurus rex', 'Triceratops', 'Ankylosaurus'],
    discoveryYear: 1938,
    discoverer: 'William Winkley & Charles W. Gilmore',
    historicExpedition: 'Smithsonian Institution National Museum of Natural History Expedition',
    holotypeSpecimen: 'USNM 12031 (Magnificent intact cranial dome)',
    paleoLatitude: '48° N (Subtropical lowland floodplain)',
    paleoContinent: 'Laurasia',
    description: 'The dome-headed dinosaur whose 25 cm (9.8 in) solid skull roof featured radiating collagen fibers capable of withstanding high-impact intra-species flank-butting.',
    isLagerstatte: false,
    notableFinds: ['USNM 12031 heavy calvarium with occipital knobs', 'Healed dome lesion cavities matching head-butting trauma']
  },

  // 13. Solnhofen Plattenkalk - Archaeopteryx lithographica
  {
    id: 'solnhofen-archaeopteryx',
    siteName: 'Langenaltheim & Eichstätt Quarries',
    formation: 'Solnhofen Limestone Formation',
    locality: 'Altmühl Valley, Bavaria',
    country: 'Germany',
    continent: 'Europe',
    coordinates: [48.9, 11.0],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Tithonian',
    ageMa: 150.8,
    ageRange: '152–148 Ma',
    rockType: 'Plattenkalk (ultra-fine microcrystalline lithographic limestone)',
    taphonomy: 'Anoxic, hypersaline stagnant lagoon seafloor devoid of scavengers and bacteria; preserved microscopic feather vaning and delicate wishbone.',
    primaryDinosaurId: 'archaeopteryx-lithographica',
    associatedSpecies: ['Archaeopteryx lithographica', 'Compsognathus longipes', 'Rhamphorhynchus', 'Pterodactylus'],
    discoveryYear: 1861,
    discoverer: 'Hermann von Meyer & Dr. Karl Häberlein',
    historicExpedition: 'Lithographic slate quarrying operations in Bavaria',
    holotypeSpecimen: 'BMNH 37001 ("London Specimen") / HMN 1880 ("Berlin Specimen")',
    paleoLatitude: '28° N (Tropical archipelago in the Tethys Ocean)',
    paleoContinent: 'Laurasia',
    description: 'Discovered only two years after Charles Darwin published On the Origin of Species, serving as the quintessential "missing link" uniting avian and theropod dinosaur anatomy.',
    isLagerstatte: true,
    notableFinds: ['"Berlin Specimen" (HMN 1880) with fully splayed feather plumage', 'Asymmetric aerodynamic flight flight feathers', 'Bony theropod tail with 23 vertebrae']
  },

  // 14. Kayenta Formation - Dilophosaurus wetherilli
  {
    id: 'kayenta-dilophosaurus',
    siteName: 'Ward Terrace & Moenkopi Wash',
    formation: 'Kayenta Formation (Glen Canyon Group)',
    locality: 'Navajo Nation, Coconino County, Arizona',
    country: 'United States',
    continent: 'North America',
    coordinates: [35.9, -111.4],
    geologicalPeriod: 'Jurassic',
    epoch: 'Early Jurassic',
    geologicalStage: 'Sinemurian to Pliensbachian',
    ageMa: 188.0,
    ageRange: '193–183 Ma',
    rockType: 'Reddish-brown siltstones, crossbedded channel sandstones',
    taphonomy: 'Flash floods through semi-arid seasonal washes burying apex predators near spring waterways.',
    primaryDinosaurId: 'dilophosaurus-wetherilli',
    associatedSpecies: ['Dilophosaurus wetherilli', 'Scutellosaurus lawleri', 'Sarahsaurus aurifontanalis', 'Megapnosaurus'],
    discoveryYear: 1940,
    discoverer: 'Jesse Williams (Navajo tracker) & Samuel P. Welles',
    historicExpedition: 'University of California Museum of Paleontology (UCMP) 1942 Expedition',
    holotypeSpecimen: 'UCMP 37302 & UCMP 77270 (Complete skull with paired cranial crests)',
    paleoLatitude: '18° N (Tropical to subtropical seasonal wash)',
    paleoContinent: 'Laurasia',
    description: 'Revealed a large 7-meter Early Jurassic predator with dual thin, paper-plate cranial crests used for visual courtship display rather than the fictional venom/frill in pop culture.',
    isLagerstatte: false,
    notableFinds: ['UCMP 77270 paired crest skull', 'Healed fibula and radius fractures', 'Resting trace trackways with hand prints']
  },

  // 15. Nemegt Basin - Therizinosaurus cheloniformis
  {
    id: 'nemegt-therizinosaurus',
    siteName: 'Nemegt Basin Badlands',
    formation: 'Nemegt Formation',
    locality: 'Ömnögovi Province, Gobi Desert',
    country: 'Mongolia',
    continent: 'Asia',
    coordinates: [43.5, 101.0],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 70.0,
    ageRange: '71–68 Ma',
    rockType: 'Light-brown mudstones and channel sandstones',
    taphonomy: 'Braided river flood plain entombment under humid subtropical river valley forests.',
    primaryDinosaurId: 'therizinosaurus-cheloniformis',
    associatedSpecies: ['Therizinosaurus cheloniformis', 'Deinocheirus mirificus', 'Tarbosaurus bataar', 'Saurolophus angustirostris'],
    discoveryYear: 1948,
    discoverer: 'Evgeny Maleev & Joint Soviet-Mongolian Paleontological Expeditions',
    historicExpedition: 'USSR Academy of Sciences Mongolian Expeditions led by Ivan Efremov',
    holotypeSpecimen: 'PIN 551-483 (Massive 1-meter ungual hand claws)',
    paleoLatitude: '45° N (Lush river valley basin)',
    paleoContinent: 'Laurasia',
    description: 'Originally thought to belong to a giant extinct diving sea turtle, subsequent finds revealed a colossal 10-meter herbivorous theropod with 1-meter scythe claws for foliage harvesting.',
    isLagerstatte: false,
    notableFinds: ['1-meter scythe claw unguals', 'Gigantic arm and pectoral girdle', 'Flared pelvis for fermenting digestive gut']
  },

  // 16. Yixian & Jiufotang Formations - Microraptor gui
  {
    id: 'liaoning-microraptor',
    siteName: 'Sihetun & Chaoyang Fossil Beds',
    formation: 'Jiufotang & Yixian Formations (Jehol Biota)',
    locality: 'Liaoning Province',
    country: 'China',
    continent: 'Asia',
    coordinates: [41.5, 120.5],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Early Cretaceous',
    geologicalStage: 'Aptian',
    ageMa: 120.0,
    ageRange: '125–118 Ma',
    rockType: 'Laminated tuffaceous shales and volcanic ash beds (Lagerstätte)',
    taphonomy: 'Pyroclastic volcanic ash density currents (prehistoric Pompeii) suffocating and entombing animals in deep crater lakes.',
    primaryDinosaurId: 'microraptor-gui',
    associatedSpecies: ['Microraptor gui', 'Sinosauropteryx prima', 'Confuciusornis', 'Dilong paradoxus', 'Psittacosaurus'],
    discoveryYear: 2000,
    discoverer: 'Xu Xing, Zhou Zhonghe & Wang Xiaolin',
    historicExpedition: 'Institute of Vertebrate Paleontology and Paleoanthropology (IVPP) Field Projects',
    holotypeSpecimen: 'IVPP V13352 (Articulated skeleton with four feathered wings)',
    paleoLatitude: '44° N (Montane temperate conifer-ginkgo forest with lakes)',
    paleoContinent: 'Laurasia',
    description: 'A revolutionary four-winged dromaeosaurid with iridescent black melanosomes that used both forewing and hindwing flight surfaces for biplane gliding between Mesozoic trees.',
    isLagerstatte: true,
    notableFinds: ['Four aerodynamic wings with preserved pennaceous feathers', 'Melanosome analysis demonstrating crow-like iridescence', 'Fish and mammal bones in stomach cavity']
  },

  // 17. Niobrara Formation - Pteranodon longiceps
  {
    id: 'niobrara-pteranodon',
    siteName: 'Smoky Hill Chalk Member',
    formation: 'Niobrara Formation',
    locality: 'Logan & Gove Counties, Western Kansas',
    country: 'United States',
    continent: 'North America',
    coordinates: [38.8, -100.9],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Coniacian to Campanian',
    ageMa: 85.0,
    ageRange: '87–82 Ma',
    rockType: 'Pure marine pelagic chalk formed from coccolithophore blooms',
    taphonomy: 'Dead pterosaurs fell into quiet open-ocean waters hundreds of miles from shore, settling onto soft carbonate ooze without wave disruption.',
    primaryDinosaurId: 'pteranodon-longiceps',
    associatedSpecies: ['Pteranodon longiceps', 'Mosasaurus', 'Elasmosaurus', 'Tylosaurus proriger', 'Hesperornis regalis'],
    discoveryYear: 1870,
    discoverer: 'Othniel Charles Marsh & Buffalo Bill Cody (scout)',
    historicExpedition: 'Yale College Scientific Expedition of 1870',
    holotypeSpecimen: 'YPM 1177 (Wings and skull elements) / YPM 2594',
    paleoLatitude: '38° N (Warm inland epeiric sea)',
    paleoContinent: 'Laurasia',
    description: 'The iconic 7-meter toothless flying reptile that soared over the Western Interior Seaway, riding thermal ocean updrafts to dip-feed on schooling prehistoric fish.',
    isLagerstatte: false,
    notableFinds: ['YPM 1177 toothless scissor jaw', '1.2-meter backward cranial crest of male specimens', 'Ultra-thin pneumatic hollow wing bones']
  },

  // 18. Maastrichtian Chalk - Mosasaurus hoffmannii
  {
    id: 'maastricht-mosasaurus',
    siteName: 'Sint-Pietersberg Chalk Quarries',
    formation: 'Maastricht Formation',
    locality: 'Maastricht, Limburg',
    country: 'Netherlands',
    continent: 'Europe',
    coordinates: [50.84, 5.68],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Maastrichtian',
    ageMa: 67.0,
    ageRange: '70–66 Ma',
    rockType: 'Yellowish bioclastic marine limestone (Chalk of Maastricht)',
    taphonomy: 'Shallow subtropical epicontinental sea floor burial with rich ammonite and echinoid faunas.',
    primaryDinosaurId: 'mosasaurus-hoffmannii',
    associatedSpecies: ['Mosasaurus hoffmannii', 'Prognathodon', 'Carinodens', 'Allopleuron (Sea turtle)'],
    discoveryYear: 1764,
    discoverer: 'Lieutenant Jean Baptiste Drouin & Dr. Johann Leonard Hoffmann',
    historicExpedition: 'Underground subterranean limestone quarrying near Mount Saint Peter',
    holotypeSpecimen: 'MNHN AC 9648 ("Grand Animal de Maestricht" captured by French Revolutionary forces in 1794)',
    paleoLatitude: '35° N (Warm shallow European archipelago sea)',
    paleoContinent: 'Laurasia',
    description: 'Georges Cuvier studied this skull to prove for the first time in scientific history that animal species could become entirely extinct, founding the field of comparative paleontology.',
    isLagerstatte: false,
    notableFinds: ['MNHN AC 9648 massive 1.5-meter skull', 'Pterygoid palate teeth for swallowing prey whole', 'Biconcave paddle vertebrae']
  },

  // 19. Chinle Formation - Coelophysis bauri
  {
    id: 'ghost-ranch-coelophysis',
    siteName: 'Ghost Ranch Bone Quarry',
    formation: 'Chinle Formation (Rock Point Member)',
    locality: 'Rio Arriba County, New Mexico',
    country: 'United States',
    continent: 'North America',
    coordinates: [36.33, -106.47],
    geologicalPeriod: 'Triassic',
    epoch: 'Late Triassic',
    geologicalStage: 'Norian to Rhaetian',
    ageMa: 210.0,
    ageRange: '220–205 Ma',
    rockType: 'Reddish-brown siltstone and fine-grained channel sandstone',
    taphonomy: 'Sudden high-velocity flash flood in a monsoonal river channel burying an entire aggregated herd together in life orientation.',
    primaryDinosaurId: 'coelophysis-bauri',
    associatedSpecies: ['Coelophysis bauri', 'Postosuchus kirkpatricki', 'Vancleavea', 'Desmatosuchus'],
    discoveryYear: 1881,
    discoverer: 'David Baldwin (1881) & Edwin H. Colbert (1947 bonebed)',
    historicExpedition: 'American Museum of Natural History 1947 Expedition',
    holotypeSpecimen: 'AMNH 2701 to 2708 (Over 1,000 intact skeletons entombed together)',
    paleoLatitude: '12° N (Monsoonal semi-arid Pangean basin)',
    paleoContinent: 'Pangea',
    description: 'Ghost Ranch represents one of the greatest paleontological bonanzas on Earth: hundreds of lightweight, hollow-boned Triassic theropods buried together in a single catastrophic event.',
    isLagerstatte: true,
    notableFinds: ['Hundreds of intact articulated skeletons', 'Original furcula (wishbone) preservation', 'Juvenile skeletons in visceral cavities (proven to be crocodylomorph prey, not cannibalism)']
  },

  // 20. Trossingen Formation - Plateosaurus trossingensis
  {
    id: 'trossingen-plateosaurus',
    siteName: 'Trossingen Quarry & Halberstadt',
    formation: 'Trossingen Formation (Löwenstein Formation)',
    locality: 'Baden-Württemberg, Swabia',
    country: 'Germany',
    continent: 'Europe',
    coordinates: [48.08, 8.64],
    geologicalPeriod: 'Triassic',
    epoch: 'Late Triassic',
    geologicalStage: 'Norian',
    ageMa: 212.0,
    ageRange: '214–204 Ma',
    rockType: 'Reddish mudstones ("Knollenmergel") and calcareous nodules',
    taphonomy: 'Mud-miring along drying waterholes where heavy bipedal sauropodomorphs sank into deep sticky clays and became entrapped.',
    primaryDinosaurId: 'plateosaurus-trossingensis',
    associatedSpecies: ['Plateosaurus trossingensis', 'Liliensternus liliensterni', 'Proganochelys quenstedti (Early turtle)'],
    discoveryYear: 1834,
    discoverer: 'Johann Friedrich Engelhardt (1834) & Friedrich von Huene (1911–1932)',
    historicExpedition: 'University of Tübingen excavations under Friedrich von Huene',
    holotypeSpecimen: 'SMNS 13200 & GPIT skeleton series',
    paleoLatitude: '22° N (Arid seasonal scrubland with mud playas)',
    paleoContinent: 'Pangea',
    description: 'The quintessential "prosauropod" whose bonebeds demonstrated that early dinosaurs exhibited developmental plasticity—variable adult sizes depending on food availability.',
    isLagerstatte: false,
    notableFinds: ['Over 100 articulated adult and sub-adult skeletons', 'Articulated grasping hands with enlarged curved thumb claw', 'Histological bone thin sections']
  },

  // 21. Candeleros Formation - Giganotosaurus carolinii
  {
    id: 'candeleros-giganotosaurus',
    siteName: 'Villa El Chocón Badlands',
    formation: 'Candeleros Formation (Río Limay Subgroup)',
    locality: 'Neuquén Province, Northern Patagonia',
    country: 'Argentina',
    continent: 'South America',
    coordinates: [-39.27, -68.78],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Cenomanian',
    ageMa: 97.5,
    ageRange: '98–96 Ma',
    rockType: 'Coarse purple and red fluvial braided-river sandstones',
    taphonomy: 'High-energy river channel deposit burying massive carcharodontosaurid bones alongside giant titanosaur carcasses.',
    primaryDinosaurId: 'giganotosaurus-carolinii',
    associatedSpecies: ['Giganotosaurus carolinii', 'Andesaurus delgadoi', 'Ekrixinatosaurus', 'Buitreraptor'],
    discoveryYear: 1993,
    discoverer: 'Rubén Carolini (Amateur fossil hunter)',
    historicExpedition: 'Museo Paleontológico Ernesto Bachmann excavation led by Rodolfo Coria & Leonardo Salgado',
    holotypeSpecimen: 'MUCPv-Ch1 (70% complete skeleton with 1.6-meter skull)',
    paleoLatitude: '42° S (Warm semi-arid floodplain with braided streams)',
    paleoContinent: 'Gondwana',
    description: 'Discovered by dune buggy enthusiast Rubén Carolini, this southern hemisphere leviathan surpassed T. rex in physical skull length, proving apex carcharodontosaurids ruled Gondwana.',
    isLagerstatte: false,
    notableFinds: ['MUCPv-Ch1 1.6-meter skull', '1.43-meter femur', 'Serrated 20-centimeter steak-knife blade teeth']
  },

  // 22. Cloverly Formation - Deinonychus antirrhopus
  {
    id: 'cloverly-deinonychus',
    siteName: 'Cloverly Formation Outcrops',
    formation: 'Cloverly Formation (Himes Member)',
    locality: 'Carbon County & Bighorn Basin, Montana',
    country: 'United States',
    continent: 'North America',
    coordinates: [45.1, -108.9],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Early Cretaceous',
    geologicalStage: 'Aptian to Albian',
    ageMa: 112.0,
    ageRange: '115–108 Ma',
    rockType: 'Variegated claystone and channel-fill chert conglomerates',
    taphonomy: 'Associated quarry of multiple Deinonychus individuals alongside a single Tenontosaurus carcass, indicating pack hunting or mobbing behavior.',
    primaryDinosaurId: 'deinonychus-antirrhopus',
    associatedSpecies: ['Deinonychus antirrhopus', 'Tenontosaurus tilletti', 'Sauropelta edwardsorum', 'Acrocanthosaurus'],
    discoveryYear: 1964,
    discoverer: 'John Ostrom',
    historicExpedition: 'Yale Peabody Museum 1964 Montana Expedition',
    holotypeSpecimen: 'YPM 5205 (Left foot with hyperextensible sickle claw) & YPM 5210',
    paleoLatitude: '45° N (Subtropical river floodplains and swamps)',
    paleoContinent: 'Laurasia',
    description: 'The fossil discovery that sparked the "Dinosaur Renaissance" in 1969. John Ostrom showed this agile, warm-blooded predator shared bird-like wrist bones, launching the bird-dinosaur link.',
    isLagerstatte: false,
    notableFinds: ['13-centimeter sickle raptor killing claw', 'Stiffened ossified rod tail sheath', 'Semilunate carpal wrist bone identical to birds']
  },

  // 23. Ischigualasto Formation - Herrerasaurus ischigualastensis (Triassic Dawn)
  {
    id: 'ischigualasto-herrerasaurus',
    siteName: 'Ischigualasto Provincial Park (Valley of the Moon)',
    formation: 'Ischigualasto Formation',
    locality: 'San Juan Province, Northwest Argentina',
    country: 'Argentina',
    continent: 'South America',
    coordinates: [-30.15, -67.85],
    geologicalPeriod: 'Triassic',
    epoch: 'Late Triassic',
    geologicalStage: 'Carnian',
    ageMa: 231.4,
    ageRange: '232–228 Ma',
    rockType: 'Fluvial tuffaceous sandstone and volcanic ash layers (Argon-Argon dated)',
    taphonomy: 'Volcanically active river floodplain where early predatory dinosaurs were preserved alongside dominant rhynchosaurs and cynodonts.',
    primaryDinosaurId: 'coelophysis-bauri', // related early theropod
    associatedSpecies: ['Herrerasaurus ischigualastensis', 'Eoraptor lunensis', 'Sanjuansaurus', 'Hyperodapedon'],
    discoveryYear: 1958,
    discoverer: 'Victorino Herrera (Local goat rancher) & Osvaldo Reig',
    historicExpedition: 'Universidad Nacional de Tucumán & Paul Sereno 1988 Expedition',
    holotypeSpecimen: 'MLP 61-VIII-2-2 / PVSJ 404 (Complete skull with sliding lower jaw joint)',
    paleoLatitude: '45° S (Seasonally wet-dry rift valley basin)',
    paleoContinent: 'Pangea',
    description: 'A UNESCO World Heritage site and the most pristine window into the dawn of the dinosaurs (~231 Ma), where dinosaurs constituted only 6% of the animal kingdom.',
    isLagerstatte: true,
    notableFinds: ['PVSJ 404 articulated skull with flexible intramandibular joint', 'Eoraptor skull and complete postcranial skeleton']
  },

  // 24. Hanson Formation - Cryolophosaurus ellioti (Antarctic Jurassic)
  {
    id: 'transantarctic-cryolophosaurus',
    siteName: 'Mount Kirkpatrick (Transantarctic Mountains)',
    formation: 'Hanson Formation',
    locality: 'Queen Alexandra Range, Central Transantarctic Mountains',
    country: 'Antarctica',
    continent: 'Antarctica',
    coordinates: [-84.33, 166.42],
    geologicalPeriod: 'Jurassic',
    epoch: 'Early Jurassic',
    geologicalStage: 'Pliensbachian',
    ageMa: 191.0,
    ageRange: '194–188 Ma',
    rockType: 'Siliciclastic tuffaceous sandstone and volcanic siltstone at 4,000m altitude',
    taphonomy: 'Alluvial river plain entombment within temperate polar forests.',
    primaryDinosaurId: 'dilophosaurus-wetherilli', // related crested early theropod
    associatedSpecies: ['Cryolophosaurus ellioti ("Elvisaurus")', 'Glacialisaurus hammeri (Sauropodomorph)', 'Basal pterosaurs'],
    discoveryYear: 1991,
    discoverer: 'David Elliot & William R. Hammer',
    historicExpedition: 'National Science Foundation (NSF) Antarctic expeditions using jackhammers and rock saws',
    holotypeSpecimen: 'FMNH PR 1821 (Skull with Spanish-comb transverse crest and articulated skeleton)',
    paleoLatitude: '75° S (Cool temperate polar forest with dark polar winters)',
    paleoContinent: 'Gondwana',
    description: 'Excavated 4,000 meters above sea level in sub-zero blizzard winds near the South Pole, proving dinosaurs thrived in ice-free temperate polar rainforests during the Early Jurassic.',
    isLagerstatte: false,
    notableFinds: ['Unique Spanish-comb head crest', 'Braincase endocast showing keen stereoscopic vision']
  },

  // 25. Clearwater Formation - Borealopelta markmitchelli (Mummy of the Mine)
  {
    id: 'clearwater-borealopelta-mummy',
    siteName: 'Millennium Mine (Oil Sands)',
    formation: 'Clearwater Formation (Wabiskaw Member)',
    locality: 'Fort McMurray, Northern Alberta',
    country: 'Canada',
    continent: 'North America',
    coordinates: [56.73, -111.38],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Early Cretaceous',
    geologicalStage: 'Albian',
    ageMa: 112.0,
    ageRange: '113–110 Ma',
    rockType: 'Marine glauconitic sandstone and siderite concretion',
    taphonomy: 'Dinosaur washed out to sea in a storm, bloated and floated upside down, then sank into anoxic ocean mud where heavy iron carbonate concreted around it within days.',
    primaryDinosaurId: 'ankylosaurus-magniventris', // armored relative
    associatedSpecies: ['Borealopelta markmitchelli', 'Ichthyosaurs', 'Plesiosaurs'],
    discoveryYear: 2011,
    discoverer: 'Shawn Funk (Excavator operator) & Mark Mitchell (Preparator)',
    historicExpedition: 'Royal Tyrrell Museum Emergency Salvage Operation',
    holotypeSpecimen: 'TMP 2011.033.0001 (Complete 3D armored nodosaur mummy with skin and keratin)',
    paleoLatitude: '60° N (Boreal open marine seaway)',
    paleoContinent: 'Laurasia',
    description: 'Widely considered the most pristinely preserved dinosaur fossil ever found on Earth: a 3D statue preserved with intact keratin horn sheaths, countershaded reddish-brown camouflage pigments, and its final meal in the stomach.',
    isLagerstatte: true,
    notableFinds: ['3D armor plates with intact black keratin horn sheaths', 'Pheomelanin pigment proving reddish-brown camouflage', 'Preserved cololite stomach contents showing fern preferences']
  },

  // 26. Tendaguru Formation - Giraffatitan brancai
  {
    id: 'tendaguru-giraffatitan',
    siteName: 'Tendaguru Hill Quarries',
    formation: 'Tendaguru Formation',
    locality: 'Lindi District, Southeastern Tanzania',
    country: 'Tanzania',
    continent: 'Africa',
    coordinates: [-9.83, 39.33],
    geologicalPeriod: 'Jurassic',
    epoch: 'Late Jurassic',
    geologicalStage: 'Kimmeridgian to Tithonian',
    ageMa: 152.0,
    ageRange: '155–145 Ma',
    rockType: 'Grey calcareous marls, sandstone, and estuarine tidal silts',
    taphonomy: 'Tidal channel and coastal mudflat entombment during monsoon flood events.',
    primaryDinosaurId: 'brachiosaurus-altithorax', // sister brachiosaurid
    associatedSpecies: ['Giraffatitan brancai', 'Kentrosaurus aethiopicus', 'Dicraeosaurus hansemanni', 'Elaphrosaurus bambergi'],
    discoveryYear: 1906,
    discoverer: 'Bernhard Sattler (1906) & Werner Janensch (1909–1913)',
    historicExpedition: 'German Tendaguru Expeditions with 500 local African porters carrying 250 tons of bones to the coast',
    holotypeSpecimen: 'HMN SII (Mount on display at Museum für Naturkunde Berlin - tallest mounted dinosaur skeleton in the world at 13.27 m)',
    paleoLatitude: '25° S (Subtropical coastal lagoon on Gondwanan shore)',
    paleoContinent: 'Gondwana',
    description: 'The monumental German expedition that shipped 250 metric tons of dinosaur bones back to Berlin, creating the world’s tallest mounted skeleton in the Museum für Naturkunde.',
    isLagerstatte: false,
    notableFinds: ['13.27-meter tall mounted skeleton (HMN SII)', 'Complete Kentrosaurus paired spiked shoulder spines', 'Articulated braincase showing tiny 150g brain']
  },

  // 27. Winton Formation - Australovenator wintonensis
  {
    id: 'winton-australovenator',
    siteName: 'Matilda Site ("Banjo & Matilda")',
    formation: 'Winton Formation',
    locality: 'Elderslie Station, Winton, Central Western Queensland',
    country: 'Australia',
    continent: 'Oceania',
    coordinates: [-22.38, 143.05],
    geologicalPeriod: 'Cretaceous',
    epoch: 'Late Cretaceous',
    geologicalStage: 'Cenomanian',
    ageMa: 95.0,
    ageRange: '98–93 Ma',
    rockType: 'Fine-grained fluvial sandstone, siltstone, and lignitic shale',
    taphonomy: 'Dead oxbow lake (billabong) mud burial preserving meat-eater alongside giant sauropod carcass.',
    primaryDinosaurId: 'carnotaurus-sastrei', // southern apex predator
    associatedSpecies: ['Australovenator wintonensis ("Banjo")', 'Diamantinasaurus matildae ("Matilda")', 'Savannasaurus elliottorum'],
    discoveryYear: 2006,
    discoverer: 'David Elliott & Australian Age of Dinosaurs Museum team',
    historicExpedition: 'Australian Age of Dinosaurs excavation in the Queensland outback',
    holotypeSpecimen: 'AODL 603 (Complete forearm with wicked raptorial hand claws, legs, and jaw)',
    paleoLatitude: '62° S (Cool temperate polar floodplain near south polar circle)',
    paleoContinent: 'Gondwana',
    description: 'Nicknamed "Banjo" after Banjo Paterson, this cheetah-like megaraptorid used gigantic 20 cm hand claws to disembowel prey across the ancient cool austral floodplains.',
    isLagerstatte: false,
    notableFinds: ['Enormous switchblade-like ungual claws on fingers I and II', 'Pneumatic hollow leg bones built for high-speed sprinting']
  }
];

// Helper functions for filtering and querying fossil sites
export function getFossilSitesByPeriod(period: GeologicalPeriod | 'All'): FossilDiscoverySite[] {
  if (period === 'All') return FOSSIL_DISCOVERIES;
  return FOSSIL_DISCOVERIES.filter((site) => site.geologicalPeriod === period);
}

export function getFossilSitesBySpecies(dinoId: string | 'All'): FossilDiscoverySite[] {
  if (dinoId === 'All') return FOSSIL_DISCOVERIES;
  return FOSSIL_DISCOVERIES.filter(
    (site) =>
      site.primaryDinosaurId === dinoId ||
      site.associatedSpecies.some((s) => s.toLowerCase().includes(dinoId.toLowerCase().replace(/-/g, ' ')))
  );
}

export function getFossilSitesByAgeMa(maxMa: number, minMa: number): FossilDiscoverySite[] {
  return FOSSIL_DISCOVERIES.filter((site) => site.ageMa >= minMa && site.ageMa <= maxMa);
}

export function getFossilSitesByDiscoveryYear(maxYear: number): FossilDiscoverySite[] {
  return FOSSIL_DISCOVERIES.filter((site) => site.discoveryYear <= maxYear);
}
