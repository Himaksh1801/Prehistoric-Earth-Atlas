import React, { useState } from 'react';
import { GEOLOGICAL_PERIODS } from '../data/timeline';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { Dinosaur, GeologicalPeriod } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { ArrowRight, Clock, ChevronRight } from 'lucide-react';

interface TimelinePreviewProps {
  onSelectPeriod: (period: GeologicalPeriod) => void;
  onOpenFullTimeline: () => void;
  onSelectDinosaur: (dino: Dinosaur) => void;
}

export const TimelinePreview: React.FC<TimelinePreviewProps> = ({
  onSelectPeriod,
  onOpenFullTimeline,
  onSelectDinosaur,
}) => {
  const [activePeriodId, setActivePeriodId] = useState<GeologicalPeriod>('Jurassic');

  const activePeriod = GEOLOGICAL_PERIODS.find((p) => p.id === activePeriodId) || GEOLOGICAL_PERIODS[1];
  const matchingDinosaurs = DINOSAURS_DATA.filter((d) => d.period === activePeriodId).slice(0, 4);

  return (
    <section id="timeline-preview-section" className="py-20 bg-[#0A0A0B] border-y border-[#2A2A2E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
              DEEP TIME ARCHITECTURE
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
              Geological Timeline
            </h2>
            <p className="text-sm text-[#A19B8F] mt-2 max-w-xl">
              Traverse three epic periods of the Mesozoic Era across 186 million years of evolutionary transformation.
            </p>
          </div>
          <button
            onClick={onOpenFullTimeline}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C5A059] hover:text-[#DFBE7B] transition-colors uppercase border-b border-[#C5A059]/40 pb-1 cursor-pointer w-fit"
          >
            <span>Open Interactive Timeline & Deep Time Scale</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Horizontal Timeline Bar Selector */}
        <div className="relative mb-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-2 bg-[#151518] rounded-xl border border-[#2A2A2E]" role="tablist" aria-label="Mesozoic geological periods">
            {GEOLOGICAL_PERIODS.map((period) => {
              const isSelected = activePeriodId === period.id;
              return (
                <button
                  key={period.id}
                  id={`timeline-tab-${period.id.toLowerCase()}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePeriodId(period.id)}
                  className={`relative p-5 rounded-lg text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E1E24] border border-[#C5A059] shadow-xl shadow-black/80'
                      : 'hover:bg-white/[0.03] border border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span
                      className="text-xs font-bold uppercase tracking-widest"
                      style={{ color: period.colorHex }}
                    >
                      {period.name}
                    </span>
                    <span className="text-[11px] font-mono tabular-nums text-[#E2E8F0]">
                      {period.durationMya} Ma
                    </span>
                  </div>

                  <div className="font-serif text-lg font-bold text-[#FFFFFF] tabular-nums mb-1">
                    {period.startMya} – {period.endMya} MYA
                  </div>
                  <p className="text-xs text-[#CBD5E1] line-clamp-1">{period.tagline}</p>

                  {/* Active Indicator Bar */}
                  {isSelected && (
                    <div
                      className="absolute bottom-0 left-4 right-4 h-0.5 rounded-full bg-[#F59E0B]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Selected Period Spotlight & Associated Dinosaurs */}
        <div className="bg-[#151518] border border-[#2A2A2E] rounded-xl p-6 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            {/* Period Overview */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#C5A059]" />
                <span className="text-xs tracking-widest uppercase font-semibold text-[#C5A059]">
                  Mesozoic Period Summary
                </span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F2E7D5]">
                {activePeriod.name}
              </h3>
              <p className="text-xs leading-relaxed text-[#A19B8F]">
                {activePeriod.overview}
              </p>
              <div className="pt-2 text-[11px] space-y-1.5 text-[#A19B8F] border-t border-[#2A2A2E]">
                <div>
                  <span className="text-[#F2E7D5] font-semibold">Climate:</span> {activePeriod.climate}
                </div>
                <div>
                  <span className="text-[#F2E7D5] font-semibold">Atmosphere:</span> {activePeriod.atmosphere}
                </div>
              </div>
            </div>

            {/* Dinosaurs from this period */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <span className="text-[11px] uppercase tracking-widest text-[#A19B8F] font-semibold">
                  Dinosaurs of the {activePeriod.name} ({matchingDinosaurs.length} Shown)
                </span>
                <button
                  onClick={() => onSelectPeriod(activePeriod.id)}
                  className="text-xs text-[#C5A059] hover:text-[#DFBE7B] flex items-center gap-1 cursor-pointer font-medium tracking-wide"
                >
                  <span>Filter Directory</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {matchingDinosaurs.map((dino) => (
                  <button
                    key={dino.id}
                    type="button"
                    onClick={() => onSelectDinosaur(dino)}
                    className="group text-left bg-[#1E1E24] hover:bg-[#25252C] border border-[#2A2A2E] hover:border-[#C5A059] rounded-lg p-2.5 transition-all cursor-pointer flex flex-col justify-between"
                  >
                    <DinosaurThumbnail
                      dino={dino}
                      aspectRatio="aspect-[4/3]"
                      className="rounded-md mb-2 overflow-hidden"
                      imageClassName="group-hover:scale-105 filter brightness-95 group-hover:brightness-105"
                    />
                    <div className="w-full min-w-0">
                      <div className="font-sans text-xs font-bold text-[#F2E7D5] group-hover:text-[#FBBF24] transition-colors truncate">
                        {dino.commonName}
                      </div>
                      <div className="font-sans italic text-[10px] text-[#CBD5E1] truncate">
                        {dino.name}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
