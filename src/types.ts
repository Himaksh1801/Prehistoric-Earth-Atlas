export type GeologicalPeriod = 'Triassic' | 'Jurassic' | 'Cretaceous';

export type DietType = 'Carnivore' | 'Herbivore' | 'Omnivore' | 'Piscivore';

export type DinosaurClassification = 
  | 'Theropoda' 
  | 'Sauropodomorpha' 
  | 'Ornithischia' 
  | 'Thyreophora' 
  | 'Marginocephalia' 
  | 'Ornithopoda' 
  | 'Pterosauria' 
  | 'Mosasauroidea';

export type Continent = 
  | 'North America' 
  | 'South America' 
  | 'Europe' 
  | 'Asia' 
  | 'Africa' 
  | 'Oceania' 
  | 'Antarctica';

export type EvidenceStatus = 'FACT' | 'EVIDENCE' | 'ESTIMATE' | 'HYPOTHESIS';

export interface ScientificClassification {
  kingdom: string;
  phylum: string;
  clade: string;
  order: string;
  suborder?: string;
  clade2?: string;
  family: string;
  genus: string;
  species: string;
}

export interface ScientificSource {
  title: string;
  authors: string;
  year: number;
  publicationOrMuseum: string;
  doiOrUrl?: string;
}

export interface ScientificAssertion {
  statement: string;
  status: EvidenceStatus;
  explanation: string;
}

export interface Dinosaur {
  id: string;
  name: string;
  commonName: string;
  pronunciation?: string;
  meaning?: string;
  period: GeologicalPeriod;
  epoch: string; // e.g. "Late Cretaceous"
  age: string; // e.g. "68–66 million years ago"
  diet: DietType;
  length: number; // meters
  height: number; // meters
  mass: number; // kilograms
  continents: Continent[];
  locations: string[];
  formations: string[];
  classification: ScientificClassification;
  majorGroup: DinosaurClassification;
  categoryTag: 'Carnivores' | 'Herbivores' | 'Omnivores' | 'Flying reptiles' | 'Marine reptiles' | 'Early dinosaurs' | 'Late dinosaurs' | 'Newly discovered species';
  heroImage: string;
  thumbnail: string;
  fallbackColor?: string;
  silhouetteSvg?: string;
  model: string;
  featured: boolean;
  discoveryYear: number;
  discoverer: string;
  typeSpecimen: string;
  typeMuseum: string;
  anatomicalFrames?: AnatomicalSlideFrame[];
  description: {
    overview: string;
    physicalCharacteristics: string;
    behavior: string;
    huntingAndDiet: string;
    socialStructure: string;
    growthAndOntogeny: string;
    habitatAndPaleoecology: string;
    extinctionOrFate: string;
  };
  scientificAssertions: ScientificAssertion[];
  sources: ScientificSource[];
}

export type AnatomyLayerType = 'life' | 'muscles' | 'skeleton' | 'fossil' | 'veins' | 'xray';

export interface AnatomicalHotspot {
  id: string;
  x: number; // percentage horizontal (0 - 100)
  y: number; // percentage vertical (0 - 100)
  name: string;
  latinTerm?: string;
  category: 'muscle' | 'bone' | 'vessel' | 'organ' | 'fossil' | 'biomechanic';
  description: string;
  evidenceLevel?: EvidenceStatus;
  biomechanicalRole?: string;
}

export interface AnatomicalSlideFrame {
  id: AnatomyLayerType;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  imageUrl: string;
  accentColor: string;
  scientificHighlights: string[];
  hotspots: AnatomicalHotspot[];
}

export interface FossilSpecimen {
  id: string;
  specimenNumber: string;
  commonName: string;
  species: string;
  discoveryLocation: string;
  continent: Continent;
  formation: string;
  museumCollection: string;
  geologicalAge: string;
  period: GeologicalPeriod;
  discoveryYear: number;
  discoverer: string;
  imageUrl: string;
  description: string;
  completeness: string;
  significance: string;
}

export interface FossilMapLocation {
  id: string;
  name: string;
  region: string;
  country: string;
  continent: Continent;
  coordinates: [number, number]; // [lat, lng]
  formations: string[];
  geologicalPeriod: string;
  majorDiscoveries: string[];
  importantSpecimens: string[];
  description: string;
  environment: string;
}

export interface DiscoveryStory {
  id: string;
  title: string;
  subtitle: string;
  dinosaurName: string;
  discoveryDate: string;
  discoverer: string;
  location: string;
  formation: string;
  specimenInfo: string;
  heroImage: string;
  readTime: string;
  historicalSignificance: string;
  narrative: string[];
  modernUnderstanding: string;
}

export interface PaleontologyMethod {
  id: string;
  title: string;
  subtitle: string;
  category: 'Anatomy' | 'Trace Evidence' | 'Biochemistry' | 'Geology & Dating' | 'Imaging & Digital';
  iconName: string;
  imageUrl?: string;
  summary: string;
  howItWorks: string;
  whatItReveals: string;
  famousExample: string;
  limitations: string;
  scientificConfidence: string;
}

export type QuizCategory = 
  | 'all'
  | 'anatomy'
  | 'classification'
  | 'timeline'
  | 'diet'
  | 'discovery'
  | 'fossil'
  | 'biomechanics'
  | 'apex-predators'
  | 'herbivores';

export type QuizDifficulty = 'easy' | 'medium' | 'hard';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category: string;
  difficulty: QuizDifficulty;
  relatedDinosaurId?: string;
  relatedDinosaurName?: string;
  thumbnail?: string;
  hint?: string;
}

export interface QuizConfig {
  questionCount: number; // default 15
  category: QuizCategory;
  difficulty: 'all' | QuizDifficulty;
  language: string; // 'en' | 'es' | 'fr' | 'de' | 'ja' | 'zh' | 'hi'
  timed: boolean;
  timePerQuestion: number;
}

export interface QuizSessionResult {
  totalQuestions: number;
  correctCount: number;
  percentage: number;
  userAnswers: Record<number, number>;
  timeSpentSeconds: number;
  rankTitle: string;
  rankBadge: string;
  categoryBreakdown: Record<string, { total: number; correct: number }>;
}

