import React, { useState, useEffect, useRef } from 'react';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { FOSSIL_SPECIMENS } from '../data/fossils';
import { FOSSIL_MAP_LOCATIONS } from '../data/locations';
import { DISCOVERY_STORIES } from '../data/stories';
import { Dinosaur } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { useTheme } from '../context/ThemeContext';
import { 
  Search, 
  X, 
  Compass, 
  Layers, 
  MapPin, 
  BookOpen, 
  ArrowRight,
  Clock
} from 'lucide-react';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectDinosaur: (dino: Dinosaur) => void;
  onSelectTab: (tab: any) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onSelectDinosaur,
  onSelectTab,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.trim().toLowerCase();

  const matchedDinosaurs = q
    ? DINOSAURS_DATA.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.commonName.toLowerCase().includes(q) ||
          d.diet.toLowerCase().includes(q) ||
          d.locations.some((l) => l.toLowerCase().includes(q)) ||
          d.classification.family.toLowerCase().includes(q)
      ).slice(0, 5)
    : [];

  const matchedFossils = q
    ? FOSSIL_SPECIMENS.filter(
        (f) =>
          f.commonName.toLowerCase().includes(q) ||
          f.specimenNumber.toLowerCase().includes(q) ||
          f.species.toLowerCase().includes(q) ||
          f.museumCollection.toLowerCase().includes(q)
      ).slice(0, 3)
    : [];

  const matchedLocations = q
    ? FOSSIL_MAP_LOCATIONS.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.country.toLowerCase().includes(q) ||
          l.formations.some((f) => f.toLowerCase().includes(q))
      ).slice(0, 3)
    : [];

  const matchedStories = q
    ? DISCOVERY_STORIES.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.dinosaurName.toLowerCase().includes(q) ||
          s.discoverer.toLowerCase().includes(q)
      ).slice(0, 2)
    : [];

  const totalMatches =
    matchedDinosaurs.length + matchedFossils.length + matchedLocations.length + matchedStories.length;

  return (
    <div
      id="global-search-modal"
      className={`fixed inset-0 z-50 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-in fade-in duration-150 ${
        isDark ? 'bg-black/85' : 'bg-slate-900/50'
      }`}
      onClick={onClose}
    >
      <div
        className="bg-[#151518] border border-[#2A2A2E] rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-[#2A2A2E] px-4 py-3.5 bg-[#1E1E24]">
          <Search className="w-5 h-5 text-[#C5A059] mr-3 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dinosaurs, fossils, museums, formations..."
            className="w-full bg-transparent text-sm sm:text-base text-[#F2E7D5] placeholder-[#A19B8F]/60 outline-none font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer mr-2"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono bg-[#151518] text-[#A19B8F] rounded border border-[#2A2A2E]">
            ESC
          </kbd>
        </div>

        {/* Results Body */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-5">
          {!query.trim() ? (
            <div className="py-8 text-center text-xs text-[#A19B8F]">
              <p>Type any dinosaur name, fossil specimen, geological formation, or museum...</p>
              <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                {['Tyrannosaurus', 'Hell Creek', 'Sue', 'Liaoning', 'Spinosaurus', 'Triassic'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setQuery(tag)}
                    className="px-3 py-1 rounded-full bg-[#1E1E24] hover:bg-[#2A2A2E] border border-[#2A2A2E] hover:border-[#C5A059] text-[11px] text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          ) : totalMatches === 0 ? (
            <div className="py-8 text-center text-xs text-[#A19B8F]">
              No archived entries match "<span className="text-[#F2E7D5]">{query}</span>"
            </div>
          ) : (
            <>
              {/* Matched Dinosaurs */}
              {matchedDinosaurs.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-2 flex items-center gap-1.5">
                    <Compass className="w-3.5 h-3.5" />
                    <span>Dinosaur Profiles ({matchedDinosaurs.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedDinosaurs.map((dino) => (
                      <div
                        key={dino.id}
                        onClick={() => {
                          onSelectDinosaur(dino);
                          onClose();
                        }}
                        className="p-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A2E] border border-[#2A2A2E] hover:border-[#C5A059] flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <DinosaurThumbnail
                            dino={dino}
                            aspectRatio="aspect-[4/3]"
                            className="w-10 h-8 rounded overflow-hidden flex-shrink-0"
                          />
                          <div>
                            <div className="font-sans text-xs font-bold text-[#F2E7D5]">
                              {dino.commonName}{' '}
                              <span className="font-sans italic text-[#A19B8F] font-normal">
                                ({dino.name})
                              </span>
                            </div>
                            <div className="text-[10px] text-[#A19B8F]">
                              {dino.period} • {dino.diet} • {dino.length}m
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Fossils */}
              {matchedFossils.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-2 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Fossil Specimens ({matchedFossils.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedFossils.map((fossil) => (
                      <div
                        key={fossil.id}
                        onClick={() => {
                          onSelectTab('fossils');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A2E] border border-[#2A2A2E] hover:border-[#C5A059] flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="font-sans text-xs font-bold text-[#F2E7D5]">{fossil.commonName}</div>
                          <div className="text-[10px] text-[#A19B8F]">
                            {fossil.specimenNumber} • {fossil.museumCollection}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Locations */}
              {matchedLocations.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-2 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Geological Formations & Dig Sites ({matchedLocations.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedLocations.map((loc) => (
                      <div
                        key={loc.id}
                        onClick={() => {
                          onSelectTab('atlas');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A2E] border border-[#2A2A2E] hover:border-[#C5A059] flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#F2E7D5]">{loc.name}</div>
                          <div className="text-[10px] text-[#A19B8F]">
                            {loc.formations.join(', ')} • {loc.country}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Matched Stories */}
              {matchedStories.length > 0 && (
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Discovery Stories ({matchedStories.length})</span>
                  </div>
                  <div className="space-y-1.5">
                    {matchedStories.map((story) => (
                      <div
                        key={story.id}
                        onClick={() => {
                          onSelectTab('discoveries');
                          onClose();
                        }}
                        className="p-2.5 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A2E] border border-[#2A2A2E] hover:border-[#C5A059] flex items-center justify-between cursor-pointer transition-colors"
                      >
                        <div>
                          <div className="text-xs font-bold text-[#F2E7D5]">{story.title}</div>
                          <div className="text-[10px] text-[#A19B8F]">
                            {story.dinosaurName} • {story.discoveryDate}
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#C5A059]" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
