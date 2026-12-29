import React from 'react';
import { LATEST_DISCOVERIES_NEWS } from '../data/news';
import { Newspaper, ExternalLink, BookmarkCheck, Calendar, ArrowRight } from 'lucide-react';

interface LatestDiscoveriesProps {
  onReadMoreStories: () => void;
}

export const LatestDiscoveries: React.FC<LatestDiscoveriesProps> = ({ onReadMoreStories }) => {
  return (
    <section id="latest-discoveries-section" className="py-20 bg-[#0A0A0B] border-t border-[#2A2A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
              ACADEMIC BULLETINS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
              Latest Paleontological Discoveries
            </h2>
            <p className="text-sm text-[#A19B8F] mt-2 max-w-xl">
              Fresh insights from excavation quarries, micro-CT synchrotron scanners, and geochemical mass spectrometry laboratories.
            </p>
          </div>
          <button
            onClick={onReadMoreStories}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C5A059] hover:text-[#DFBE7B] transition-colors uppercase border-b border-[#C5A059]/40 pb-1 cursor-pointer w-fit"
          >
            <span>Read Long-Form Discovery Stories</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {LATEST_DISCOVERIES_NEWS.map((item) => (
            <article
              key={item.id}
              className="bg-[#151518] rounded-xl p-5 border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-[11px] mb-3 font-medium tracking-wider">
                  <span className="text-[#FBBF24] uppercase tracking-widest font-semibold text-[10px]">
                    {item.tag}
                  </span>
                  <span className="text-[#CBD5E1] font-mono tabular-nums text-[10px]">{item.date}</span>
                </div>

                <h3 className="font-serif text-sm font-bold text-[#F2E7D5] mb-2 leading-snug hover:text-[#C5A059] transition-colors">
                  {item.title}
                </h3>

                <p className="text-xs text-[#A19B8F] leading-relaxed mb-4">
                  {item.summary}
                </p>
              </div>

              <div className="pt-3 border-t border-[#2A2A2E] space-y-1.5 text-[11px] text-[#A19B8F]">
                <div className="text-[#F2E7D5] font-medium truncate">
                  {item.journal}
                </div>
                <div className="text-[10px] font-mono text-[#A19B8F]/70 truncate">
                  DOI: {item.doi}
                </div>
                <div className="text-[10px] text-[#C5A059] pt-1">
                  Source: {item.institution}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
