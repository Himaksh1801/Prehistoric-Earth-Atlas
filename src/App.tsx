import React, { useState, useEffect } from 'react';
import { Navbar, NavTab, NavSubAction } from './components/Navbar';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { FeaturedDinosaurs } from './components/FeaturedDinosaurs';
import { TimelinePreview } from './components/TimelinePreview';
import { CategoryNav } from './components/CategoryNav';
import { LatestDiscoveries } from './components/LatestDiscoveries';
import { EncyclopediaView } from './components/EncyclopediaView';
import { DinosaurDetailView } from './components/DinosaurDetailView';
import { FossilGalleryView } from './components/FossilGalleryView';
import { TimelineView } from './components/TimelineView';
import { ComparisonView } from './components/ComparisonView';
import { HowWeKnowView } from './components/HowWeKnowView';
import { DiscoveryStoriesView } from './components/DiscoveryStoriesView';
import { QuizView } from './components/QuizView';
import { SettingsView } from './components/SettingsView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { AboutModal } from './components/AboutModal';
import { DinosaurAtlasView, AtlasEraFilter } from './components/DinosaurAtlasView';
import { DINOSAURS_DATA } from './data/dinosaurs';
import { Dinosaur, GeologicalPeriod } from './types';
import { ThemeProvider } from './context/ThemeContext';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { NotebookProvider } from './context/NotebookContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FieldNotebookModal } from './components/FieldNotebookModal';
import { formatLength, formatMass } from './utils/unitFormatters';
import { DinosaurThumbnail } from './components/DinosaurThumbnail';
import { X, ArrowRight, Ruler, Scale, MapPin, Calendar } from 'lucide-react';

function AppContent() {
  const { settings } = useSettings();
  const [currentTab, setCurrentTab] = useState<NavTab>('home');
  const [selectedDinosaur, setSelectedDinosaur] = useState<Dinosaur | null>(null);
  const [previewDinosaur, setPreviewDinosaur] = useState<Dinosaur | null>(null);

  const [selectedForComparison, setSelectedForComparison] = useState<string[]>([
    'tyrannosaurus-rex',
    'triceratops',
  ]);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isNotebookOpen, setIsNotebookOpen] = useState(false);
  const [initialFilter, setInitialFilter] = useState<{
    category?: string;
    period?: GeologicalPeriod;
    classification?: string;
    diet?: string;
  } | undefined>(undefined);
  const [fossilPeriodFilter, setFossilPeriodFilter] = useState<string>('ALL');
  const [timelinePeriodId, setTimelinePeriodId] = useState<GeologicalPeriod>('Jurassic');
  const [atlasInitialEra, setAtlasInitialEra] = useState<AtlasEraFilter>('Modern');
  const [selectedStoryId, setSelectedStoryId] = useState<string | undefined>(undefined);
  const [methodCategory, setMethodCategory] = useState<string>('ALL');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && previewDinosaur) {
        setPreviewDinosaur(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDinosaur]);

  // Toggle comparison state for a dinosaur
  const handleToggleCompare = (id: string) => {
    setSelectedForComparison((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        if (prev.length >= 4) {
          return [...prev.slice(1), id];
        }
        return [...prev, id];
      }
    });
  };

  const handleClearComparison = () => {
    setSelectedForComparison([]);
  };

  // Opens full monograph page directly
  const handleOpenFullMonograph = (dino: Dinosaur) => {
    setPreviewDinosaur(null);
    setSelectedDinosaur(dino);
    window.scrollTo({ top: 0, behavior: settings.motionMode === 'reduced' ? 'auto' : 'smooth' });
  };

  // Respect Default Info Panel Style when selecting a dinosaur outside full-monograph navigation
  const handleSelectDinosaur = (dino: Dinosaur) => {
    if (settings.infoPanelStyle === 'separate-page') {
      handleOpenFullMonograph(dino);
      return;
    }
    setPreviewDinosaur(dino);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: settings.motionMode === 'reduced' ? 'auto' : 'smooth' });
  };

  // Navigation tab switcher
  const handleSelectTab = (tab: NavTab) => {
    if (tab === 'about') {
      setIsAboutOpen(true);
      return;
    }
    if (tab === 'atlas') {
      setAtlasInitialEra('Modern');
    }
    setCurrentTab(tab);
    setSelectedDinosaur(null);
    setPreviewDinosaur(null);
    scrollToTop();
  };

  // Filter category selection from homepage
  const handleSelectCategory = (category: string) => {
    setInitialFilter({ category });
    setSelectedDinosaur(null);
    setPreviewDinosaur(null);
    setCurrentTab('dinosaurs');
    scrollToTop();
  };

  // Filter period selection from homepage
  const handleSelectPeriod = (period: GeologicalPeriod) => {
    setInitialFilter({ period });
    setSelectedDinosaur(null);
    setPreviewDinosaur(null);
    setCurrentTab('dinosaurs');
    scrollToTop();
  };

  // Sub-navigation dispatcher from Navbar hover dropdowns
  const handleSelectSubAction = (action: NavSubAction) => {
    if (action.tab === 'about') {
      setIsAboutOpen(true);
      return;
    }
    setSelectedDinosaur(null);
    setPreviewDinosaur(null);
    setCurrentTab(action.tab);

    if (action.tab === 'dinosaurs') {
      setInitialFilter({
        category: action.category,
        period: action.period,
        classification: action.classification,
        diet: action.diet,
      });
    }
    if (action.tab === 'fossils') {
      setFossilPeriodFilter(action.fossilPeriod || 'ALL');
    }
    if (action.tab === 'timeline' && action.timelinePeriod) {
      setTimelinePeriodId(action.timelinePeriod);
    }
    if (action.tab === 'atlas') {
      setAtlasInitialEra(action.atlasEra || 'Modern');
    }
    if (action.tab === 'discoveries') {
      setSelectedStoryId(action.storyId);
    }
    if (action.tab === 'how-we-know') {
      setMethodCategory(action.methodCategory || 'ALL');
    }
    scrollToTop();
  };

  if (currentTab === 'atlas' && !selectedDinosaur) {
    return (
      <DinosaurAtlasView
        onExit={() => {
          setCurrentTab('home');
          scrollToTop();
        }}
        onSelectDinosaur={handleOpenFullMonograph}
        onOpenSettings={() => {
          setSelectedDinosaur(null);
          setPreviewDinosaur(null);
          setCurrentTab('settings');
          scrollToTop();
        }}
        initialEra={atlasInitialEra}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#0A0A0B] text-[#F2E7D5] selection:bg-[#C5A059] selection:text-[#0A0A0B] w-full max-w-full overflow-x-clip">
      {/* Sticky Navigation Header */}
      <Navbar
        currentTab={selectedDinosaur ? 'dinosaurs' : currentTab}
        onSelectTab={handleSelectTab}
        onSelectSubAction={handleSelectSubAction}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenNotebook={() => setIsNotebookOpen(true)}
        comparisonCount={selectedForComparison.length}
      />

      {/* Main Viewport */}
      <main className="flex-1">
        {/* If a dinosaur is selected, display detailed profile */}
        {selectedDinosaur ? (
          <DinosaurDetailView
            dinosaur={selectedDinosaur}
            onBack={() => setSelectedDinosaur(null)}
            onCompareWithThis={(id) => {
              if (!selectedForComparison.includes(id)) {
                handleToggleCompare(id);
              }
              setSelectedDinosaur(null);
              setCurrentTab('compare');
              scrollToTop();
            }}
            onSelectOtherDinosaur={handleOpenFullMonograph}
            allDinosaurs={DINOSAURS_DATA}
          />
        ) : (
          <>
            {/* Homepage View */}
            {currentTab === 'home' && (
              <>
                <Hero
                  onExploreDinosaurs={() => {
                    setCurrentTab('dinosaurs');
                    scrollToTop();
                  }}
                  onExploreAtlas={() => {
                    setAtlasInitialEra('Modern');
                    setCurrentTab('atlas');
                    scrollToTop();
                  }}
                  onExploreTimeline={() => {
                    setCurrentTab('timeline');
                    scrollToTop();
                  }}
                  onExploreFossils={() => {
                    setCurrentTab('fossils');
                    scrollToTop();
                  }}
                  onExploreQuiz={() => {
                    setCurrentTab('quiz');
                    scrollToTop();
                  }}
                />

                <FeaturedDinosaurs
                  dinosaurs={DINOSAURS_DATA}
                  onSelectDinosaur={handleSelectDinosaur}
                  onViewAll={() => {
                    setCurrentTab('dinosaurs');
                    scrollToTop();
                  }}
                  selectedForComparison={selectedForComparison}
                  onToggleCompare={handleToggleCompare}
                />

                <TimelinePreview
                  onSelectPeriod={handleSelectPeriod}
                  onOpenFullTimeline={() => {
                    setCurrentTab('timeline');
                    scrollToTop();
                  }}
                  onSelectDinosaur={handleSelectDinosaur}
                />

                <CategoryNav onSelectCategory={handleSelectCategory} />

                <LatestDiscoveries
                  onReadMoreStories={() => {
                    setCurrentTab('discoveries');
                    scrollToTop();
                  }}
                />
              </>
            )}

            {/* Encyclopedia / Dinosaurs Directory */}
            {currentTab === 'dinosaurs' && (
              <EncyclopediaView
                dinosaurs={DINOSAURS_DATA}
                onSelectDinosaur={handleSelectDinosaur}
                selectedForComparison={selectedForComparison}
                onToggleCompare={handleToggleCompare}
                onOpenCompareView={() => {
                  setCurrentTab('compare');
                  scrollToTop();
                }}
                initialFilter={initialFilter}
              />
            )}

            {/* Dynamic Mesozoic Paleontology Quiz Mode */}
            {currentTab === 'quiz' && (
              <QuizView
                onSelectDinosaur={handleSelectDinosaur}
                onNavigateToMap={() => {
                  setAtlasInitialEra('Modern');
                  setCurrentTab('atlas');
                  scrollToTop();
                }}
              />
            )}

            {/* Timeline View */}
            {currentTab === 'timeline' && (
              <TimelineView
                onSelectDinosaur={handleSelectDinosaur}
                onFilterEncyclopediaByPeriod={handleSelectPeriod}
                initialPeriodId={timelinePeriodId}
              />
            )}

            {/* Fossil Gallery View */}
            {currentTab === 'fossils' && (
              <FossilGalleryView initialPeriodFilter={fossilPeriodFilter} />
            )}

            {/* Biometric Dinosaur Comparison View */}
            {currentTab === 'compare' && (
              <ComparisonView
                selectedIds={selectedForComparison}
                onToggleDino={handleToggleCompare}
                onClearAll={handleClearComparison}
                onSelectDinosaur={handleSelectDinosaur}
              />
            )}

            {/* "How We Know" Scientific Evidence View */}
            {currentTab === 'how-we-know' && (
              <HowWeKnowView initialCategory={methodCategory} />
            )}

            {/* Historic Discovery Stories View */}
            {currentTab === 'discoveries' && (
              <DiscoveryStoriesView initialStoryId={selectedStoryId} />
            )}

            {/* Atlas Settings Tab */}
            {currentTab === 'settings' && <SettingsView />}
          </>
        )}
      </main>

      {/* Info Panel Preview Overlay when Default Info Panel Style is Side Panel or Floating Card */}
      {!selectedDinosaur && previewDinosaur && (
        <>
          {settings.infoPanelStyle === 'side-panel' ? (
            <aside
              id="global-dino-side-panel"
              className="fixed top-20 right-0 bottom-0 z-40 w-full max-w-md bg-[#151518] border-l border-[#2A2A2E] shadow-2xl flex flex-col overflow-y-auto"
            >
              <div className="p-5 border-b border-[#2A2A2E] flex items-center justify-between gap-3">
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">
                    Specimen Quick Dossier · {previewDinosaur.period}
                  </div>
                  <h2 className="font-sans text-xl font-bold text-[#F2E7D5] mt-0.5">
                    {previewDinosaur.commonName}
                  </h2>
                  <div className="font-sans italic text-xs text-[#A19B8F]">
                    {previewDinosaur.name}
                  </div>
                </div>
                <button
                  onClick={() => setPreviewDinosaur(null)}
                  className="p-2 rounded-lg bg-[#1A1D20] hover:bg-[#27272A] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E] cursor-pointer"
                  aria-label="Close side dossier"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-5 space-y-5 flex-1">
                <div className="rounded-xl overflow-hidden border border-[#2A2A2E] bg-[#0A0A0B]">
                  <DinosaurThumbnail dino={previewDinosaur} aspectRatio="aspect-video" />
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#1A1D20] border border-[#2A2A2E]">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#A19B8F]">
                      <Ruler className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Length</span>
                    </div>
                    <div className="font-mono font-bold text-[#F2E7D5] mt-1">
                      {formatLength(previewDinosaur.length, settings.unitSystem, 'long')}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-[#1A1D20] border border-[#2A2A2E]">
                    <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wider text-[#A19B8F]">
                      <Scale className="w-3.5 h-3.5 text-[#F59E0B]" />
                      <span>Body Mass</span>
                    </div>
                    <div className="font-mono font-bold text-[#F2E7D5] mt-1">
                      {formatMass(previewDinosaur.mass, settings.unitSystem, 'long')}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-[#A19B8F] border-y border-[#2A2A2E] py-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>
                      Epoch: <strong className="text-[#F2E7D5]">{previewDinosaur.epoch}</strong> ({previewDinosaur.age})
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>
                      Found in <strong className="text-[#F2E7D5]">{previewDinosaur.locations.join(', ')}</strong>
                    </span>
                  </div>
                </div>

                <p className="text-sm text-[#F2E7D5]/90 leading-relaxed">
                  {previewDinosaur.description.overview}
                </p>
              </div>

              <div className="p-5 border-t border-[#2A2A2E] flex items-center gap-3">
                <button
                  onClick={() => handleToggleCompare(previewDinosaur.id)}
                  className="px-4 py-2.5 rounded-lg bg-[#1A1D20] hover:bg-[#27272A] text-[#F2E7D5] border border-[#2A2A2E] text-xs font-semibold cursor-pointer"
                >
                  {selectedForComparison.includes(previewDinosaur.id) ? 'In Compare' : '+ Compare'}
                </button>
                <button
                  id="btn-open-full-monograph-side"
                  onClick={() => handleOpenFullMonograph(previewDinosaur)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>Open Full Page</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </aside>
          ) : (
            <div
              id="global-dino-floating-card"
              className="fixed bottom-6 left-4 sm:left-6 z-40 w-[calc(100vw-32px)] sm:w-[360px] bg-[#151518] border border-[#F59E0B]/60 rounded-2xl p-4 shadow-2xl space-y-3"
            >
              <div className="flex items-start gap-3">
                <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#2A2A2E] flex-shrink-0 bg-[#0A0A0B]">
                  <DinosaurThumbnail dino={previewDinosaur} aspectRatio="aspect-square" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F59E0B]">
                      {previewDinosaur.period} · {previewDinosaur.diet}
                    </span>
                    <button
                      onClick={() => setPreviewDinosaur(null)}
                      className="p-0.5 text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
                      aria-label="Close floating species card"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <h3 className="font-sans text-base font-bold text-[#F2E7D5] truncate">
                    {previewDinosaur.commonName}
                  </h3>
                  <p className="font-sans text-xs italic text-[#A19B8F] truncate">
                    {previewDinosaur.name}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-mono text-[#F2E7D5] bg-[#1A1D20] border border-[#2A2A2E] rounded-lg px-3 py-2">
                <span>{formatLength(previewDinosaur.length, settings.unitSystem)}</span>
                <span>{formatMass(previewDinosaur.mass, settings.unitSystem)}</span>
                <span className="truncate max-w-[120px] font-sans text-[#A19B8F]">
                  {previewDinosaur.locations[0]}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleToggleCompare(previewDinosaur.id)}
                  className="px-3 py-2 rounded-lg bg-[#1A1D20] hover:bg-[#27272A] text-[#F2E7D5] border border-[#2A2A2E] text-xs font-semibold cursor-pointer"
                >
                  {selectedForComparison.includes(previewDinosaur.id) ? 'Added' : 'Compare'}
                </button>
                <button
                  id="btn-open-full-monograph-floating"
                  onClick={() => handleOpenFullMonograph(previewDinosaur)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  <span>Full Monograph</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Substantial Museum Footer */}
      <Footer
        onSelectTab={handleSelectTab}
        onOpenAboutModal={() => setIsAboutOpen(true)}
      />

      {/* Global Search Modal (Ctrl+K) */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectDinosaur={handleSelectDinosaur}
        onSelectTab={handleSelectTab}
      />

      {/* Institutional About Modal */}
      <AboutModal isOpen={isAboutOpen} onClose={() => setIsAboutOpen(false)} />

      {/* Researcher Field Notebook Modal */}
      <FieldNotebookModal
        isOpen={isNotebookOpen}
        onClose={() => setIsNotebookOpen(false)}
        onSelectDinosaur={handleOpenFullMonograph}
      />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <SettingsProvider>
          <NotebookProvider>
            <AppContent />
          </NotebookProvider>
        </SettingsProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
