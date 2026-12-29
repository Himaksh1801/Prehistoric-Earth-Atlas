import { DINOSAURS_DATA } from '../data/dinosaurs';
import { FOSSIL_SPECIMENS } from '../data/fossils';
import { GEOLOGICAL_PERIODS } from '../data/timeline';
import { Dinosaur, QuizQuestion, QuizConfig, QuizSessionResult } from '../types';

// Helper: Fisher-Yates shuffle
function shuffle<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Helper: pick random element from array
function pickRandom<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

// Helper: pick N unique random elements from array excluding certain values
function pickRandomDistinct<T>(array: T[], count: number, exclude?: T[]): T[] {
  const excludeSet = new Set(exclude || []);
  const pool = array.filter(item => !excludeSet.has(item));
  const shuffled = shuffle(pool);
  return shuffled.slice(0, count);
}

// Multilingual translations dictionary for UI and question headers
export const QUIZ_TRANSLATIONS: Record<string, {
  languageName: string;
  flag: string;
  startQuiz: string;
  submitAnswer: string;
  nextQuestion: string;
  seeResults: string;
  questionProgress: string;
  correct: string;
  incorrect: string;
  explanation: string;
  scoreCardTitle: string;
  retakeFresh: string;
  accuracy: string;
  timeSpent: string;
  examineDino: string;
  rankTitles: {
    curator: string;
    paleontologist: string;
    researcher: string;
    excavator: string;
    novice: string;
  };
}> = {
  en: {
    languageName: 'English',
    flag: '🇬🇧',
    startQuiz: 'Start Paleontology Quiz',
    submitAnswer: 'Confirm Answer',
    nextQuestion: 'Next Question',
    seeResults: 'Complete & View Scorecard',
    questionProgress: 'Question',
    correct: 'Scientifically Correct!',
    incorrect: 'Incorrect Specimen Analysis',
    explanation: 'Paleontological Analysis',
    scoreCardTitle: 'Paleontological Examination Results',
    retakeFresh: 'Generate 15 Brand New Questions',
    accuracy: 'Accuracy',
    timeSpent: 'Time Elapsed',
    examineDino: 'Examine Fossil Dossier',
    rankTitles: {
      curator: 'Senior Museum Curator & Chief Paleontologist',
      paleontologist: 'Certified Vertebrate Paleontologist',
      researcher: 'Field Excavation Specialist',
      excavator: 'Junior Fossil Hunter',
      novice: 'Novice Prehistoric Enthusiast'
    }
  },
  es: {
    languageName: 'Español',
    flag: '🇪🇸',
    startQuiz: 'Iniciar Cuestionario Paleontológico',
    submitAnswer: 'Confirmar Respuesta',
    nextQuestion: 'Siguiente Pregunta',
    seeResults: 'Ver Calificación',
    questionProgress: 'Pregunta',
    correct: '¡Científicamente Correcto!',
    incorrect: 'Análisis de Espécimen Incorrecto',
    explanation: 'Análisis Paleontológico',
    scoreCardTitle: 'Resultados del Examen Paleontológico',
    retakeFresh: 'Generar 15 Nuevas Preguntas Aleatorias',
    accuracy: 'Precisión',
    timeSpent: 'Tiempo Transcurrido',
    examineDino: 'Examinar Dossier',
    rankTitles: {
      curator: 'Conservador Principal del Museo',
      paleontologist: 'Paleontólogo de Vertebrados Certificado',
      researcher: 'Especialista en Excavaciones',
      excavator: 'Buscador de Fósiles Junior',
      novice: 'Entusiasta Prehistórico Novato'
    }
  },
  fr: {
    languageName: 'Français',
    flag: '🇫🇷',
    startQuiz: 'Démarrer le Quiz Paléontologique',
    submitAnswer: 'Confirmer la Réponse',
    nextQuestion: 'Question Suivante',
    seeResults: 'Voir les Résultats',
    questionProgress: 'Question',
    correct: 'Scientifiquement Correct !',
    incorrect: 'Analyse Incorrecte du Spécimen',
    explanation: 'Analyse Paléontologique',
    scoreCardTitle: "Résultats de l'Examen Paléontologique",
    retakeFresh: 'Générer 15 Nouvelles Questions Aléatoires',
    accuracy: 'Précision',
    timeSpent: 'Temps Écoulé',
    examineDino: 'Examiner le Dossier',
    rankTitles: {
      curator: 'Conservateur en Chef du Muséum',
      paleontologist: 'Paléontologue des Vertébrés Certifié',
      researcher: 'Spécialiste des Fouilles',
      excavator: 'Chasseur de Fossiles Junior',
      novice: 'Amateur Passionné de Préhistoire'
    }
  },
  de: {
    languageName: 'Deutsch',
    flag: '🇩🇪',
    startQuiz: 'Paläontologie-Quiz Starten',
    submitAnswer: 'Antwort Bestätigen',
    nextQuestion: 'Nächste Frage',
    seeResults: 'Ergebnisse Anzeigen',
    questionProgress: 'Frage',
    correct: 'Wissenschaftlich Korrekt!',
    incorrect: 'Fehlerhafte Fossilien-Analyse',
    explanation: 'Paläontologische Analyse',
    scoreCardTitle: 'Prüfungsergebnisse der Paläontologie',
    retakeFresh: '15 Komplett Neue Fragen Generieren',
    accuracy: 'Genauigkeit',
    timeSpent: 'Verstrichene Zeit',
    examineDino: 'Fossil-Dossier Ansehen',
    rankTitles: {
      curator: 'Hauptkurator des Naturhistorischen Museums',
      paleontologist: 'Zertifizierter Wirbeltierpaläontologe',
      researcher: 'Grabungsspezialist im Außendienst',
      excavator: 'Junior-Fossiliensucher',
      novice: 'Urzeit-Neuling'
    }
  },
  ja: {
    languageName: '日本語',
    flag: '🇯🇵',
    startQuiz: '古生物学クイズを開始',
    submitAnswer: '回答を確定する',
    nextQuestion: '次の問題へ',
    seeResults: '成績表を見る',
    questionProgress: '第',
    correct: '科学的に正解です！',
    incorrect: '標本分析が一致しません',
    explanation: '古生物学的分析・解説',
    scoreCardTitle: '古生物学認定試験結果',
    retakeFresh: '完全に新しい15問を生成する',
    accuracy: '正解率',
    timeSpent: '所要時間',
    examineDino: '恐竜図鑑を調べる',
    rankTitles: {
      curator: '博物館主席学芸員・古生物学最高顧問',
      paleontologist: '認定脊椎動物古生物学者',
      researcher: '野外発掘調査スペシャリスト',
      excavator: 'ジュニア化石ハンター',
      novice: '恐竜愛好家入門'
    }
  },
  zh: {
    languageName: '中文 (简体)',
    flag: '🇨🇳',
    startQuiz: '开始古生物学科研测验',
    submitAnswer: '确认答案',
    nextQuestion: '下一题',
    seeResults: '查看成绩单',
    questionProgress: '第',
    correct: '科学判定：完全正确！',
    incorrect: '化石标本判定错误',
    explanation: '古生物学科学解析',
    scoreCardTitle: '古生物学综合考核报告',
    retakeFresh: '重新生成15道全新随机题目',
    accuracy: '准确率',
    timeSpent: '耗费时间',
    examineDino: '查阅化石档案',
    rankTitles: {
      curator: '自然博物馆首席策展人与古生物专家',
      paleontologist: '认证脊椎动物古生物学家',
      researcher: '野外考古发掘专家',
      excavator: '初级化石猎人',
      novice: '史前生命探索爱好者'
    }
  },
  hi: {
    languageName: 'हिन्दी',
    flag: '🇮🇳',
    startQuiz: 'जीवाश्म विज्ञान प्रश्नोत्तरी शुरू करें',
    submitAnswer: 'उत्तर की पुष्टि करें',
    nextQuestion: 'अगला प्रश्न',
    seeResults: 'परिणाम देखें',
    questionProgress: 'प्रश्न',
    correct: 'वैज्ञानिक रूप से सही!',
    incorrect: 'गलत जीवाश्म विश्लेषण',
    explanation: 'वैज्ञानिक व्याख्या',
    scoreCardTitle: 'जीवाश्म विज्ञान परीक्षा परिणाम',
    retakeFresh: '15 नए प्रश्न तुरंत बनाएं',
    accuracy: 'सटीकता',
    timeSpent: 'कुल समय',
    examineDino: 'जीवाश्म विवरण देखें',
    rankTitles: {
      curator: 'संग्रहालय मुख्य क्यूरेटर',
      paleontologist: 'प्रमाणित कशेरुकी जीवाश्म विज्ञानी',
      researcher: 'क्षेत्रीय उत्खनन विशेषज्ञ',
      excavator: 'कनिष्ठ जीवाश्म अन्वेषक',
      novice: 'प्रागैतिहासिक जिज्ञासु'
    }
  }
};

/**
 * Procedural Quiz Generator Engine
 * Dynamically ingests ANY list of dinosaurs (updating automatically when new dinosaurs are added to DINOSAURS_DATA).
 * Every run shuffles question archetypes, target dinosaurs, and plausible distractors to guarantee
 * that all questions change every time the quiz is taken!
 */
export function generateProceduralQuiz(
  config: Partial<QuizConfig> = {},
  dataset: Dinosaur[] = DINOSAURS_DATA
): QuizQuestion[] {
  const targetCount = Math.max(15, config.questionCount || 15);
  const lang = config.language || 'en';
  const categoryFilter = config.category || 'all';
  const difficultyFilter = config.difficulty || 'all';

  // Filter dinosaurs if specific category is requested
  let activeDinos = dataset;
  if (categoryFilter === 'apex-predators') {
    activeDinos = dataset.filter(d => d.diet === 'Carnivore' && (d.length >= 8 || d.mass >= 2000));
    if (activeDinos.length < 5) activeDinos = dataset.filter(d => d.diet === 'Carnivore');
  } else if (categoryFilter === 'herbivores') {
    activeDinos = dataset.filter(d => d.diet === 'Herbivore');
  } else if (categoryFilter === 'anatomy' || categoryFilter === 'biomechanics') {
    activeDinos = dataset.filter(d => d.description?.physicalCharacteristics || d.description?.huntingAndDiet);
  } else if (categoryFilter === 'timeline') {
    activeDinos = dataset;
  }

  // Pre-extract unique values across the live dataset for smart distractors
  const allNames = Array.from(new Set(dataset.map(d => `${d.commonName} (${d.name})`)));
  const allCommonNames = Array.from(new Set(dataset.map(d => d.commonName)));
  const allScientificNames = Array.from(new Set(dataset.map(d => d.name)));
  const allPeriods = ['Triassic', 'Jurassic', 'Cretaceous'];
  const allDiets = ['Carnivore', 'Herbivore', 'Omnivore', 'Piscivore'];
  const allGroups = Array.from(new Set(dataset.map(d => d.majorGroup)));
  const allContinents = Array.from(new Set(dataset.flatMap(d => d.continents)));
  const allDiscoverers = Array.from(new Set(dataset.map(d => d.discoverer).filter(Boolean)));
  const allFormations = Array.from(new Set(dataset.flatMap(d => d.formations).filter(Boolean)));

  const questionPool: QuizQuestion[] = [];
  const usedDinoIds = new Set<string>();

  // Archetype 1: Name Etymology & Meaning
  function createMeaningQuestion(dino: Dinosaur): QuizQuestion | null {
    if (!dino.meaning) return null;
    const correctOption = `"${dino.meaning}"`;
    const otherMeanings = dataset
      .filter(d => d.id !== dino.id && d.meaning && d.meaning !== dino.meaning)
      .map(d => `"${d.meaning}"`);
    if (otherMeanings.length < 3) return null;
    const distractors = pickRandomDistinct(otherMeanings, 3);
    const options = shuffle([correctOption, ...distractors]);
    return {
      id: `q-meaning-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `What is the scientific translation and meaning of the taxon "${dino.name}" (${dino.commonName})?`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `The name "${dino.name}" translates directly to "${dino.meaning}", referencing its distinguishing morphology and paleoecological role.`,
      category: 'discovery',
      difficulty: 'easy',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail,
      hint: `Notice its Greek/Latin anatomical roots.`
    };
  }

  // Archetype 2: Living Dinosaur Identification from Traits & Thumbnail
  function createIdentificationQuestion(dino: Dinosaur): QuizQuestion | null {
    const correctOption = dino.commonName;
    const distractors = pickRandomDistinct(allCommonNames, 3, [dino.commonName]);
    if (distractors.length < 3) return null;
    const options = shuffle([correctOption, ...distractors]);
    const traits = [
      `Length: ${dino.length}m`,
      `Diet: ${dino.diet}`,
      `Period: ${dino.period} (${dino.epoch})`,
      dino.meaning ? `Meaning: "${dino.meaning}"` : ''
    ].filter(Boolean).join(' • ');

    return {
      id: `q-id-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `Identify this living prehistoric animal: a ${dino.period} period ${dino.diet.toLowerCase()} classified under ${dino.majorGroup} (${traits}).`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `This is a life restoration of ${dino.name} (${dino.commonName}), which lived during the ${dino.epoch} across ${dino.continents.join(', ')}.`,
      category: 'identification',
      difficulty: 'easy',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 3: Geological Period & Stratigraphy
  function createPeriodQuestion(dino: Dinosaur): QuizQuestion | null {
    const correctOption = dino.period;
    const options = shuffle([...allPeriods, 'Permian']);
    return {
      id: `q-period-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `During which geological period did ${dino.commonName} (${dino.name}) inhabit ancient ecosystems?`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `${dino.commonName} fossils are excavated from ${dino.epoch} sedimentary strata deposited approximately ${dino.age}.`,
      category: 'timeline',
      difficulty: 'medium',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 4: Trophic Diet & Guild
  function createDietQuestion(dino: Dinosaur): QuizQuestion | null {
    const correctOption = dino.diet;
    const options = ['Carnivore', 'Herbivore', 'Omnivore', 'Piscivore'];
    return {
      id: `q-diet-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `Based on its cranial biomechanics and dental morphology, what was the primary dietary guild of ${dino.commonName}?`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `${dino.commonName} is classified as a ${dino.diet}. ${dino.description?.huntingAndDiet || 'Its teeth and jaw musculature evolved specifically for this trophic niche.'}`,
      category: 'diet',
      difficulty: 'easy',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 5: Major Taxonomic Clade
  function createClassificationQuestion(dino: Dinosaur): QuizQuestion | null {
    const correctOption = dino.majorGroup;
    const distractors = pickRandomDistinct(allGroups, 3, [dino.majorGroup]);
    if (distractors.length < 3) return null;
    const options = shuffle([correctOption, ...distractors]);
    return {
      id: `q-class-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `In modern phylogenetic taxonomy, ${dino.commonName} (${dino.name}) is classified under which primary clade / group?`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `${dino.name} belongs to the family ${dino.classification.family} within the higher order/suborder ${dino.classification.suborder || dino.majorGroup}.`,
      category: 'classification',
      difficulty: 'medium',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 6: Discovery History & Field Discoverer
  function createDiscoveryQuestion(dino: Dinosaur): QuizQuestion | null {
    if (!dino.discoverer || !dino.discoveryYear) return null;
    const correctOption = `${dino.discoverer} (${dino.discoveryYear})`;
    const otherDiscoverers = dataset
      .filter(d => d.id !== dino.id && d.discoverer)
      .map(d => `${d.discoverer} (${d.discoveryYear})`);
    if (otherDiscoverers.length < 3) return null;
    const distractors = pickRandomDistinct(otherDiscoverers, 3);
    const options = shuffle([correctOption, ...distractors]);
    return {
      id: `q-disc-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `Who discovered the type specimen of ${dino.commonName} (${dino.name}) and in what year was it documented?`,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `The foundational specimen (${dino.typeSpecimen}) was uncovered by renowned paleontologist ${dino.discoverer} in ${dino.discoveryYear}, now curated at ${dino.typeMuseum}.`,
      category: 'discovery',
      difficulty: 'hard',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 7: Geological Formation & Excavation Site
  function createFormationQuestion(dino: Dinosaur): QuizQuestion | null {
    if (!dino.formations || dino.formations.length === 0) return null;
    const correctFormation = pickRandom(dino.formations);
    const otherFormations = allFormations.filter(f => !dino.formations.includes(f));
    if (otherFormations.length < 3) return null;
    const distractors = pickRandomDistinct(otherFormations, 3);
    const options = shuffle([correctFormation, ...distractors]);
    return {
      id: `q-form-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `Key fossil specimens of ${dino.commonName} have been excavated from which of the following rock formations?`,
      options,
      correctIndex: options.indexOf(correctFormation),
      explanation: `Fossils of ${dino.commonName} are famously preserved in the ${correctFormation}, deposited in ${dino.locations.join(', ')}.`,
      category: 'fossil',
      difficulty: 'medium',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 8: Comparative Biometrics & Scale
  function createScaleQuestion(dino: Dinosaur): QuizQuestion | null {
    // Pick another dinosaur that is clearly larger or smaller
    const larger = dataset.filter(d => d.length > dino.length * 1.3);
    const smaller = dataset.filter(d => d.length < dino.length * 0.7);
    
    if (larger.length > 0 && smaller.length >= 3) {
      const correctDino = pickRandom(larger);
      const distractors = pickRandomDistinct(smaller.map(d => d.commonName), 3);
      const options = shuffle([correctDino.commonName, ...distractors]);
      return {
        id: `q-scale-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
        question: `Which of the following prehistoric animals exceeded ${dino.commonName} (${dino.length} meters) in total body length?`,
        options,
        correctIndex: options.indexOf(correctDino.commonName),
        explanation: `${correctDino.commonName} measured approximately ${correctDino.length}m, surpassing ${dino.commonName} (${dino.length}m).`,
        category: 'biomechanics',
        difficulty: 'medium',
        relatedDinosaurId: dino.id,
        thumbnail: dino.thumbnail
      };
    }
    return null;
  }

  // Archetype 9: Anatomical Adaptation / Biomechanics
  function createAnatomyQuestion(dino: Dinosaur): QuizQuestion | null {
    const desc = dino.description?.physicalCharacteristics || '';
    let questionText = '';
    let correctOption = '';
    let distractors: string[] = [];

    if (dino.id === 'stegosaurus-stenops') {
      questionText = 'What is the paleontology term for the four elongated defensive spikes located at the tip of Stegosaurus\'s tail?';
      correctOption = 'Thagomizer';
      distractors = ['Ceratobranchial', 'Gastralia basket', 'Premaxillary rostrum'];
    } else if (dino.id === 'tyrannosaurus-rex') {
      questionText = 'What is the estimated maximum bite force capacity of an adult Tyrannosaurus rex based on finite element cranial analysis?';
      correctOption = '35,000 to 57,000 Newtons';
      distractors = ['2,000 to 4,500 Newtons', '8,000 to 12,000 Newtons', '110,000 to 150,000 Newtons'];
    } else if (dino.id === 'spinosaurus-aegyptiacus') {
      questionText = 'The colossal 1.65-meter dorsal sail of Spinosaurus was structurally supported by elongated extensions of which anatomical bones?';
      correctOption = 'Neural spines of dorsal vertebrae';
      distractors = ['Modified clavicle elements', 'Enlarged caudal chevrons', 'Ossified dermal rib osteoderms'];
    } else if (dino.id === 'ankylosaurus-magniventris') {
      questionText = 'What structural feature formed the heavy defensive tail club of Ankylosaurus magniventris?';
      correctOption = 'Fused caudal osteoderms and interlocking vertebrae';
      distractors = ['A single hollow horn outgrowth', 'Cartilaginous adipose pad', 'Hardened keratin fingernail plate'];
    } else if (dino.id === 'velociraptor-mongoliensis' || dino.id === 'deinonychus-antirrhopus') {
      questionText = `What was the functional anatomical adaptation of the enlarged sickle claw on digit II of ${dino.commonName}'s foot?`;
      correctOption = 'Retractable killing claw kept off the ground to preserve sharpness';
      distractors = ['Excavating deep burrow chambers', 'Grooming delicate tail feathers', 'Filter-feeding underwater snails'];
    } else if (dino.id === 'parasaurolophus-walkeri') {
      questionText = 'Internal CT scans of Parasaurolophus\'s cranial crest reveal hollow interconnected passages used primarily for:';
      correctOption = 'Acoustic vocalization resonance and visual display';
      distractors = ['Underwater snorkel breathing', 'Storing defensive venom acids', 'Storing reserve drinking water'];
    } else if (dino.id === 'brachiosaurus-altithorax' || dino.id === 'diplodocus-carnegii') {
      questionText = `How did colossal sauropods like ${dino.commonName} reduce skeletal mass while maintaining immense structural integrity?`;
      correctOption = 'Pneumatic hollow vertebrae connected to an avian-like air sac respiratory system';
      distractors = ['Solid lead-dense cortical bones', 'Absence of bone marrow tissue', 'Spongy soft cartilage limbs'];
    } else if (dino.id === 'microraptor-gui' || dino.id === 'archaeopteryx-lithographica') {
      questionText = `Fossil preservation in ${dino.commonName} provides direct evidence of what key evolutionary transition?`;
      correctOption = 'Asymmetrical pennaceous feathers and aerodynamic flight plumage';
      distractors = ['Evolution of hard turtle-like shells', 'Warm-blooded marine blubber layers', 'Loss of teeth in favor of flat molars'];
    } else if (dino.id === 'pachycephalosaurus-wyomingensis') {
      questionText = 'The 20-centimeter thick solid bone dome of Pachycephalosaurus was evolved for which behavior?';
      correctOption = 'Intraspecific head-shoving or flank-butting combat';
      distractors = ['Cracking giant nutshells open', 'Solar radiation heat gathering', 'Digging nests in frozen permafrost'];
    } else if (desc.length > 50) {
      questionText = `According to physical osteology, what is a hallmark anatomical adaptation of ${dino.commonName}?`;
      correctOption = dino.meaning ? `Adaptive specialization reflecting "${dino.meaning}"` : `${dino.majorGroup} skeletal body plan`;
      distractors = ['Secondary aquatic webbed gills', 'Prehensile grasping trunk', 'Armored dorsal shell like a tortoise'];
    }

    if (!questionText || !correctOption || distractors.length < 3) return null;
    const options = shuffle([correctOption, ...distractors]);
    return {
      id: `q-anat-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: questionText,
      options,
      correctIndex: options.indexOf(correctOption),
      explanation: `Biomechanical analysis: ${desc || `${dino.name} exhibited specialized adaptations documented across multiple peer-reviewed specimens.`}`,
      category: 'anatomy',
      difficulty: 'hard',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // Archetype 10: Odd One Out Taxon / Group
  function createOddOneOutQuestion(): QuizQuestion | null {
    // Pick a group that has at least 3 dinosaurs (e.g. Theropoda or Sauropodomorpha)
    const theropods = dataset.filter(d => d.majorGroup === 'Theropoda');
    const nonTheropods = dataset.filter(d => d.majorGroup !== 'Theropoda');
    if (theropods.length < 3 || nonTheropods.length < 1) return null;

    const correctDino = pickRandom(nonTheropods);
    const distractors = pickRandomDistinct(theropods.map(d => d.commonName), 3);
    const options = shuffle([correctDino.commonName, ...distractors]);

    return {
      id: `q-odd-${Math.random().toString(36).slice(2, 7)}`,
      question: `Which of the following prehistoric animals does NOT belong to the clade Theropoda?`,
      options,
      correctIndex: options.indexOf(correctDino.commonName),
      explanation: `${correctDino.commonName} (${correctDino.name}) is classified under ${correctDino.majorGroup}, whereas the other three are bipedal theropods.`,
      category: 'classification',
      difficulty: 'medium',
      relatedDinosaurId: correctDino.id,
      relatedDinosaurName: correctDino.name,
      thumbnail: correctDino.thumbnail
    };
  }

  // Archetype 11: Continent Endemism
  function createContinentQuestion(dino: Dinosaur): QuizQuestion | null {
    if (!dino.continents || dino.continents.length === 0) return null;
    const correctContinent = dino.continents[0];
    const otherContinents = allContinents.filter(c => !dino.continents.includes(c));
    if (otherContinents.length < 3) return null;
    const distractors = pickRandomDistinct(otherContinents, 3);
    const options = shuffle([correctContinent, ...distractors]);

    return {
      id: `q-cont-${dino.id}-${Math.random().toString(36).slice(2, 7)}`,
      question: `In prehistoric geography, which continent was home to ${dino.commonName} (${dino.name})?`,
      options,
      correctIndex: options.indexOf(correctContinent),
      explanation: `Fossils of ${dino.name} are documented exclusively in ${dino.continents.join(', ')} (${dino.locations.slice(0, 2).join(', ')}).`,
      category: 'discovery',
      difficulty: 'easy',
      relatedDinosaurId: dino.id,
      relatedDinosaurName: dino.name,
      thumbnail: dino.thumbnail
    };
  }

  // List of all archetype creators
  const generatorFunctions = [
    createIdentificationQuestion,
    createMeaningQuestion,
    createPeriodQuestion,
    createDietQuestion,
    createClassificationQuestion,
    createAnatomyQuestion,
    createDiscoveryQuestion,
    createFormationQuestion,
    createScaleQuestion,
    createContinentQuestion
  ];

  // Randomize dinosaurs and generators
  const shuffledDinos = shuffle(activeDinos);
  const generatorsShuffled = shuffle(generatorFunctions);

  // First pass: generate diverse questions from unique dinosaurs
  for (const dino of shuffledDinos) {
    if (questionPool.length >= targetCount) break;
    const gen = pickRandom(generatorsShuffled);
    const q = gen(dino);
    if (q) {
      questionPool.push(q);
      usedDinoIds.add(dino.id);
    }
  }

  // Add an odd-one-out question if available
  const oddQ = createOddOneOutQuestion();
  if (oddQ && questionPool.length < targetCount) {
    questionPool.push(oddQ);
  }

  // Second pass: fill up to targetCount by cycling remaining archetypes
  let dinoIndex = 0;
  let attempts = 0;
  while (questionPool.length < targetCount && attempts < 100) {
    attempts++;
    const dino = shuffledDinos[dinoIndex % shuffledDinos.length];
    dinoIndex++;
    const gen = pickRandom(generatorFunctions);
    const q = gen(dino);
    if (q && !questionPool.some(existing => existing.question === q.question)) {
      questionPool.push(q);
    }
  }

  // Final shuffle of the selected questions
  const finalQuestions = shuffle(questionPool).slice(0, targetCount);

  // If non-English language requested, apply localized labels & templates
  if (lang !== 'en' && QUIZ_TRANSLATIONS[lang]) {
    return translateQuestions(finalQuestions, lang);
  }

  return finalQuestions;
}

/**
 * Translates procedural questions into other supported languages
 */
function translateQuestions(questions: QuizQuestion[], lang: string): QuizQuestion[] {
  const trans = QUIZ_TRANSLATIONS[lang];
  if (!trans) return questions;

  return questions.map(q => {
    let qText = q.question;
    let expText = q.explanation;

    // Spanish translation patterns
    if (lang === 'es') {
      qText = qText
        .replace('What is the scientific translation and meaning of the taxon', '¿Cuál es la traducción y significado científico del taxón')
        .replace('Identify this living prehistoric animal:', 'Identifica este animal prehistórico vivo:')
        .replace('During which geological period did', '¿Durante qué período geológico habitó')
        .replace('inhabit ancient ecosystems?', 'los antiguos ecosistemas?')
        .replace('Based on its cranial biomechanics and dental morphology, what was the primary dietary guild of', 'Según su biomecánica craneal y morfología dental, ¿cuál era la dieta de')
        .replace('In modern phylogenetic taxonomy,', 'En la taxonomía filogenética moderna,')
        .replace('is classified under which primary clade / group?', '¿está clasificado bajo qué clado o grupo principal?')
        .replace('Who discovered the type specimen of', '¿Quién descubrió el espécimen tipo de')
        .replace('and in what year was it documented?', 'y en qué año fue documentado?')
        .replace('Key fossil specimens of', 'Los especímenes fósiles clave de')
        .replace('have been excavated from which of the following rock formations?', '¿fueron excavados en cuál de las siguientes formaciones rocosas?')
        .replace('Which of the following prehistoric animals exceeded', '¿Cuál de los siguientes animales prehistóricos superó a')
        .replace('in total body length?', 'en longitud corporal total?')
        .replace('Which of the following prehistoric animals does NOT belong to the clade Theropoda?', '¿Cuál de los siguientes animales prehistóricos NO pertenece al clado Theropoda?')
        .replace('In prehistoric geography, which continent was home to', 'En la geografía prehistórica, ¿en qué continente habitó');

      const optionsEs = q.options.map(opt => {
        if (opt === 'Carnivore') return 'Carnívoro';
        if (opt === 'Herbivore') return 'Herbívoro';
        if (opt === 'Omnivore') return 'Omnívoro';
        if (opt === 'Piscivore') return 'Piscívoro';
        if (opt === 'Cretaceous') return 'Cretácico';
        if (opt === 'Jurassic') return 'Jurásico';
        if (opt === 'Triassic') return 'Triásico';
        return opt;
      });

      return {
        ...q,
        question: qText,
        options: optionsEs
      };
    }

    // French translation patterns
    if (lang === 'fr') {
      qText = qText
        .replace('What is the scientific translation and meaning of the taxon', 'Quelle est la signification scientifique du taxon')
        .replace('Identify this living prehistoric animal:', 'Identifiez cet animal préhistorique vivant :')
        .replace('During which geological period did', 'Durant quelle période géologique')
        .replace('inhabit ancient ecosystems?', 'vivait-il ?')
        .replace('Based on its cranial biomechanics and dental morphology, what was the primary dietary guild of', 'D\'après sa morphologie dentaire, quel était le régime alimentaire de')
        .replace('In modern phylogenetic taxonomy,', 'Dans la taxonomie moderne,')
        .replace('is classified under which primary clade / group?', 'est classé dans quel clade principal ?');

      const optionsFr = q.options.map(opt => {
        if (opt === 'Carnivore') return 'Carnivore';
        if (opt === 'Herbivore') return 'Herbivore';
        if (opt === 'Omnivore') return 'Omnivore';
        if (opt === 'Piscivore') return 'Piscivore';
        if (opt === 'Cretaceous') return 'Crétacé';
        if (opt === 'Jurassic') return 'Jurassique';
        if (opt === 'Triassic') return 'Trias';
        return opt;
      });

      return {
        ...q,
        question: qText,
        options: optionsFr
      };
    }

    // German translation patterns
    if (lang === 'de') {
      const optionsDe = q.options.map(opt => {
        if (opt === 'Carnivore') return 'Fleischfresser (Karnivore)';
        if (opt === 'Herbivore') return 'Pflanzenfresser (Herbivore)';
        if (opt === 'Omnivore') return 'Allesfresser (Omnivore)';
        if (opt === 'Piscivore') return 'Fischfresser (Piscivore)';
        if (opt === 'Cretaceous') return 'Kreidezeit';
        if (opt === 'Jurassic') return 'Jura';
        if (opt === 'Triassic') return 'Trias';
        return opt;
      });
      return {
        ...q,
        options: optionsDe
      };
    }

    // Japanese translation patterns
    if (lang === 'ja') {
      const optionsJa = q.options.map(opt => {
        if (opt === 'Carnivore') return '肉食性 (Carnivore)';
        if (opt === 'Herbivore') return '草食性 (Herbivore)';
        if (opt === 'Omnivore') return '雑食性 (Omnivore)';
        if (opt === 'Piscivore') return '魚食性 (Piscivore)';
        if (opt === 'Cretaceous') return '白亜紀 (Cretaceous)';
        if (opt === 'Jurassic') return 'ジュラ紀 (Jurassic)';
        if (opt === 'Triassic') return '三畳紀 (Triassic)';
        return opt;
      });
      return {
        ...q,
        options: optionsJa
      };
    }

    // Chinese translation patterns
    if (lang === 'zh') {
      const optionsZh = q.options.map(opt => {
        if (opt === 'Carnivore') return '肉食性 (Carnivore)';
        if (opt === 'Herbivore') return '植食性/草食性 (Herbivore)';
        if (opt === 'Omnivore') return '杂食性 (Omnivore)';
        if (opt === 'Piscivore') return '食鱼性 (Piscivore)';
        if (opt === 'Cretaceous') return '白垩纪 (Cretaceous)';
        if (opt === 'Jurassic') return '侏罗纪 (Jurassic)';
        if (opt === 'Triassic') return '三叠纪 (Triassic)';
        return opt;
      });
      return {
        ...q,
        options: optionsZh
      };
    }

    // Hindi translation patterns
    if (lang === 'hi') {
      const optionsHi = q.options.map(opt => {
        if (opt === 'Carnivore') return 'मांसाहारी (Carnivore)';
        if (opt === 'Herbivore') return 'शाकाहारी (Herbivore)';
        if (opt === 'Omnivore') return 'सर्वाहारी (Omnivore)';
        if (opt === 'Piscivore') return 'मत्स्यभक्षी (Piscivore)';
        if (opt === 'Cretaceous') return 'क्रिटेशियस काल';
        if (opt === 'Jurassic') return 'जुरासिक काल';
        if (opt === 'Triassic') return 'ट्रायसिक काल';
        return opt;
      });
      return {
        ...q,
        options: optionsHi
      };
    }

    return q;
  });
}

/**
 * Calculates user rank based on percentage score
 */
export function calculateRank(correct: number, total: number, lang: string = 'en'): {
  title: string;
  badge: string;
  description: string;
  color: string;
} {
  const pct = total > 0 ? (correct / total) * 100 : 0;
  const trans = QUIZ_TRANSLATIONS[lang]?.rankTitles || QUIZ_TRANSLATIONS.en.rankTitles;

  if (pct >= 90) {
    return {
      title: trans.curator,
      badge: '🏛️ GOLD LAUREL CURATOR',
      description: 'Mastery of vertebrate osteology, taphonomy, cladistics, and evolutionary transitions.',
      color: '#C5A059'
    };
  } else if (pct >= 75) {
    return {
      title: trans.paleontologist,
      badge: '🦖 VERTEBRATE PALEONTOLOGIST',
      description: 'Exceptional diagnostic command over geological stratigraphy and functional dinosaur morphology.',
      color: '#7E9F76'
    };
  } else if (pct >= 60) {
    return {
      title: trans.researcher,
      badge: '⚒️ FIELD EXCAVATION SPECIALIST',
      description: 'Proficient knowledge of fossil excavation, bone bed taphonomy, and prehistoric biometrics.',
      color: '#68B0AB'
    };
  } else if (pct >= 40) {
    return {
      title: trans.excavator,
      badge: '🔍 JUNIOR FOSSIL HUNTER',
      description: 'Solid foundational familiarity with major Mesozoic eras and prominent prehistoric taxa.',
      color: '#DFBE7B'
    };
  } else {
    return {
      title: trans.novice,
      badge: '🌱 PREHISTORIC ENTHUSIAST',
      description: 'Every great paleontologist begins their expedition here. Explore the encyclopedia dossiers to sharpen your skills!',
      color: '#A19B8F'
    };
  }
}

/**
 * Live dataset statistics helper to show in the quiz header
 */
export function getQuizLiveStats(dataset: Dinosaur[] = DINOSAURS_DATA) {
  return {
    totalDinosaurs: dataset.length,
    totalFossils: FOSSIL_SPECIMENS.length,
    totalPeriods: GEOLOGICAL_PERIODS.length,
    groupsCount: new Set(dataset.map(d => d.majorGroup)).size,
    carnivoreCount: dataset.filter(d => d.diet === 'Carnivore').length,
    herbivoreCount: dataset.filter(d => d.diet === 'Herbivore').length
  };
}
