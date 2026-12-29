import React, { useState, useMemo, useEffect } from 'react';
import { Dinosaur, GeologicalPeriod, DietType, DinosaurClassification, Continent } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { useSettings } from '../context/SettingsContext';
import { formatLength } from '../utils/unitFormatters';
import { filterDinosaurs } from '../utils/taxonomyFilters';
import { SPECIAL_MESOZOIC_REPTILES } from '../data/dinosaurs';
import { Search, Filter, X, RotateCcw, Scale, Check, ArrowRight, Ruler, Utensils, MapPin } from 'lucide-react';

interface EncyclopediaViewProps {
  dinosaurs: Dinosaur[];
  onSelectDinosaur: (dino: Dinosaur) => void;
  selectedForComparison: string[];
  onToggleCompare: (id: string) => void;
  onOpenCompareView: () => void;
  initialFilter?: {
    category?: string;
    period?: GeologicalPeriod;
    classification?: string;
    diet?: string;
  };
}

export const EncyclopediaView: React.FC<EncyclopediaViewProps> = ({
  dinosaurs,
  onSelectDinosaur,
  selectedForComparison,
  onToggleCompare,
  onOpenCompareView,
  initialFilter,
}) => {
  const { settings } = useSettings();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPeriod, setSelectedPeriod] = useState<string>(initialFilter?.period || 'ALL');
  const [selectedDiet, setSelectedDiet] = useState<string>(initialFilter?.diet || 'ALL');
  const [selectedClassification, setSelectedClassification] = useState<string>(initialFilter?.classification || 'ALL');
  const [selectedContinent, setSelectedContinent] = useState<string>('ALL');
  const [selectedSize, setSelectedSize] = useState<string>('ALL');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialFilter?.category || 'ALL');
  const [sortBy, setSortBy] = useState<'name' | 'length-desc' | 'length-asc' | 'mass-desc' | 'year-desc'>('name');
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  useEffect(() => {
    if (!initialFilter) return;
    setSelectedPeriod(initialFilter.period || 'ALL');
    setSelectedCategory(initialFilter.category || 'ALL');
    setSelectedClassification(initialFilter.classification || 'ALL');
    setSelectedDiet(initialFilter.diet || 'ALL');
    setSelectedContinent('ALL');
    setSelectedSize('ALL');
    setSearchQuery('');
  }, [initialFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedPeriod('ALL');
    setSelectedDiet('ALL');
    setSelectedClassification('ALL');
    setSelectedContinent('ALL');
    setSelectedSize('ALL');
    setSelectedCategory('ALL');
    setSortBy('name');
  };

  const filteredDinosaurs = useMemo(() => {
    const needsExtendedReptiles =
      selectedCategory === 'Flying reptiles' ||
      selectedCategory === 'Marine reptiles' ||
      selectedClassification === 'Pterosauria' ||
      selectedClassification === 'Mosasauroidea';
    const sourceList = needsExtendedReptiles
      ? [...dinosaurs, ...SPECIAL_MESOZOIC_REPTILES]
      : dinosaurs;

    return filterDinosaurs(sourceList, {
      searchQuery,
      period: selectedPeriod,
      diet: selectedDiet,
      classification: selectedClassification,
      continent: selectedContinent,
      size: selectedSize,
      category: selectedCategory,
      sortBy,
    });
  }, [
    dinosaurs,
    searchQuery,
    selectedPeriod,
    selectedDiet,
    selectedClassification,
    selectedContinent,
    selectedSize,
    selectedCategory,
    sortBy,
  ]);

  const getPeriodBadge = (period: GeologicalPeriod) => {
    switch (period) {
      case 'Triassic':
        return 'text-[#C5A059] bg-[#1E1E24] border-[#C5A059]/40';
      case 'Jurassic':
        return 'text-[#DFBE7B] bg-[#151518] border-[#C5A059]/50';
      case 'Cretaceous':
        return 'text-[#F2E7D5] bg-[#151518] border-[#2A2A2E]';
    }
  };

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedPeriod !== 'ALL' ||
    selectedDiet !== 'ALL' ||
    selectedClassification !== 'ALL' ||
    selectedContinent !== 'ALL' ||
    selectedSize !== 'ALL' ||
    selectedCategory !== 'ALL';

  return (
    <div id="encyclopedia-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Top Banner */}
      <div className="mb-10 text-center sm:text-left">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          THE PREHISTORIC WONDERS OF THE WORLD
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
          Prehistoric Earth Atlas
        </h1>
        <p className="text-sm text-[#A19B8F] mt-2 max-w-3xl">
          Explore all 50 taxonomically classified species of the Mesozoic Era. Search by anatomical clade, geographical continent, dietary niche, or geological stratum.
        </p>
      </div>

      {/* Prominent Search Bar */}
      <div className="relative mb-8">
        <div className="relative flex items-center">
          <Search className="absolute left-4 w-5 h-5 text-[#C5A059] pointer-events-none" />
          <input
            id="encyclopedia-search-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dinosaurs, species, fossils, locations, formations, or family..."
            className="w-full pl-12 pr-12 py-3.5 bg-[#151518] border border-[#2A2A2E] focus:border-[#C5A059] rounded-xl text-[#F2E7D5] placeholder-[#A19B8F]/50 text-sm sm:text-base outline-none transition-all shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 p-1 rounded-md text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Filters Toolbar */}
      <div className="bg-[#151518] border border-[#2A2A2E] rounded-xl p-5 mb-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#F2E7D5]">
            <Filter className="w-4 h-4 text-[#C5A059]" />
            <span>Refine By Taxonomy & Morphology</span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                onClick={resetFilters}
                className="flex items-center gap-1 text-xs text-[#C5A059] hover:text-[#DFBE7B] cursor-pointer font-medium"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset All Filters</span>
              </button>
            )}

            {/* Sort Selector */}
            <div className="flex items-center gap-2 text-xs text-[#A19B8F]">
              <span>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#1E1E24] text-[#F2E7D5] border border-[#2A2A2E] rounded-md px-2.5 py-1 text-xs outline-none cursor-pointer"
              >
                <option value="name">Alphabetical (A–Z)</option>
                <option value="length-desc">Length (Longest First)</option>
                <option value="length-asc">Length (Shortest First)</option>
                <option value="mass-desc">Mass (Heaviest First)</option>
                <option value="year-desc">Discovery Year (Recent First)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          {/* Period Filter */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Geological Period
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Periods</option>
              <option value="Triassic">Triassic (252–201 Ma)</option>
              <option value="Jurassic">Jurassic (201–145 Ma)</option>
              <option value="Cretaceous">Cretaceous (145–66 Ma)</option>
            </select>
          </div>

          {/* Diet Filter */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Dietary Niche
            </label>
            <select
              value={selectedDiet}
              onChange={(e) => setSelectedDiet(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Diets</option>
              <option value="Carnivore">Carnivore</option>
              <option value="Herbivore">Herbivore</option>
              <option value="Omnivore">Omnivore</option>
              <option value="Piscivore">Piscivore (Fish)</option>
            </select>
          </div>

          {/* Classification */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Major Clade
            </label>
            <select
              value={selectedClassification}
              onChange={(e) => setSelectedClassification(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Clades</option>
              <option value="Theropoda">Theropoda</option>
              <option value="Sauropodomorpha">Sauropodomorpha</option>
              <option value="Thyreophora">Thyreophora (Armored)</option>
              <option value="Marginocephalia">Marginocephalia (Frilled/Dome)</option>
              <option value="Ornithopoda">Ornithopoda (Duckbills)</option>
              <option value="Pterosauria">Pterosauria (Winged)</option>
              <option value="Mosasauroidea">Mosasauroidea (Marine)</option>
            </select>
          </div>

          {/* Continent */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Continent
            </label>
            <select
              value={selectedContinent}
              onChange={(e) => setSelectedContinent(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Continents</option>
              <option value="North America">North America</option>
              <option value="South America">South America</option>
              <option value="Europe">Europe</option>
              <option value="Asia">Asia</option>
              <option value="Africa">Africa</option>
              <option value="Oceania">Oceania</option>
            </select>
          </div>

          {/* Size */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Length / Scale
            </label>
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Sizes</option>
              <option value="small">
                {settings.unitSystem === 'imperial' ? 'Small (< 10 ft)' : 'Small (< 3 meters)'}
              </option>
              <option value="medium">
                {settings.unitSystem === 'imperial' ? 'Medium (10 – 26 ft)' : 'Medium (3 – 8 meters)'}
              </option>
              <option value="large">
                {settings.unitSystem === 'imperial' ? 'Large (26 – 49 ft)' : 'Large (8 – 15 meters)'}
              </option>
              <option value="colossal">
                {settings.unitSystem === 'imperial' ? 'Colossal (> 49 ft)' : 'Colossal (> 15 meters)'}
              </option>
            </select>
          </div>

          {/* Category Tag */}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold mb-1">
              Curated Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-[#1E1E24] border border-[#2A2A2E] text-xs text-[#F2E7D5] rounded-lg p-2 outline-none cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              <option value="Carnivores">Carnivores</option>
              <option value="Herbivores">Herbivores</option>
              <option value="Omnivores">Omnivores</option>
              <option value="Flying reptiles">Flying Reptiles</option>
              <option value="Marine reptiles">Marine Reptiles</option>
              <option value="Early dinosaurs">Early Dinosaurs</option>
              <option value="Late dinosaurs">Late Dinosaurs</option>
              <option value="Newly discovered species">Newly Discovered</option>
            </select>
          </div>
        </div>
      </div>

      {/* Comparison Floating Sticky Bar if items are selected */}
      {selectedForComparison.length > 0 && (
        <div className="fixed bottom-6 right-6 z-40 bg-[#151518] border border-[#C5A059] rounded-xl p-3 shadow-2xl shadow-black/90 flex items-center gap-3 backdrop-blur-md animate-in slide-in-from-bottom-3 duration-200">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#F2E7D5]">
            <Scale className="w-4 h-4 text-[#C5A059]" />
            <span>{selectedForComparison.length} Dinosaurs Selected</span>
          </div>
          <button
            onClick={onOpenCompareView}
            className="px-3.5 py-1.5 rounded-lg bg-[#C5A059] hover:bg-[#DFBE7B] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            Compare Now
          </button>
        </div>
      )}

      {/* Results Header & Counter */}
      <div className="flex items-center justify-between mb-6 text-xs text-[#A19B8F]">
        <div>
          Showing <span className="text-[#F2E7D5] font-bold">{filteredDinosaurs.length}</span> documented species
        </div>
        {filteredDinosaurs.length === 0 && (
          <div className="text-[#C5A059]">No species match your query filters. Try resetting.</div>
        )}
      </div>

      {/* Dinosaur Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDinosaurs.map((dino) => {
          const isComparing = selectedForComparison.includes(dino.id);

          return (
            <article
              key={dino.id}
              id={`encyclopedia-card-${dino.id}`}
              className="bg-[#151518] rounded-xl overflow-hidden flex flex-col justify-between border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all duration-300 group"
            >
              {/* Image & Badges */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0B]">
                <DinosaurThumbnail
                  dino={dino}
                  aspectRatio="aspect-[4/3]"
                  imageClassName="group-hover:scale-105"
                  showAnatomyBadge={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-black/30 pointer-events-none" />

                {/* Period Badge */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase border backdrop-blur-sm ${getPeriodBadge(
                      dino.period
                    )}`}
                  >
                    {dino.period}
                  </span>
                </div>

                {/* Compare Checkbox Trigger */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleCompare(dino.id);
                  }}
                  className={`absolute top-3 right-3 p-1.5 rounded-full text-xs transition-all backdrop-blur-sm cursor-pointer ${
                    isComparing
                      ? 'bg-[#C5A059] text-[#0A0A0B] font-bold shadow-md'
                      : 'bg-black/60 hover:bg-black/80 text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E]'
                  }`}
                  title={isComparing ? 'Remove from comparison' : 'Add to comparison'}
                >
                  {isComparing ? (
                    <span className="flex items-center gap-1 text-[10px] px-1">
                      <Check className="w-3 h-3" />
                      Added
                    </span>
                  ) : (
                    <Scale className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              {/* Content */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="font-sans text-base font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors leading-tight">
                    {dino.commonName}
                  </h2>
                  <div className="font-sans italic text-xs text-[#A19B8F] mb-3">
                    {dino.name}
                  </div>

                  {/* Core Attributes */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] text-[#A19B8F] py-2 border-y border-[#2A2A2E] mb-3">
                    <div className="flex items-center gap-1.5 truncate">
                      <Utensils className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span className="truncate">{dino.diet}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span>{formatLength(dino.length, settings.unitSystem)}</span>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#A19B8F] space-y-1 mb-4">
                    <div className="flex items-center gap-1.5 truncate">
                      <MapPin className="w-3 h-3 text-[#A19B8F] flex-shrink-0" />
                      <span className="truncate">{dino.locations[0]}</span>
                    </div>
                    <div className="text-[10px] text-[#A19B8F]/70 font-mono">
                      Age: {dino.age}
                    </div>
                  </div>
                </div>

                <button
                  id={`btn-encyclopedia-discover-${dino.id}`}
                  onClick={() => onSelectDinosaur(dino)}
                  className="w-full py-2 px-3 rounded-lg bg-[#1E1E24] hover:bg-[#C5A059] text-[#F2E7D5] hover:text-[#0A0A0B] font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border border-[#2A2A2E] hover:border-transparent cursor-pointer"
                >
                  <span>Explore Specimen</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};
