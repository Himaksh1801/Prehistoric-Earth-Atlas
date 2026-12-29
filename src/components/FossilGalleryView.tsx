import React, { useState, useEffect, useCallback } from 'react';
import { FossilSpecimen } from '../types';
import { FOSSIL_SPECIMENS } from '../data/fossils';
import { useTheme } from '../context/ThemeContext';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  Landmark, 
  Calendar, 
  MapPin, 
  Search,
} from 'lucide-react';

interface FossilGalleryViewProps {
  initialPeriodFilter?: string;
}

export const FossilGalleryView: React.FC<FossilGalleryViewProps> = ({ initialPeriodFilter }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedFossil, setSelectedFossil] = useState<FossilSpecimen | null>(null);
  const [periodFilter, setPeriodFilter] = useState<string>(initialPeriodFilter || 'ALL');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    if (initialPeriodFilter) {
      setPeriodFilter(initialPeriodFilter);
    }
  }, [initialPeriodFilter]);

  const filteredFossils = FOSSIL_SPECIMENS.filter((fossil) => {
    if (periodFilter !== 'ALL' && fossil.period !== periodFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        fossil.commonName.toLowerCase().includes(q) ||
        fossil.specimenNumber.toLowerCase().includes(q) ||
        fossil.species.toLowerCase().includes(q) ||
        fossil.museumCollection.toLowerCase().includes(q) ||
        fossil.discoveryLocation.toLowerCase().includes(q) ||
        fossil.formation.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleNext = useCallback(() => {
    if (!selectedFossil) return;
    const list = filteredFossils.length > 0 ? filteredFossils : FOSSIL_SPECIMENS;
    const currentIndex = list.findIndex((f) => f.id === selectedFossil.id);
    const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % list.length;
    setSelectedFossil(list[nextIndex]);
  }, [selectedFossil, filteredFossils]);

  const handlePrev = useCallback(() => {
    if (!selectedFossil) return;
    const list = filteredFossils.length > 0 ? filteredFossils : FOSSIL_SPECIMENS;
    const currentIndex = list.findIndex((f) => f.id === selectedFossil.id);
    const prevIndex = currentIndex === -1 ? 0 : (currentIndex - 1 + list.length) % list.length;
    setSelectedFossil(list[prevIndex]);
  }, [selectedFossil, filteredFossils]);

  useEffect(() => {
    if (!selectedFossil) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFossil(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedFossil, handleNext, handlePrev]);

  return (
    <div id="fossil-gallery-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          CURATED HOLOTYPE ARCHIVES
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
          FOSSIL EVIDENCE
        </h1>
        <p className="text-sm text-[#A19B8F] mt-2 max-w-2xl">
          Examine the physical evidence that anchors dinosaur paleobiology: articulated holotypes, preserved melanosomes, fossilized combat poses, and nodosaur mummies.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 bg-[#151518] p-4 rounded-xl border border-[#2A2A2E]">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-[#C5A059] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search specimen, museum, formation..."
            className="w-full bg-[#1E1E24] border border-[#2A2A2E] focus:border-[#C5A059] rounded-lg pl-9 pr-3 py-2 text-xs text-[#F2E7D5] placeholder-[#A19B8F]/60 outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          {['ALL', 'Triassic', 'Jurassic', 'Cretaceous'].map((period) => (
            <button
              key={period}
              onClick={() => setPeriodFilter(period)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-colors cursor-pointer ${
                periodFilter === period
                  ? 'bg-[#C5A059] text-[#0A0A0B] font-bold'
                  : 'bg-[#1E1E24] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E]'
              }`}
            >
              {period}
            </button>
          ))}
        </div>
      </div>

      {/* Masonry-Style Specimen Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredFossils.map((fossil) => (
          <article
            key={fossil.id}
            id={`fossil-card-${fossil.id}`}
            onClick={() => setSelectedFossil(fossil)}
            className="bg-[#151518] rounded-xl overflow-hidden border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            {/* Image */}
            <div className="always-dark-surface relative aspect-[16/10] overflow-hidden bg-[#121417]">
              <img
                src={fossil.imageUrl}
                alt={fossil.commonName}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-105"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.dataset.fallbackApplied) return;
                  target.dataset.fallbackApplied = '1';
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400"><rect width="600" height="400" fill="#18181B"/><text x="300" y="200" font-family="sans-serif" font-size="16" fill="#FBBF24" text-anchor="middle" font-weight="bold">${fossil.commonName.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
                  target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121417]/75 via-transparent to-black/25" />

              <div className="absolute top-3 left-3">
                <span className="badge-luxury">
                  {fossil.period}
                </span>
              </div>

              <div className="absolute top-3 right-3 p-1.5 rounded-full bg-[#121417]/75 text-[#E2E8F0] group-hover:text-[#FBBF24] border border-white/10 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </div>
            </div>

            {/* Specimen Info */}
            <div className="p-5 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="font-sans text-base font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors mb-1">
                  {fossil.commonName}
                </h3>
                <div className="font-mono text-xs text-[#C5A059] mb-3">
                  {fossil.specimenNumber}
                </div>

                <p className="text-xs text-[#A19B8F] leading-relaxed mb-4 line-clamp-3">
                  {fossil.description}
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-[#2A2A2E] text-[11px] text-[#A19B8F]">
                <div className="flex items-center gap-1.5 text-[#F2E7D5]">
                  <Landmark className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                  <span className="truncate">{fossil.museumCollection}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#A19B8F] flex-shrink-0" />
                  <span className="truncate">{fossil.discoveryLocation}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[#A19B8F] flex-shrink-0" />
                  <span>{fossil.geologicalAge}</span>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal (Theme-Reactive: Light Mode & Dark Mode) */}
      {selectedFossil && (
        <div
          id="fossil-lightbox-modal"
          className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 ${
            isDark ? 'bg-black/95' : 'bg-slate-900/55'
          }`}
          onClick={() => setSelectedFossil(null)}
        >
          {/* Modal Container */}
          <div
            className={`relative rounded-2xl overflow-hidden max-w-5xl w-full max-h-[92vh] flex flex-col lg:flex-row shadow-2xl border ${
              isDark
                ? 'bg-[#1A1D20] border-[#3F3F46] text-white'
                : 'bg-white border-slate-300 text-slate-900'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedFossil(null)}
              aria-label="Close specimen viewer"
              className={`absolute top-4 right-4 z-20 p-2 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#121417]/90 hover:bg-[#27272A] text-slate-200 hover:text-white border-[#3F3F46]'
                  : 'bg-white/95 hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-slate-300 shadow-sm'
              }`}
            >
              <X className="w-5 h-5" />
            </button>

            {/* Left Image Viewport */}
            <div
              className={`lg:w-3/5 relative flex items-center justify-center p-4 sm:p-6 min-h-[300px] border-b lg:border-b-0 lg:border-r ${
                isDark
                  ? 'bg-[#0A0A0B] border-[#27272A]'
                  : 'bg-slate-100 border-slate-200'
              }`}
            >
              <img
                src={selectedFossil.imageUrl}
                alt={selectedFossil.commonName}
                className="max-h-[70vh] w-auto object-contain rounded-lg shadow-lg"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.dataset.fallbackApplied) return;
                  target.dataset.fallbackApplied = '1';
                  const bgHex = isDark ? '#18181B' : '#F1F5F9';
                  const fgHex = isDark ? '#FBBF24' : '#C2410C';
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600"><rect width="800" height="600" fill="${bgHex}"/><text x="400" y="300" font-family="sans-serif" font-size="20" fill="${fgHex}" text-anchor="middle" font-weight="bold">${selectedFossil.commonName.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
                  target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
                }}
              />

              {/* Prev / Next Arrows */}
              <button
                onClick={handlePrev}
                className={`absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#121417]/85 hover:bg-amber-500 text-white hover:text-black border-[#3F3F46]'
                    : 'bg-white/95 hover:bg-orange-700 text-slate-900 hover:text-white border-slate-300 shadow-md'
                }`}
                title="Previous Specimen"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={handleNext}
                className={`absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full border transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#121417]/85 hover:bg-amber-500 text-white hover:text-black border-[#3F3F46]'
                    : 'bg-white/95 hover:bg-orange-700 text-slate-900 hover:text-white border-slate-300 shadow-md'
                }`}
                title="Next Specimen"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right Information Panel */}
            <div
              className={`lg:w-2/5 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[70vh] lg:max-h-none ${
                isDark ? 'bg-[#1A1D20]' : 'bg-white'
              }`}
            >
              <div>
                <div
                  className={`text-[10px] uppercase font-bold tracking-widest mb-1 ${
                    isDark ? 'text-amber-400' : 'text-orange-700'
                  }`}
                >
                  MUSEUM ACCESSION ARCHIVE
                </div>
                <h2
                  className={`font-sans text-2xl font-bold mb-1 pr-8 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}
                >
                  {selectedFossil.commonName}
                </h2>
                <div
                  className={`font-mono text-sm font-semibold mb-4 ${
                    isDark ? 'text-amber-300' : 'text-amber-700'
                  }`}
                >
                  {selectedFossil.specimenNumber}
                </div>

                <p
                  className={`text-xs leading-relaxed mb-6 ${
                    isDark ? 'text-slate-200' : 'text-slate-600'
                  }`}
                >
                  {selectedFossil.description}
                </p>

                <div
                  className={`space-y-3 py-4 border-y text-xs ${
                    isDark ? 'border-[#3F3F46]' : 'border-slate-200'
                  }`}
                >
                  <div>
                    <span className={isDark ? 'text-slate-300' : 'text-slate-500'}>
                      Curating Institution:
                    </span>
                    <div
                      className={`font-semibold mt-0.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {selectedFossil.museumCollection}
                    </div>
                  </div>
                  <div>
                    <span className={isDark ? 'text-slate-300' : 'text-slate-500'}>
                      Discovery Site &amp; Formation:
                    </span>
                    <div
                      className={`font-medium mt-0.5 ${
                        isDark ? 'text-amber-200' : 'text-amber-800'
                      }`}
                    >
                      {selectedFossil.discoveryLocation} ({selectedFossil.formation})
                    </div>
                  </div>
                  <div>
                    <span className={isDark ? 'text-slate-300' : 'text-slate-500'}>
                      Geological Stratum:
                    </span>
                    <div
                      className={`font-medium mt-0.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {selectedFossil.geologicalAge} ({selectedFossil.period})
                    </div>
                  </div>
                  <div>
                    <span className={isDark ? 'text-slate-300' : 'text-slate-500'}>
                      Historic Discovery:
                    </span>
                    <div
                      className={`font-medium mt-0.5 ${
                        isDark ? 'text-white' : 'text-slate-900'
                      }`}
                    >
                      {selectedFossil.discoveryYear} by {selectedFossil.discoverer}
                    </div>
                  </div>
                  <div>
                    <span className={isDark ? 'text-slate-300' : 'text-slate-500'}>
                      Preservation State:
                    </span>
                    <div
                      className={`font-semibold mt-0.5 ${
                        isDark ? 'text-amber-400' : 'text-orange-700'
                      }`}
                    >
                      {selectedFossil.completeness}
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <div
                    className={`text-[10px] uppercase font-bold tracking-widest mb-1 ${
                      isDark ? 'text-amber-400' : 'text-orange-700'
                    }`}
                  >
                    SCIENTIFIC SIGNIFICANCE
                  </div>
                  <p
                    className={`text-xs leading-relaxed ${
                      isDark ? 'text-slate-200' : 'text-slate-600'
                    }`}
                  >
                    {selectedFossil.significance}
                  </p>
                </div>
              </div>

              <div
                className={`pt-6 mt-6 border-t flex items-center justify-between text-[11px] ${
                  isDark
                    ? 'border-[#3F3F46] text-slate-300'
                    : 'border-slate-200 text-slate-500'
                }`}
              >
                <span>
                  Specimen {FOSSIL_SPECIMENS.findIndex((f) => f.id === selectedFossil.id) + 1} of{' '}
                  {FOSSIL_SPECIMENS.length}
                </span>
                <span
                  className={`font-semibold ${
                    isDark ? 'text-amber-400' : 'text-orange-700'
                  }`}
                >
                  Verified SVP Catalog
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

