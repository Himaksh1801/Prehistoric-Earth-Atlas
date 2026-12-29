import React, { useState, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  Scale,
  Compass,
  Globe2,
  Clock,
  BookOpen,
  Layers,
  Brain,
  ChevronDown,
  ChevronRight,
  Sparkles,
  Landmark,
  Flame,
  Microscope,
  MapPin,
  SlidersHorizontal,
  Bookmark,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useNotebook } from '../context/NotebookContext';
import { GeologicalPeriod } from '../types';
import { AtlasEraFilter } from './DinosaurAtlasView';

export type NavTab =
  | 'home'
  | 'dinosaurs'
  | 'atlas'
  | 'quiz'
  | 'timeline'
  | 'fossils'
  | 'compare'
  | 'discoveries'
  | 'how-we-know'
  | 'settings'
  | 'about';

export interface NavSubAction {
  tab: NavTab;
  period?: GeologicalPeriod;
  classification?: string;
  diet?: string;
  category?: string;
  fossilPeriod?: string;
  timelinePeriod?: GeologicalPeriod;
  atlasEra?: AtlasEraFilter;
  storyId?: string;
  methodCategory?: string;
}

interface NavDropdownItem {
  label: string;
  description: string;
  icon: React.ReactNode;
  action: NavSubAction;
}

interface NavSectionConfig {
  id: NavTab;
  label: string;
  icon: React.ReactNode;
  alignRight?: boolean;
  dropdownTitle: string;
  dropdownItems: NavDropdownItem[];
}

interface NavbarProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  onSelectSubAction?: (action: NavSubAction) => void;
  onOpenSearch: () => void;
  onOpenNotebook?: () => void;
  comparisonCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onSelectSubAction,
  onOpenSearch,
  onOpenNotebook,
  comparisonCount,
}) => {
  const { theme } = useTheme();
  const { bookmarks, savedPlaces } = useNotebook();
  const isDark = theme === 'dark';
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<NavTab | null>(null);
  const [expandedMobileNav, setExpandedMobileNav] = useState<NavTab | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: NavSectionConfig[] = [
    {
      id: 'home',
      label: 'HOME',
      icon: <Landmark className="w-3.5 h-3.5" />,
      dropdownTitle: 'Museum Entrance',
      dropdownItems: [
        {
          label: 'Museum Hall (Home)',
          description: 'Return to main exhibition entrance',
          icon: <Landmark className="w-3.5 h-3.5" />,
          action: { tab: 'home' },
        },
        {
          label: 'Featured Specimens',
          description: 'View premier curated Mesozoic species',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'home' },
        },
      ],
    },
    {
      id: 'dinosaurs',
      label: '50 DINOSAURS',
      icon: <Compass className="w-3.5 h-3.5" />,
      dropdownTitle: 'Taxonomic Encyclopedia',
      dropdownItems: [
        {
          label: 'All 50 Species',
          description: 'Browse full Mesozoic taxonomic index',
          icon: <Compass className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs' },
        },
        {
          label: 'Triassic Pioneers',
          description: '252–201 MA early archosaurs & theropods',
          icon: <Flame className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs', period: 'Triassic' },
        },
        {
          label: 'Jurassic Giants',
          description: '201–145 MA sauropods & armored titans',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs', period: 'Jurassic' },
        },
        {
          label: 'Cretaceous Apexes',
          description: '145–66 MA tyrannosaurs & ceratopsians',
          icon: <Layers className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs', period: 'Cretaceous' },
        },
        {
          label: 'Theropod Predators',
          description: 'Filter carnivorous bipedal clades',
          icon: <Compass className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs', classification: 'Theropoda' },
        },
        {
          label: 'Herbivore Taxa',
          description: 'Sauropods, ornithopods & armored grazers',
          icon: <Layers className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs', diet: 'Herbivore' },
        },
      ],
    },
    {
      id: 'atlas',
      label: 'DINOSAUR ATLAS',
      icon: <Globe2 className="w-3.5 h-3.5" />,
      dropdownTitle: 'D3 3D Fossil Globe',
      dropdownItems: [
        {
          label: '3D Globe (All 50 Sites)',
          description: 'Interactive D3 orthographic globe & excavation index',
          icon: <Globe2 className="w-3.5 h-3.5" />,
          action: { tab: 'atlas', atlasEra: 'Modern' },
        },
        {
          label: 'Triassic Sites (252–201 MA)',
          description: 'Filter globe pins to early Mesozoic sites',
          icon: <MapPin className="w-3.5 h-3.5" />,
          action: { tab: 'atlas', atlasEra: 'Triassic' },
        },
        {
          label: 'Jurassic Sites (201–145 MA)',
          description: 'Morrison, Solnhofen & Tendaguru quarries',
          icon: <MapPin className="w-3.5 h-3.5" />,
          action: { tab: 'atlas', atlasEra: 'Jurassic' },
        },
        {
          label: 'Cretaceous Sites (145–66 MA)',
          description: 'Hell Creek, Kem Kem & Patagonia digs',
          icon: <MapPin className="w-3.5 h-3.5" />,
          action: { tab: 'atlas', atlasEra: 'Cretaceous' },
        },
      ],
    },
    {
      id: 'timeline',
      label: 'TIMELINE',
      icon: <Clock className="w-3.5 h-3.5" />,
      dropdownTitle: 'Deep-Time Chronology',
      dropdownItems: [
        {
          label: 'Triassic Era (252–201 MA)',
          description: 'Dawn of dinosaurs & Pangaea breakup',
          icon: <Clock className="w-3.5 h-3.5" />,
          action: { tab: 'timeline', timelinePeriod: 'Triassic' },
        },
        {
          label: 'Jurassic Era (201–145 MA)',
          description: 'Golden age of sauropod diversity',
          icon: <Clock className="w-3.5 h-3.5" />,
          action: { tab: 'timeline', timelinePeriod: 'Jurassic' },
        },
        {
          label: 'Cretaceous Era (145–66 MA)',
          description: 'Flowering ecosystems & K–Pg boundary',
          icon: <Flame className="w-3.5 h-3.5" />,
          action: { tab: 'timeline', timelinePeriod: 'Cretaceous' },
        },
      ],
    },
    {
      id: 'fossils',
      label: 'FOSSILS',
      icon: <Layers className="w-3.5 h-3.5" />,
      dropdownTitle: 'Holotype Specimen Vault',
      dropdownItems: [
        {
          label: 'All Museum Specimens',
          description: 'Full catalog of mounted holotypes',
          icon: <Landmark className="w-3.5 h-3.5" />,
          action: { tab: 'fossils', fossilPeriod: 'ALL' },
        },
        {
          label: 'Cretaceous Holotypes',
          description: 'Sue T. rex, Borealopelta & Fighting Dinosaurs',
          icon: <Landmark className="w-3.5 h-3.5" />,
          action: { tab: 'fossils', fossilPeriod: 'Cretaceous' },
        },
        {
          label: 'Jurassic Holotypes',
          description: 'Berlin Archaeopteryx & Diplodocus mount',
          icon: <Landmark className="w-3.5 h-3.5" />,
          action: { tab: 'fossils', fossilPeriod: 'Jurassic' },
        },
      ],
    },
    {
      id: 'quiz',
      label: 'QUIZ',
      icon: <Brain className="w-3.5 h-3.5" />,
      dropdownTitle: 'Field Paleontology Exam',
      dropdownItems: [
        {
          label: 'Start Interactive Quiz',
          description: 'Test species ID, stratigraphy & diet facts',
          icon: <Brain className="w-3.5 h-3.5" />,
          action: { tab: 'quiz' },
        },
        {
          label: 'Explore Study Archive',
          description: 'Review all 50 species before testing',
          icon: <Compass className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs' },
        },
      ],
    },
    {
      id: 'compare',
      label: 'COMPARE',
      icon: <Scale className="w-3.5 h-3.5" />,
      dropdownTitle: 'Biometric Scale Arena',
      dropdownItems: [
        {
          label: 'Size & Mass Visualizer',
          description:
            comparisonCount > 0
              ? `${comparisonCount} species staged against human scale`
              : 'Compare length, height & tonnage',
          icon: <Scale className="w-3.5 h-3.5" />,
          action: { tab: 'compare' },
        },
        {
          label: 'Add More Species',
          description: 'Select up to 4 taxa from the index',
          icon: <Compass className="w-3.5 h-3.5" />,
          action: { tab: 'dinosaurs' },
        },
      ],
    },
    {
      id: 'discoveries',
      label: 'DISCOVERIES',
      icon: <BookOpen className="w-3.5 h-3.5" />,
      alignRight: true,
      dropdownTitle: 'Expedition Chronicles',
      dropdownItems: [
        {
          label: 'All Discovery Stories',
          description: 'Long-form historical expedition dispatches',
          icon: <BookOpen className="w-3.5 h-3.5" />,
          action: { tab: 'discoveries' },
        },
        {
          label: 'Unearthing Tyrannosaurus rex',
          description: 'Barnum Brown & Hell Creek (1902)',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'discoveries', storyId: 'discovery-tyrannosaurus-rex' },
        },
        {
          label: 'Feathered Revolution of Liaoning',
          description: 'Sinosauropteryx & Yixian ash beds (1996)',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'discoveries', storyId: 'feathered-revolution-liaoning' },
        },
        {
          label: 'Reborn Spinosaurus Tail',
          description: 'Kem Kem aquatic breakthrough (2020)',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'discoveries', storyId: 'mystery-of-spinosaurus' },
        },
      ],
    },
    {
      id: 'how-we-know',
      label: 'HOW WE KNOW',
      icon: <Microscope className="w-3.5 h-3.5" />,
      alignRight: true,
      dropdownTitle: 'Empirical Methodology',
      dropdownItems: [
        {
          label: 'All Scientific Methods',
          description: 'How fossils reveal biology & behavior',
          icon: <Microscope className="w-3.5 h-3.5" />,
          action: { tab: 'how-we-know', methodCategory: 'ALL' },
        },
        {
          label: 'Comparative Anatomy',
          description: 'Osteology, biomechanics & bite forces',
          icon: <Compass className="w-3.5 h-3.5" />,
          action: { tab: 'how-we-know', methodCategory: 'Anatomy' },
        },
        {
          label: 'Biochemistry & Color',
          description: 'Melanosomes & molecular paleobiology',
          icon: <Sparkles className="w-3.5 h-3.5" />,
          action: { tab: 'how-we-know', methodCategory: 'Biochemistry' },
        },
        {
          label: 'Geology & Radiometric Dating',
          description: 'Isotope geochronology & stratigraphy',
          icon: <Clock className="w-3.5 h-3.5" />,
          action: { tab: 'how-we-know', methodCategory: 'Geology & Dating' },
        },
        {
          label: 'CT & Digital Imaging',
          description: 'Synchrotron scans & endocasts',
          icon: <Layers className="w-3.5 h-3.5" />,
          action: { tab: 'how-we-know', methodCategory: 'Imaging & Digital' },
        },
      ],
    },
    {
      id: 'settings',
      label: 'SETTINGS',
      icon: <SlidersHorizontal className="w-3.5 h-3.5" />,
      alignRight: true,
      dropdownTitle: 'Atlas Preferences',
      dropdownItems: [
        {
          label: 'All Display & Accessibility Settings',
          description: 'Contrast, motion comfort, panel layout & units',
          icon: <SlidersHorizontal className="w-3.5 h-3.5" />,
          action: { tab: 'settings' },
        },
      ],
    },
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setHoveredNav(null);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubItemClick = (action: NavSubAction) => {
    setHoveredNav(null);
    setMobileMenuOpen(false);
    if (onSelectSubAction) {
      onSelectSubAction(action);
    } else {
      onSelectTab(action.tab);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-navigation"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#0A0A0B]/95 backdrop-blur-md border-b border-[#2A2A2E] shadow-2xl shadow-black/80 py-2.5'
          : 'bg-[#0A0A0B]/85 backdrop-blur-sm border-b border-[#2A2A2E]/70 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
        {/* Brand / Logo */}
        <button
          id="nav-brand-logo"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer min-w-0 max-w-[60%] sm:max-w-none flex-shrink"
        >
          <div className="h-9 w-12 sm:h-12 sm:w-20 rounded-lg overflow-hidden border border-[#C5A059]/60 shadow-md group-hover:border-[#DFBE7B] transition-all bg-[#070b14] p-0.5 flex items-center justify-center flex-shrink-0">
            <img
              src="/assets/atlas-emblem.jpg"
              alt="Prehistoric Earth Atlas Logo"
              className="w-full h-full object-contain rounded-[6px] group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="min-w-0 flex-1 max-w-[190px] sm:max-w-[240px]">
            <div className="font-sans text-xs sm:text-sm xl:text-base tracking-[0.04em] sm:tracking-[0.08em] font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors leading-tight truncate">
              PREHISTORIC EARTH ATLAS
            </div>
            <div className="text-[9px] sm:text-[10px] tracking-wider text-[#C5A059] uppercase font-sans font-medium truncate mt-0.5">
              The Prehistoric Wonders of the World
            </div>
          </div>
        </button>

        {/* Desktop Nav Links with Per-Section Hover Dropdown Menus */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Main navigation">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            const isHovered = hoveredNav === item.id;
            return (
              <div
                key={item.id}
                className="relative"
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav((prev) => (prev === item.id ? null : prev))}
              >
                <button
                  id={`nav-link-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  onFocus={() => setHoveredNav(item.id)}
                  aria-expanded={isHovered}
                  aria-haspopup="menu"
                  className={`px-2 py-1.5 2xl:px-2.5 rounded-md text-[10.5px] 2xl:text-[11px] tracking-wider font-semibold transition-all relative flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                    isHovered
                      ? 'bg-[#F59E0B] text-zinc-950 border border-[#FBBF24] shadow-[0_0_14px_rgba(245,158,11,0.35)]'
                      : isActive
                        ? isDark
                          ? 'text-amber-300 bg-amber-500/15 border border-amber-500/60 shadow-[0_0_12px_rgba(245,158,11,0.18)]'
                          : 'text-amber-800 bg-amber-100/90 border border-amber-400 shadow-sm'
                        : isDark
                          ? 'text-slate-200 border border-transparent'
                          : 'text-slate-700 border border-transparent'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.id === 'compare' && comparisonCount > 0 && (
                    <span
                      className={`ml-0.5 px-1.5 py-0.2 text-[10px] font-bold rounded-full ${
                        isHovered
                          ? 'bg-zinc-950 text-amber-400'
                          : isDark
                            ? 'bg-amber-500 text-black'
                            : 'bg-amber-600 text-white'
                      }`}
                    >
                      {comparisonCount}
                    </span>
                  )}
                  <ChevronDown
                    className={`w-3 h-3 opacity-80 transition-transform duration-200 ${
                      isHovered ? 'rotate-180 opacity-100' : ''
                    }`}
                  />
                </button>

                {/* Hover Dropdown Panel with seamless pt-2 bridge */}
                {isHovered && (
                  <div
                    role="menu"
                    aria-label={`${item.label} submenu`}
                    className={`absolute top-full pt-2 z-50 w-72 animate-in fade-in slide-in-from-top-1 duration-150 ${
                      item.alignRight ? 'right-0' : 'left-0'
                    }`}
                  >
                    <div
                      className={`rounded-xl border p-2 shadow-2xl backdrop-blur-xl ${
                        isDark
                          ? 'bg-[#1A1D20] border-amber-500/50 shadow-black/90'
                          : 'bg-white border-amber-300 shadow-slate-900/15'
                      }`}
                    >
                      <div
                        className={`px-3 py-1.5 mb-1 border-b text-[10px] font-bold uppercase tracking-widest flex items-center justify-between ${
                          isDark
                            ? 'border-amber-500/30 text-amber-400'
                            : 'border-amber-200 text-amber-700'
                        }`}
                      >
                        <span>{item.dropdownTitle}</span>
                        <span className="opacity-80">{item.icon}</span>
                      </div>

                      <div className="space-y-0.5">
                        {item.dropdownItems.map((sub) => (
                          <button
                            key={sub.label}
                            role="menuitem"
                            onClick={() => handleSubItemClick(sub.action)}
                            className={`w-full text-left px-3 py-2 rounded-lg transition-colors flex items-start gap-2.5 cursor-pointer group/sub ${
                              isDark
                                ? 'text-slate-100 hover:bg-[#F59E0B] hover:text-zinc-950'
                                : 'text-slate-900 hover:bg-[#F59E0B] hover:text-zinc-950'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex-shrink-0 transition-colors ${
                                isDark
                                  ? 'text-amber-400 group-hover/sub:text-zinc-950'
                                  : 'text-amber-600 group-hover/sub:text-zinc-950'
                              }`}
                            >
                              {sub.icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div
                                className={`text-xs font-semibold leading-tight flex items-center justify-between transition-colors ${
                                  isDark
                                    ? 'text-white group-hover/sub:text-zinc-950'
                                    : 'text-slate-900 group-hover/sub:text-zinc-950'
                                }`}
                              >
                                <span className="truncate">{sub.label}</span>
                                <ChevronRight className="w-3 h-3 opacity-0 group-hover/sub:opacity-100 group-hover/sub:text-zinc-950 transition-opacity flex-shrink-0 ml-1" />
                              </div>
                              <div
                                className={`text-[11px] mt-0.5 leading-snug line-clamp-1 transition-colors ${
                                  isDark
                                    ? 'text-slate-300 group-hover/sub:text-zinc-900'
                                    : 'text-slate-600 group-hover/sub:text-zinc-900'
                                }`}
                              >
                                {sub.description}
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Actions (Global Search & Mobile Toggle) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
          <button
            id="nav-global-search-btn"
            onClick={onOpenSearch}
            className="flex items-center gap-1.5 sm:gap-2 p-1.5 sm:px-3 sm:py-1.5 text-xs rounded-lg bg-[#151518] border border-[#2A2A2E] hover:border-[#C5A059] text-[#A19B8F] hover:text-[#F2E7D5] transition-all shadow-sm cursor-pointer"
            title="Search dinosaurs, fossils, locations (Ctrl+K)"
          >
            <Search className="w-4 h-4 text-[#C5A059]" />
            <span className="hidden md:inline text-[11px] text-[#A19B8F]">Search Atlas...</span>
            <kbd className="hidden md:inline-block px-1.5 py-0.5 text-[9px] bg-[#1E1E24] text-[#A19B8F] rounded border border-[#2A2A2E] font-mono">
              ⌘K
            </kbd>
          </button>

          {/* Local Field Notebook Button */}
          <button
            id="nav-field-notebook-btn"
            type="button"
            onClick={() => onOpenNotebook?.()}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs rounded-lg bg-[#151518] border border-[#2A2A2E] hover:border-[#F59E0B] text-[#F2E7D5] transition-all shadow-sm cursor-pointer"
            title="Open Field Notebook"
          >
            <Bookmark className="w-3.5 h-3.5 text-[#C5A059]" />
            <span className="hidden md:inline text-[11px] font-semibold">Notebook</span>
            {bookmarks.length + savedPlaces.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-zinc-950 text-[10px] font-bold">
                {bookmarks.length + savedPlaces.length}
              </span>
            )}
          </button>

          {/* Mobile hamburger button */}
          <button
            id="nav-mobile-toggle-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-1.5 sm:p-2 rounded-lg bg-[#151518] border border-[#2A2A2E] text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div
          id="nav-mobile-menu"
          className="xl:hidden bg-[#151518] border-b border-[#2A2A2E] px-4 pt-3 pb-6 space-y-2 mt-2 animate-in fade-in slide-in-from-top-2 duration-200 max-h-[80vh] overflow-y-auto"
        >
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            const isExpanded = expandedMobileNav === item.id;
            return (
              <div key={item.id} className="space-y-1">
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleNavClick(item.id)}
                    className={`flex-1 flex items-center justify-between px-3.5 py-2.5 rounded-md text-xs tracking-wider font-semibold text-left transition-colors cursor-pointer ${
                      isActive
                        ? isDark
                          ? 'text-amber-400 bg-amber-500/15 border border-amber-500/40'
                          : 'text-amber-900 bg-amber-100 border border-amber-400'
                        : isDark
                          ? 'text-slate-200 hover:bg-[#F59E0B] hover:text-zinc-950'
                          : 'text-slate-700 hover:bg-[#F59E0B] hover:text-zinc-950'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      {item.icon}
                      {item.label}
                    </span>
                    {item.id === 'compare' && comparisonCount > 0 && (
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${
                          isDark ? 'bg-amber-500 text-black' : 'bg-amber-600 text-white'
                        }`}
                      >
                        {comparisonCount} selected
                      </span>
                    )}
                  </button>
                  <button
                    onClick={() =>
                      setExpandedMobileNav((prev) => (prev === item.id ? null : item.id))
                    }
                    aria-label={`Expand ${item.label} submenu`}
                    className={`p-2.5 rounded-md border cursor-pointer transition-colors ${
                      isDark
                        ? 'border-[#3F3F46] text-slate-300 hover:bg-[#F59E0B] hover:text-zinc-950 hover:border-[#F59E0B]'
                        : 'border-slate-200 text-slate-600 hover:bg-[#F59E0B] hover:text-zinc-950 hover:border-[#F59E0B]'
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div
                    className={`ml-4 pl-3 border-l space-y-1 py-1 ${
                      isDark ? 'border-amber-500/40' : 'border-amber-300'
                    }`}
                  >
                    {item.dropdownItems.map((sub) => (
                      <button
                        key={sub.label}
                        onClick={() => handleSubItemClick(sub.action)}
                        className={`w-full text-left px-3 py-1.5 rounded-md text-xs flex items-center gap-2 cursor-pointer transition-colors group/msub ${
                          isDark
                            ? 'text-slate-300 hover:bg-[#F59E0B] hover:text-zinc-950'
                            : 'text-slate-700 hover:bg-[#F59E0B] hover:text-zinc-950'
                        }`}
                      >
                        <span
                          className={
                            isDark
                              ? 'text-amber-400 group-hover/msub:text-zinc-950'
                              : 'text-amber-600 group-hover/msub:text-zinc-950'
                          }
                        >
                          {sub.icon}
                        </span>
                        <span className="font-medium">{sub.label}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="pt-2 border-t border-white/10 space-y-1">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenNotebook?.();
              }}
              className="w-full text-left px-3.5 py-2 text-xs text-amber-400 hover:text-amber-300 font-semibold flex items-center gap-2 cursor-pointer"
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="truncate">
                Field Notebook ({bookmarks.length + savedPlaces.length})
              </span>
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full text-left px-3.5 py-2 text-xs text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
            >
              About the Museum &amp; Scientific References
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

