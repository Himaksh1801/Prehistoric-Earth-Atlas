import React, { useState, useEffect } from 'react';
import { DISCOVERY_STORIES } from '../data/stories';
import { DiscoveryStory } from '../types';
import { useTheme } from '../context/ThemeContext';
import { 
  BookOpen, 
  Clock, 
  ArrowRight, 
  X, 
  Award,
} from 'lucide-react';

interface DiscoveryStoriesViewProps {
  initialStoryId?: string;
}

export const DiscoveryStoriesView: React.FC<DiscoveryStoriesViewProps> = ({ initialStoryId }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [selectedStory, setSelectedStory] = useState<DiscoveryStory | null>(() =>
    initialStoryId ? DISCOVERY_STORIES.find((s) => s.id === initialStoryId) || null : null
  );

  useEffect(() => {
    if (initialStoryId) {
      const found = DISCOVERY_STORIES.find((s) => s.id === initialStoryId);
      if (found) setSelectedStory(found);
    }
  }, [initialStoryId]);

  useEffect(() => {
    if (!selectedStory) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStory(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedStory]);

  return (
    <div id="discovery-stories-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          HISTORICAL EXPEDITION DISPATCHES
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
          Discovery Stories
        </h1>
        <p className="text-sm text-[#A19B8F] mt-2 max-w-3xl">
          Long-form journalistic narratives documenting the greatest moments in paleontology: from the Gilded Age Bone Wars to the feathered fossil revolution of Liaoning and the rebirth of Spinosaurus.
        </p>
      </div>

      {/* Magazine Editorial Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {DISCOVERY_STORIES.map((story) => (
          <article
            key={story.id}
            id={`story-card-${story.id}`}
            onClick={() => setSelectedStory(story)}
            className="bg-[#151518] rounded-2xl overflow-hidden border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all duration-300 cursor-pointer group flex flex-col justify-between"
          >
            <div className="always-dark-surface relative aspect-[16/9] w-full overflow-hidden bg-[#121417]">
              <img
                src={story.heroImage}
                alt={story.title}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95 group-hover:brightness-105"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.dataset.fallbackApplied) return;
                  target.dataset.fallbackApplied = '1';
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450"><rect width="800" height="450" fill="#18181B"/><text x="400" y="225" font-family="sans-serif" font-size="18" fill="#FBBF24" text-anchor="middle" font-weight="bold">${story.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
                  target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
                }}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#121417]/75 via-transparent to-black/25" />

              <div className="absolute top-4 left-4">
                <span className="badge-luxury">
                  {story.dinosaurName}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/80 text-[11px] text-[#A19B8F] border border-[#2A2A2E] flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3 text-[#C5A059]" />
                <span>{story.readTime}</span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 text-xs text-[#A19B8F] mb-2 font-mono">
                  <span>{story.discoveryDate}</span>
                  <span>•</span>
                  <span>{story.location}</span>
                </div>

                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors mb-2 leading-snug">
                  {story.title}
                </h2>

                <p className="font-serif text-sm text-[#A19B8F] italic mb-4 leading-relaxed">
                  {story.subtitle}
                </p>

                <p className="text-xs text-[#A19B8F] line-clamp-3 leading-relaxed mb-6">
                  {story.narrative[0]}
                </p>
              </div>

              <div className="pt-4 border-t border-[#2A2A2E] flex items-center justify-between">
                <div className="text-xs text-[#C5A059] font-semibold flex items-center gap-1.5 uppercase tracking-widest">
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
                <div className="text-[11px] text-[#A19B8F] truncate max-w-xs font-mono">
                  {story.specimenInfo}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Long-Form Article Modal / Reader */}
      {selectedStory && (
        <div
          id="story-detail-modal"
          className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 ${
            isDark ? 'bg-black/90' : 'bg-slate-900/55'
          }`}
          onClick={() => setSelectedStory(null)}
        >
          <div
            className="relative bg-[#151518] border border-[#2A2A2E] rounded-2xl overflow-hidden max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Bar with Close Button */}
            <div className="flex items-center justify-between p-4 px-6 border-b border-[#2A2A2E] bg-[#1E1E24]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                <BookOpen className="w-4 h-4 text-[#C5A059]" />
                <span>Archive Article • {selectedStory.readTime}</span>
              </div>
              <button
                onClick={() => setSelectedStory(null)}
                className="p-1.5 rounded-full hover:bg-[#2A2A2E] text-[#A19B8F] hover:text-[#F2E7D5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Article Body */}
            <div className="overflow-y-auto p-6 sm:p-10 space-y-8">
              {/* Lead Title & Subtitle */}
              <div>
                <div className="text-xs font-mono text-[#C5A059] uppercase tracking-widest mb-2">
                  {selectedStory.discoveryDate} • {selectedStory.location}
                </div>
                <h1 className="font-serif text-3xl sm:text-4xl font-bold text-[#F2E7D5] leading-tight mb-3">
                  {selectedStory.title}
                </h1>
                <p className="font-serif text-lg text-[#A19B8F] italic leading-relaxed">
                  {selectedStory.subtitle}
                </p>
              </div>

              {/* Historical Provenance Dossier Box */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] text-xs">
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#A19B8F] tracking-widest">Discoverer</div>
                  <div className="font-semibold text-[#F2E7D5] mt-0.5">{selectedStory.discoverer}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#A19B8F] tracking-widest">Rock Formation</div>
                  <div className="font-semibold text-[#F2E7D5] mt-0.5">{selectedStory.formation}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#A19B8F] tracking-widest">Specimen Accession</div>
                  <div className="font-mono text-[#DFBE7B] mt-0.5">{selectedStory.specimenInfo}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase font-bold text-[#A19B8F] tracking-widest">Taxon Involved</div>
                  <div className="font-semibold text-[#C5A059] mt-0.5">{selectedStory.dinosaurName}</div>
                </div>
              </div>

              {/* Article Hero Image */}
              <div className="rounded-xl overflow-hidden aspect-[16/9] w-full bg-[#121417] border border-[#3F3F46]">
                <img
                  src={selectedStory.heroImage}
                  alt={selectedStory.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.dataset.fallbackApplied) return;
                    target.dataset.fallbackApplied = '1';
                    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450"><rect width="800" height="450" fill="#18181B"/><text x="400" y="225" font-family="sans-serif" font-size="20" fill="#FBBF24" text-anchor="middle" font-weight="bold">${selectedStory.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
                    target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
                  }}
                />
              </div>

              {/* Editorial Narrative Paragraphs */}
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#A19B8F]">
                {selectedStory.narrative.map((p, i) => (
                  <p key={i} className="first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-[#C5A059] first-letter:mr-2">
                    {p}
                  </p>
                ))}
              </div>

              {/* Modern Paleontological Understanding Box */}
              <div className="p-6 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] space-y-2">
                <div className="text-xs font-bold uppercase tracking-widest text-[#C5A059] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#C5A059]" />
                  <span>21st-Century Scientific Understanding</span>
                </div>
                <p className="text-xs sm:text-sm text-[#F2E7D5] leading-relaxed">
                  {selectedStory.modernUnderstanding}
                </p>
              </div>

              {/* Historical Significance */}
              <div className="pt-4 border-t border-[#2A2A2E] text-xs text-[#A19B8F]">
                <span className="font-bold text-[#F2E7D5]">Historical Impact: </span>
                {selectedStory.historicalSignificance}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
