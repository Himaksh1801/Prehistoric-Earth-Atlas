import React, { useState, useEffect, useRef } from 'react';
import { 
  QuizQuestion, 
  QuizConfig, 
  QuizCategory, 
  QuizDifficulty, 
  QuizSessionResult, 
  Dinosaur 
} from '../types';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { useNotebook } from '../context/NotebookContext';
import { 
  generateProceduralQuiz, 
  calculateRank, 
  getQuizLiveStats, 
  QUIZ_TRANSLATIONS 
} from '../utils/quizGenerator';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { 
  Brain, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  ArrowRight, 
  Award, 
  Compass, 
  Layers, 
  BookOpen, 
  Flame, 
  Languages, 
  Sliders, 
  ExternalLink,
  ChevronRight,
  AlertCircle,
  HelpCircle,
  Trophy
} from 'lucide-react';

interface QuizViewProps {
  onSelectDinosaur: (dino: Dinosaur) => void;
  onNavigateToMap?: () => void;
}

export const QuizView: React.FC<QuizViewProps> = ({ 
  onSelectDinosaur,
  onNavigateToMap 
}) => {
  // Config state
  const [config, setConfig] = useState<QuizConfig>({
    questionCount: 15,
    category: 'all',
    difficulty: 'all',
    language: 'en',
    timed: true,
    timePerQuestion: 30
  });

  // Quiz progression state
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'results'>('lobby');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerConfirmed, setIsAnswerConfirmed] = useState(false);
  const [userAnswers, setUserAnswers] = useState<Record<number, number>>({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [startTime, setStartTime] = useState<number>(0);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const { quizRecords, recordQuizResult } = useNotebook();
  const hasSavedCurrentResult = useRef(false);

  // Stats for the current dataset
  const datasetStats = getQuizLiveStats(DINOSAURS_DATA);
  const translations = QUIZ_TRANSLATIONS[config.language] || QUIZ_TRANSLATIONS.en;

  // Timer loop when active and enabled
  useEffect(() => {
    if (gameState !== 'playing' || !config.timed || isAnswerConfirmed) return;

    if (timeLeft <= 0) {
      // Auto-confirm with timeout (unanswered)
      handleConfirmAnswer(-1);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, config.timed, isAnswerConfirmed, timeLeft]);

  // Track overall elapsed time
  useEffect(() => {
    if (gameState !== 'playing') return;
    const interval = setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [gameState, startTime]);

  // Launch standard procedural quiz with brand new randomized questions
  const startProceduralQuiz = (overrideConfig?: Partial<QuizConfig>) => {
    const activeConfig = { ...config, ...overrideConfig };
    setConfig(activeConfig);

    // Dynamically generates 15+ completely fresh randomized questions from DINOSAURS_DATA
    const newQuestions = generateProceduralQuiz(activeConfig, DINOSAURS_DATA);
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswerConfirmed(false);
    setUserAnswers({});
    setTimeLeft(activeConfig.timePerQuestion || 30);
    setStartTime(Date.now());
    setElapsedSeconds(0);
    hasSavedCurrentResult.current = false;
    setGameState('playing');
  };

  // Confirm user choice
  const handleConfirmAnswer = (optionIdx: number | null) => {
    const finalChoice = optionIdx !== null ? optionIdx : (selectedOption !== null ? selectedOption : -1);
    setIsAnswerConfirmed(true);
    setUserAnswers(prev => ({
      ...prev,
      [currentIndex]: finalChoice
    }));
  };

  // Advance to next question or complete
  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswerConfirmed(false);
      setTimeLeft(config.timePerQuestion || 30);
    } else {
      setGameState('results');
    }
  };

  // Compute final statistics
  const currentQuestion = questions[currentIndex];
  const correctCount = Object.entries(userAnswers).reduce((acc, [qIdx, ans]) => {
    const q = questions[Number(qIdx)];
    return ans === q?.correctIndex ? acc + 1 : acc;
  }, 0);

  const percentage = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;
  const rank = calculateRank(correctCount, questions.length, config.language);

  useEffect(() => {
    if (gameState === 'results' && !hasSavedCurrentResult.current && questions.length > 0) {
      hasSavedCurrentResult.current = true;
      recordQuizResult({
        category: config.category,
        correctCount,
        totalQuestions: questions.length,
        percentage,
        rankTitle: rank.title,
        timeSpentSeconds: elapsedSeconds,
      });
    }
  }, [
    gameState,
    questions.length,
    config.category,
    correctCount,
    percentage,
    rank.title,
    elapsedSeconds,
    recordQuizResult,
  ]);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Map category to icon & color
  const getCategoryBadge = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'anatomy':
      case 'biomechanics':
        return { label: 'ANATOMY & BIOMECHANICS', color: 'border-emerald-500/40 text-emerald-400 bg-emerald-950/30', icon: <Layers className="w-3.5 h-3.5" /> };
      case 'classification':
        return { label: 'TAXONOMY & CLADISTICS', color: 'border-blue-500/40 text-blue-400 bg-blue-950/30', icon: <Compass className="w-3.5 h-3.5" /> };
      case 'timeline':
        return { label: 'GEOLOGICAL TIMELINE', color: 'border-amber-500/40 text-amber-400 bg-amber-950/30', icon: <Clock className="w-3.5 h-3.5" /> };
      case 'diet':
        return { label: 'TROPHIC GUILD & DIET', color: 'border-orange-500/40 text-orange-400 bg-orange-950/30', icon: <Flame className="w-3.5 h-3.5" /> };
      case 'discovery':
      case 'fossil':
        return { label: 'DISCOVERY & FOSSILS', color: 'border-yellow-500/40 text-[#C5A059] bg-yellow-950/30', icon: <BookOpen className="w-3.5 h-3.5" /> };
      default:
        return { label: 'PALEONTOLOGY', color: 'border-stone-500/40 text-stone-300 bg-stone-900/40', icon: <HelpCircle className="w-3.5 h-3.5" /> };
    }
  };

  return (
    <div className="w-full min-h-screen bg-[#0A0A0C] text-[#F2E7D5] py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">

        {/* ========================================================= */}
        {/* LOBBY / SETUP VIEW */}
        {/* ========================================================= */}
        {gameState === 'lobby' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Header Title */}
            <div className="text-center space-y-3 pb-6 border-b border-[#2A2A2E]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-[#C5A059]/40 bg-[#C5A059]/10 text-[#C5A059] text-xs font-mono tracking-wider uppercase">
                <Brain className="w-3.5 h-3.5" />
                Adaptive Paleontology Examination
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#F2E7D5]">
                Mesozoic Knowledge Quiz
              </h1>
              <p className="text-sm sm:text-base text-[#A19B8F] max-w-2xl mx-auto font-sans leading-relaxed">
                Test your mastery of dinosaur osteology, evolutionary biomechanics, geological stratigraphy, and taphonomic discovery across 230 million years.
              </p>

              {/* Dynamic live dataset status pill */}
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs font-mono text-[#A19B8F]">
                <span className="px-2.5 py-1 rounded bg-[#18181C] border border-[#2A2A2E]">
                  🦕 <strong className="text-[#C5A059]">{datasetStats.totalDinosaurs}</strong> Living Dinosaurs in Live Pool
                </span>
                <span className="px-2.5 py-1 rounded bg-[#18181C] border border-[#2A2A2E]">
                  🦴 <strong className="text-[#C5A059]">{datasetStats.totalFossils}</strong> Fossil Specimen Records
                </span>
                <span className="px-2.5 py-1 rounded bg-[#18181C] border border-[#2A2A2E]">
                  🔄 <strong className="text-[#7E9F76]">100% Dynamic</strong> — Questions Change Every Session
                </span>
              </div>
            </div>

            {/* Language & Difficulty Toolbar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 bg-[#141418] border border-[#2A2A2E] p-4 rounded-xl">
              
              {/* Language Selector */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A19B8F] mb-1.5 flex items-center gap-1.5">
                  <Languages className="w-3.5 h-3.5 text-[#C5A059]" />
                  Language / Idioma
                </label>
                <select
                  value={config.language}
                  onChange={(e) => setConfig({ ...config, language: e.target.value })}
                  className="w-full bg-[#1C1C22] border border-[#2A2A2E] rounded-lg px-3 py-2 text-sm text-[#F2E7D5] focus:border-[#C5A059] outline-none cursor-pointer"
                >
                  {Object.entries(QUIZ_TRANSLATIONS).map(([code, item]) => (
                    <option key={code} value={code}>
                      {item.flag} {item.languageName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Question Count (minimum 15 as requested) */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A19B8F] mb-1.5 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-[#C5A059]" />
                  Question Volume
                </label>
                <div className="grid grid-cols-3 gap-1 bg-[#1C1C22] p-1 rounded-lg border border-[#2A2A2E]">
                  {[15, 20, 25].map(cnt => (
                    <button
                      key={cnt}
                      type="button"
                      onClick={() => setConfig({ ...config, questionCount: cnt })}
                      className={`py-1 text-xs font-bold rounded transition-colors ${
                        config.questionCount === cnt
                          ? 'bg-[#C5A059] text-black shadow'
                          : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                      }`}
                    >
                      {cnt} Qs
                    </button>
                  ))}
                </div>
              </div>

              {/* Timer Toggle */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-[#A19B8F] mb-1.5 flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                  Examination Mode
                </label>
                <div className="grid grid-cols-2 gap-1 bg-[#1C1C22] p-1 rounded-lg border border-[#2A2A2E]">
                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, timed: true })}
                    className={`py-1 text-xs font-bold rounded transition-colors ${
                      config.timed ? 'bg-[#C5A059] text-black shadow' : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                    }`}
                  >
                    30s Timed
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfig({ ...config, timed: false })}
                    className={`py-1 text-xs font-bold rounded transition-colors ${
                      !config.timed ? 'bg-[#C5A059] text-black shadow' : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                    }`}
                  >
                    Untimed
                  </button>
                </div>
              </div>

            </div>

            {/* Quiz Modes Grid */}
            <div className="space-y-4">
              <h2 className="font-serif text-lg font-bold text-[#F2E7D5] flex items-center gap-2">
                <Compass className="w-4 h-4 text-[#C5A059]" />
                Select Museum Examination Discipline:
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Mode 1: All-Round Challenge */}
                <div className="bg-[#15151A] hover:bg-[#1A1A22] border border-[#2A2A2E] hover:border-[#C5A059] p-5 rounded-xl transition-all group flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-[#C5A059]/20 text-[#C5A059]">
                        RECOMMENDED
                      </span>
                      <span className="text-xs text-[#A19B8F] font-mono">{config.questionCount} Questions</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors">
                      General Vertebrate Paleontology
                    </h3>
                    <p className="text-xs text-[#A19B8F] leading-relaxed">
                      A well-rounded examination testing species identification, geological epochs, dental guild classifications, and landmark fossil excavations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startProceduralQuiz({ category: 'all' })}
                    className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#C5A059] hover:bg-[#D4B36F] text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer"
                  >
                    {translations.startQuiz}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Mode 2: Anatomy & Biomechanics */}
                <div className="bg-[#15151A] hover:bg-[#1A1A22] border border-[#2A2A2E] hover:border-[#7E9F76] p-5 rounded-xl transition-all group flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-emerald-950 text-emerald-400 border border-emerald-500/30">
                        ANATOMY FOCUS
                      </span>
                      <span className="text-xs text-[#A19B8F] font-mono">{config.questionCount} Questions</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F2E7D5] group-hover:text-[#7E9F76] transition-colors">
                      Anatomy, Osteology & Biomechanics
                    </h3>
                    <p className="text-xs text-[#A19B8F] leading-relaxed">
                      Focus specifically on bite force mechanics, thagomizer defense spikes, pneumatic hollow bones, acoustic cranial passages, and feather plumage.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startProceduralQuiz({ category: 'anatomy' })}
                    className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#1C1C22] hover:bg-[#7E9F76] text-[#F2E7D5] hover:text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#2A2A2E] hover:border-[#7E9F76]"
                  >
                    Take Anatomy Exam
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Mode 3: Apex Predators */}
                <div className="bg-[#15151A] hover:bg-[#1A1A22] border border-[#2A2A2E] hover:border-[#E05A47] p-5 rounded-xl transition-all group flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-rose-950 text-rose-400 border border-rose-500/30">
                        CARNIVORE SPECIALTY
                      </span>
                      <span className="text-xs text-[#A19B8F] font-mono">{config.questionCount} Questions</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F2E7D5] group-hover:text-[#E05A47] transition-colors">
                      Theropods & Apex Predators
                    </h3>
                    <p className="text-xs text-[#A19B8F] leading-relaxed">
                      Challenging questions centered on T. rex, Spinosaurus, Allosaurus, Giganotosaurus, and dromaeosaurid killing adaptations.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startProceduralQuiz({ category: 'apex-predators' })}
                    className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#1C1C22] hover:bg-[#E05A47] text-[#F2E7D5] hover:text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#2A2A2E] hover:border-[#E05A47]"
                  >
                    Enter Predator Trial
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Mode 4: Herbivorous Giants & Armored Titans */}
                <div className="bg-[#15151A] hover:bg-[#1A1A22] border border-[#2A2A2E] hover:border-[#D4AF37] p-5 rounded-xl transition-all group flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-amber-950 text-amber-400 border border-amber-500/30">
                        HERBIVORE GUILD
                      </span>
                      <span className="text-xs text-[#A19B8F] font-mono">{config.questionCount} Questions</span>
                    </div>
                    <h3 className="font-serif text-lg font-bold text-[#F2E7D5] group-hover:text-[#D4AF37] transition-colors">
                      Herbivorous Giants & Armored Titans
                    </h3>
                    <p className="text-xs text-[#A19B8F] leading-relaxed">
                      Questions testing high-browsing sauropods, ceratopsian frill armor, stegosaurian thagomizers, and hadrosaur cranial crests.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => startProceduralQuiz({ category: 'herbivores' })}
                    className="mt-4 w-full py-2.5 px-4 rounded-lg bg-[#1C1C22] hover:bg-[#D4AF37] text-[#F2E7D5] hover:text-black font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer border border-[#2A2A2E] hover:border-[#D4AF37]"
                  >
                    Enter Titan Trial
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>

            {quizRecords.length > 0 && (
              <div className="bg-[#141418] border border-amber-500/30 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold flex items-center gap-1.5">
                    <Trophy className="w-3.5 h-3.5" />
                    <span>Your Recent Examination Records</span>
                  </div>
                  <span className="text-[11px] font-mono text-[#A19B8F]">
                    {quizRecords.length} saved
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {quizRecords.slice(0, 3).map((rec) => (
                    <div
                      key={rec.id}
                      className="p-3 rounded-lg bg-[#1A1A22] border border-[#2A2A2E] flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[#F2E7D5] truncate">{rec.rankTitle}</div>
                        <div className="text-[10px] font-mono text-[#A19B8F]">
                          {rec.category} · {rec.correctCount}/{rec.totalQuestions}
                        </div>
                      </div>
                      <div className="text-sm font-bold font-mono text-[#C5A059]">{rec.percentage}%</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        )}

        {/* ========================================================= */}
        {/* ACTIVE QUIZ PLAYING VIEW */}
        {/* ========================================================= */}
        {gameState === 'playing' && currentQuestion && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Top Bar: Progress, Category, and Timer */}
            <div className="bg-[#141418] border border-[#2A2A2E] rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
              
              {/* Progress Count */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#C5A059]/15 border border-[#C5A059]/30 flex items-center justify-center font-serif font-bold text-[#C5A059]">
                  {currentIndex + 1}
                </div>
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-[#A19B8F]">
                    {translations.questionProgress} {currentIndex + 1} of {questions.length}
                  </div>
                  <div className="text-xs font-bold text-[#F2E7D5]">
                    {Math.round(((currentIndex + 1) / questions.length) * 100)}% Completed
                  </div>
                </div>
              </div>

              {/* Category Badge */}
              <div className="flex items-center gap-2">
                {(() => {
                  const badge = getCategoryBadge(currentQuestion.category);
                  return (
                    <span className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold border flex items-center gap-1.5 ${badge.color}`}>
                      {badge.icon}
                      {badge.label}
                    </span>
                  );
                })()}
              </div>

              {/* Timer or Untimed indicator */}
              <div className="flex items-center gap-3">
                {config.timed ? (
                  <div className={`flex items-center gap-1.5 px-3 py-1 rounded-md border font-mono text-xs font-bold ${
                    timeLeft <= 5 
                      ? 'border-red-500/50 bg-red-950/40 text-red-400 animate-pulse'
                      : timeLeft <= 10
                      ? 'border-amber-500/50 bg-amber-950/40 text-amber-400'
                      : 'border-[#2A2A2E] bg-[#1C1C22] text-[#A19B8F]'
                  }`}>
                    <Clock className="w-3.5 h-3.5" />
                    {timeLeft}s
                  </div>
                ) : (
                  <div className="text-xs font-mono text-[#A19B8F]">
                    Elapsed: {formatTime(elapsedSeconds)}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setGameState('lobby')}
                  className="p-1.5 rounded bg-[#1C1C22] hover:bg-[#2A2A2E] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E] transition-colors"
                  title="Exit Quiz"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-[#1C1C22] rounded-full overflow-hidden border border-[#2A2A2E]/50">
              <div 
                className="h-full bg-gradient-to-r from-[#C5A059] to-[#E3C586] transition-all duration-300"
                style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
              />
            </div>

            {/* Main Question Card */}
            <div className="bg-[#141418] border border-[#2A2A2E] rounded-2xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-2xl">
              
              {/* Specimen Visual Evidence: Image ONLY, strictly without dinosaur names */}
              {currentQuestion.thumbnail && (
                <div className="relative w-full rounded-xl overflow-hidden border border-[#2A2A2E] bg-[#0E0E12] shadow-xl group">
                  <div className="w-full h-52 sm:h-64 md:h-72 bg-[#09090C] flex items-center justify-center overflow-hidden">
                    <img
                      src={currentQuestion.thumbnail}
                      alt="Specimen visual evidence"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-black/75 backdrop-blur-md border border-white/10 text-[10px] font-mono text-[#C5A059] uppercase tracking-wider">
                    Specimen Exhibit Evidence
                  </div>
                </div>
              )}

              {/* Question Text */}
              <div className="space-y-2">
                <h3 className="font-serif text-lg sm:text-xl md:text-2xl font-bold text-[#F2E7D5] leading-relaxed">
                  {currentQuestion.question}
                </h3>
                {currentQuestion.hint && !isAnswerConfirmed && (
                  <p className="text-xs text-[#A19B8F] italic">
                    💡 Hint: {currentQuestion.hint}
                  </p>
                )}
              </div>

              {/* 4 Interactive Options */}
              <div className="grid grid-cols-1 gap-3 pt-2">
                {currentQuestion.options.map((option, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;
                  const wasChosen = userAnswers[currentIndex] === idx;

                  // Dynamic styles based on answer confirmation
                  let optionStyles = 'bg-[#1C1C22] hover:bg-[#25252E] border-[#2A2A2E] text-[#F2E7D5]';
                  
                  if (!isAnswerConfirmed) {
                    if (isSelected) {
                      optionStyles = 'bg-[#C5A059]/15 border-[#C5A059] text-[#F2E7D5] shadow-[0_0_15px_rgba(197,160,89,0.15)]';
                    }
                  } else {
                    if (isCorrect) {
                      optionStyles = 'bg-emerald-950/40 border-emerald-500 text-emerald-200 shadow-[0_0_15px_rgba(16,185,129,0.2)]';
                    } else if (wasChosen && !isCorrect) {
                      optionStyles = 'bg-rose-950/40 border-rose-500 text-rose-200';
                    } else {
                      optionStyles = 'bg-[#141418] border-[#3F3F46] text-[#CBD5E1] opacity-75';
                    }
                  }

                  const letters = ['A', 'B', 'C', 'D'];

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswerConfirmed}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer group ${optionStyles}`}
                    >
                      <div className="flex items-center gap-3.5 pr-2">
                        <span className={`w-7 h-7 rounded-md flex items-center justify-center font-mono text-xs font-bold transition-colors ${
                          !isAnswerConfirmed 
                            ? (isSelected ? 'bg-[#C5A059] text-black' : 'bg-[#2A2A2E] text-[#A19B8F] group-hover:text-white')
                            : (isCorrect ? 'bg-emerald-500 text-black' : wasChosen ? 'bg-rose-500 text-white' : 'bg-[#222] text-[#555]')
                        }`}>
                          {letters[idx]}
                        </span>
                        <span className="text-sm font-medium leading-normal">
                          {option}
                        </span>
                      </div>

                      {/* Right icon indicator after confirmation */}
                      {isAnswerConfirmed && (
                        <div>
                          {isCorrect && (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 animate-bounce" />
                          )}
                          {wasChosen && !isCorrect && (
                            <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />
                          )}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Paleontological Explanation Card after confirmation */}
              {isAnswerConfirmed && (
                <div className={`p-4 sm:p-5 rounded-xl border space-y-2 animate-fadeIn ${
                  userAnswers[currentIndex] === currentQuestion.correctIndex
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-rose-950/20 border-rose-500/30'
                }`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase">
                      {userAnswers[currentIndex] === currentQuestion.correctIndex ? (
                        <span className="text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" />
                          {translations.correct}
                        </span>
                      ) : (
                        <span className="text-rose-400 flex items-center gap-1">
                          <XCircle className="w-4 h-4" />
                          {translations.incorrect}
                        </span>
                      )}
                    </div>

                    {currentQuestion.relatedDinosaurId && (
                      <button
                        type="button"
                        onClick={() => {
                          const match = DINOSAURS_DATA.find(d => d.id === currentQuestion.relatedDinosaurId);
                          if (match) onSelectDinosaur(match);
                        }}
                        className="text-xs text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer font-mono"
                      >
                        {translations.examineDino}
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <p className="text-xs sm:text-sm text-[#D8D2C6] leading-relaxed pt-1">
                    <strong className="text-[#F2E7D5]">{translations.explanation}: </strong>
                    {currentQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Action Buttons: Confirm or Next */}
              <div className="pt-2 flex items-center justify-between gap-4 border-t border-[#2A2A2E]">
                <div className="text-xs font-mono text-[#A19B8F]">
                  Score: <strong className="text-[#C5A059]">{correctCount}</strong> / {currentIndex + (isAnswerConfirmed ? 1 : 0)}
                </div>

                {!isAnswerConfirmed ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={() => handleConfirmAnswer(selectedOption)}
                    className="py-3 px-6 rounded-xl bg-[#C5A059] hover:bg-[#D4B36F] disabled:opacity-40 disabled:pointer-events-none text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    {translations.submitAnswer}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="py-3 px-6 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#E3C586] hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer shadow-lg"
                  >
                    {currentIndex + 1 < questions.length ? translations.nextQuestion : translations.seeResults}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* SCORECARD / RESULTS VIEW */}
        {/* ========================================================= */}
        {gameState === 'results' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Certificate Header */}
            <div className="bg-[#141418] border border-[#C5A059]/40 rounded-2xl p-6 sm:p-10 text-center relative overflow-hidden shadow-2xl">
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]" />
              
              <div className="inline-flex items-center justify-center p-3 rounded-full bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] mb-4">
                <Trophy className="w-8 h-8" />
              </div>

              <div className="text-xs font-mono uppercase tracking-widest text-[#C5A059] mb-1">
                Vertebrate Paleontology Academy
              </div>
              <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#F2E7D5] mb-2">
                {translations.scoreCardTitle}
              </h2>
              
              {/* Score Big Display */}
              <div className="my-6 py-4 px-6 rounded-2xl bg-[#0D0D10] border border-[#2A2A2E] inline-block max-w-sm w-full">
                <div className="font-serif text-4xl sm:text-5xl font-extrabold text-[#C5A059]">
                  {percentage}%
                </div>
                <div className="text-xs font-mono text-[#A19B8F] mt-1">
                  {correctCount} Correct out of {questions.length} Questions
                </div>
              </div>

              {/* Awarded Rank */}
              <div className="max-w-xl mx-auto space-y-2">
                <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider uppercase border border-[#C5A059]/40 bg-[#C5A059]/15 text-[#C5A059]">
                  {rank.badge}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#F2E7D5]">
                  {rank.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#A19B8F] leading-relaxed">
                  {rank.description}
                </p>
              </div>

              {/* Summary Stats Pill */}
              <div className="mt-8 pt-6 border-t border-[#2A2A2E] flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-[#A19B8F]">
                <span>⏱️ Time: <strong className="text-[#F2E7D5]">{formatTime(elapsedSeconds)}</strong></span>
                <span>•</span>
                <span>🎯 Accuracy: <strong className="text-[#C5A059]">{percentage}%</strong></span>
                <span>•</span>
                <span>🦕 Species Tested: <strong className="text-[#F2E7D5]">{new Set(questions.map(q => q.relatedDinosaurName).filter(Boolean)).size}</strong></span>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => startProceduralQuiz()}
                  className="py-3 px-6 rounded-xl bg-[#C5A059] hover:bg-[#D4B36F] text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-transform active:scale-95 cursor-pointer shadow-lg"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  {translations.retakeFresh}
                </button>

                <button
                  type="button"
                  onClick={() => setGameState('lobby')}
                  className="py-3 px-6 rounded-xl bg-[#1C1C22] hover:bg-[#25252E] text-[#F2E7D5] border border-[#2A2A2E] hover:border-[#C5A059] font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  Choose Different Discipline
                </button>
              </div>

            </div>

            {/* Complete Question Review Accordion / List */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#F2E7D5] flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#C5A059]" />
                Detailed Question by Question Review:
              </h3>

              <div className="space-y-3">
                {questions.map((q, idx) => {
                  const wasCorrect = userAnswers[idx] === q.correctIndex;
                  const userAnswerText = userAnswers[idx] !== undefined && userAnswers[idx] >= 0
                    ? q.options[userAnswers[idx]]
                    : 'No answer submitted (Timed out)';
                  const correctAnswerText = q.options[q.correctIndex];

                  return (
                    <div 
                      key={q.id || idx}
                      className={`p-4 sm:p-5 rounded-xl border transition-all ${
                        wasCorrect 
                          ? 'bg-[#141418] border-emerald-500/20' 
                          : 'bg-[#171415] border-rose-500/20'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-1 flex-1">
                          <div className="flex items-center gap-2 text-xs font-mono">
                            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                              wasCorrect ? 'bg-emerald-500 text-black' : 'bg-rose-500 text-white'
                            }`}>
                              {idx + 1}
                            </span>
                            <span className="text-[#A19B8F]">
                              {q.category.toUpperCase()}
                            </span>
                          </div>

                          <h4 className="font-serif text-sm sm:text-base font-bold text-[#F2E7D5] pt-1">
                            {q.question}
                          </h4>
                        </div>

                        {wasCorrect ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-1" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-1" />
                        )}
                      </div>

                      {/* Choices summary */}
                      <div className="mt-3 pt-3 border-t border-[#222] grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div>
                          <span className="text-[#A19B8F]">Your Response: </span>
                          <span className={wasCorrect ? 'text-emerald-400 font-bold' : 'text-rose-400 font-bold'}>
                            {userAnswerText}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#A19B8F]">Verified Specimen Fact: </span>
                          <span className="text-[#C5A059] font-bold">
                            {correctAnswerText}
                          </span>
                        </div>
                      </div>

                      {/* Explanation */}
                      <div className="mt-2 text-xs text-[#A19B8F] leading-relaxed">
                        <strong className="text-[#D8D2C6]">Analysis: </strong>
                        {q.explanation}
                      </div>

                      {/* Direct jump to dinosaur */}
                      {q.relatedDinosaurId && (
                        <div className="mt-3 pt-2 flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              const match = DINOSAURS_DATA.find(d => d.id === q.relatedDinosaurId);
                              if (match) onSelectDinosaur(match);
                            }}
                            className="text-xs font-mono text-[#C5A059] hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            Examine {q.relatedDinosaurName || 'Taxon'} in Museum Dossier
                            <ExternalLink className="w-3 h-3" />
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
