import React, { useState, useEffect } from 'react';
import { GEOLOGICAL_PERIODS } from '../data/timeline';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { Dinosaur, GeologicalPeriod } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { 
  Clock, 
  Flame, 
  Trees, 
  Sparkles, 
  ArrowRight, 
  Compass, 
  AlertTriangle, 
  Calendar,
  Layers
} from 'lucide-react';

interface TimelineViewProps {
  onSelectDinosaur: (dino: Dinosaur) => void;
  onFilterEncyclopediaByPeriod: (period: GeologicalPeriod) => void;
  initialPeriodId?: GeologicalPeriod;
}

export const TimelineView: React.FC<TimelineViewProps> = ({
  onSelectDinosaur,
  onFilterEncyclopediaByPeriod,
  initialPeriodId,
}) => {
  const [activePeriodId, setActivePeriodId] = useState<GeologicalPeriod>(initialPeriodId || 'Jurassic');

  useEffect(() => {
    if (initialPeriodId) {
      setActivePeriodId(initialPeriodId);
    }
  }, [initialPeriodId]);

  const activePeriod = GEOLOGICAL_PERIODS.find((p) => p.id === activePeriodId) || GEOLOGICAL_PERIODS[1];
  const matchingDinosaurs = DINOSAURS_DATA.filter((d) => d.period === activePeriodId);

  // Extinction events data for Mesozoic boundaries
  const extinctionEvents: Record<GeologicalPeriod, { name: string; description: string; impact: string }> = {
    Triassic: {
      name: 'Triassic–Jurassic Extinction Event (~201.3 MYA)',
      description: 'Massive volcanic eruptions in the Central Atlantic Magmatic Province (CAMP) released vast plumes of CO2 and sulfur, wiping out conodonts, phytosaurs, and 76% of all terrestrial and marine species.',
      impact: 'Vacated ecological niches, allowing dinosaurs to become the dominant terrestrial vertebrates.',
    },
    Jurassic: {
      name: 'Jurassic–Cretaceous Faunal Turnover (~145.0 MYA)',
      description: 'Minor extinction and widespread oceanic anoxic event triggered by sea-level fluctuations, resulting in a dramatic turnover in sauropod, stegosaurian, and ammonite lineages.',
      impact: 'Titanosaurs replaced diplodocids; ceratopsians, ankylosaurids, and hadrosaurs began to emerge.',
    },
    Cretaceous: {
      name: 'Cretaceous–Paleogene (K–Pg) Cataclysm (~66.0 MYA)',
      description: 'A 10–14 km diameter chondritic asteroid impacted Chicxulub, Mexico, accompanied by intense Deccan Traps basalt volcanism, triggering global nuclear winter, acid rain, and wildfirestorms.',
      impact: 'Extinction of 75% of all species on Earth, including all non-avian dinosaurs and ammonites.',
    },
  };

  const extinction = extinctionEvents[activePeriod.id];

  return (
    <div id="geological-timeline-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          CHRONOSTRATIGRAPHIC SCALE
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
          Geological Timeline of the Mesozoic
        </h1>
        <p className="text-sm text-[#A19B8F] mt-2 max-w-3xl">
          From the catastrophic embers of the Great Dying to the fiery bolide impact at Chicxulub: navigate 186 million years of dinosaur evolution, continental drift, and catastrophic mass extinctions.
        </p>
      </div>

      {/* Deep Time Analogy: The 24-Hour Geological Clock */}
      <section className="mb-12 bg-[#151518] rounded-2xl p-6 sm:p-8 border border-[#2A2A2E] shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6 border-b border-[#2A2A2E] pb-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C5A059]">
              <Clock className="w-4 h-4 text-[#C5A059]" />
              <span>Deep Time Perception Matrix</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#F2E7D5] mt-1">
              Earth History Compressed into a 24-Hour Day
            </h2>
          </div>
          <div className="text-xs text-[#A19B8F] font-mono">
            1 Hour = ~190 Million Years
          </div>
        </div>

        <p className="text-xs sm:text-sm text-[#A19B8F] leading-relaxed mb-6 max-w-4xl">
          To comprehend the immense scale of geological time, imagine Earth’s entire 4.54-billion-year history compressed into a single 24-hour day starting at midnight (00:00:00). Dinosaurs do not appear until late evening, rule for over an hour, and modern humanity arrives in the final seconds.
        </p>

        {/* 24-Hour Clock Visual Bar */}
        <div className="space-y-2">
          <div className="always-dark-surface h-7 w-full rounded-lg overflow-hidden flex shadow-inner border border-[#3F3F46] font-mono text-[10px] text-black font-bold">
            <div
              className="bg-[#1E1E24] text-[#A19B8F] flex items-center justify-center border-r border-[#2A2A2E]"
              style={{ width: '88.5%' }}
              title="Precambrian (00:00 - 21:10) - Origin of Life, Single Cells"
            >
              <span className="hidden sm:inline text-[#A19B8F]/80">Precambrian Super-eon (00:00 – 21:10)</span>
            </div>
            <div
              className="bg-[#3A2E1A] text-[#DFBE7B] flex items-center justify-center border-r border-[#2A2A2E]"
              style={{ width: '3.5%' }}
              title="Paleozoic (21:10 - 22:45) - Early Animals, Fish, Reptiles"
            >
              <span className="hidden md:inline">Pal.</span>
            </div>
            <div
              className="bg-[#C5A059] text-[#0A0A0B] flex items-center justify-center font-extrabold px-1 border-r border-[#2A2A2E]"
              style={{ width: '4.1%' }}
              title="MESOZOIC ERA (22:45 - 23:39) - Age of Dinosaurs (186 Million Years!)"
            >
              <span>DINOSAURS (22:45–23:39)</span>
            </div>
            <div
              className="bg-[#DFBE7B] text-[#0A0A0B] flex items-center justify-center"
              style={{ width: '3.9%' }}
              title="Cenozoic (23:39 - 24:00) - Mammals Rise. Humans: Final 4 Seconds!"
            >
              <span>Cen.</span>
            </div>
          </div>

          <div className="flex justify-between text-[11px] text-[#A19B8F]/70 font-mono px-1">
            <span>00:00:00 (Earth Forms)</span>
            <span>12:00:00 (Oxygen Catastrophe)</span>
            <span>21:10:00 (Cambrian Explosion)</span>
            <span className="text-[#C5A059] font-bold">22:45 (First Dinosaurs)</span>
            <span className="text-rose-400 font-bold">23:59:56 (Humans)</span>
          </div>
        </div>
      </section>

      {/* Mesozoic Geological Periods Interactive Selector */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        {GEOLOGICAL_PERIODS.map((period) => {
          const isSelected = activePeriodId === period.id;
          return (
            <button
              key={period.id}
              onClick={() => setActivePeriodId(period.id)}
              className={`p-6 rounded-xl text-left transition-all border cursor-pointer ${
                isSelected
                  ? 'bg-[#1E1E24] border-[#C5A059] shadow-xl shadow-black/60 scale-[1.01]'
                  : 'bg-[#151518] border-[#2A2A2E] hover:border-[#C5A059]/40'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span
                  className="text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full"
                  style={{
                    backgroundColor: `${period.colorHex}20`,
                    color: period.colorHex,
                    border: `1px solid ${period.colorHex}40`,
                  }}
                >
                  {period.name}
                </span>
                <span className="text-xs font-mono text-[#A19B8F]">
                  {period.durationMya} Ma Span
                </span>
              </div>

              <div className="font-serif text-2xl font-bold text-[#F2E7D5] mb-1">
                {period.startMya} – {period.endMya} MYA
              </div>
              <p className="text-xs text-[#A19B8F] line-clamp-2 leading-relaxed mb-4">
                {period.tagline}
              </p>

              <div className="text-[11px] text-[#C5A059] flex items-center gap-1 font-semibold uppercase tracking-wider">
                <span>Inspect Period Stratigraphy</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Deep Geological Period Dossier */}
      <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 sm:p-10 mb-12 shadow-2xl space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2A2A2E] pb-6">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] mb-1">
              CHOSEN PERIOD STRATIGRAPHY
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
              The {activePeriod.name}
            </h2>
            <div className="font-serif italic text-base text-[#DFBE7B] mt-1">
              Duration: {activePeriod.startMya} to {activePeriod.endMya} Million Years Ago ({activePeriod.durationMya} Ma)
            </div>
          </div>

          <button
            onClick={() => onFilterEncyclopediaByPeriod(activePeriod.id)}
            className="px-5 py-2.5 rounded-full bg-[#C5A059] hover:bg-[#DFBE7B] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2"
          >
            <span>View All {activePeriod.name} Species in Encyclopedia</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Period Overview & Paleoecology */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-serif text-lg font-bold text-[#F2E7D5]">
              Paleogeography & Planetary Environment
            </h3>
            <p className="text-sm leading-relaxed text-[#A19B8F]">
              {activePeriod.overview}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#2A2A2E] text-xs">
              <div className="bg-[#1E1E24] p-4 rounded-xl border border-[#2A2A2E]">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] block mb-1">
                  Climate & Weather
                </span>
                <p className="text-[#A19B8F] leading-relaxed">{activePeriod.climate}</p>
              </div>
              <div className="bg-[#1E1E24] p-4 rounded-xl border border-[#2A2A2E]">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059] block mb-1">
                  Atmospheric Composition
                </span>
                <p className="text-[#A19B8F] leading-relaxed">{activePeriod.atmosphere}</p>
              </div>
            </div>
          </div>

          {/* Mass Extinction Event Warning Card */}
          <div className="bg-[#1A1215] border border-rose-900/40 rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">
                <AlertTriangle className="w-4 h-4 text-rose-500" />
                <span>Boundary Event</span>
              </div>
              <h4 className="font-serif text-base font-bold text-[#F2E7D5] mb-2">
                {extinction.name}
              </h4>
              <p className="text-xs text-[#A19B8F] leading-relaxed mb-4">
                {extinction.description}
              </p>
            </div>

            <div className="text-[11px] font-mono text-rose-300/80 pt-3 border-t border-rose-900/30">
              Impact: {extinction.impact}
            </div>
          </div>
        </div>

        {/* Epoch Breakdown */}
        <div className="pt-6 border-t border-[#2A2A2E]">
          <h3 className="font-serif text-lg font-bold text-[#F2E7D5] mb-6">
            Epoch Stratigraphy of the {activePeriod.name}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activePeriod.epochs.map((epoch, idx) => (
              <div
                key={idx}
                className="bg-[#1E1E24] border border-[#2A2A2E] rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059]">
                      {epoch.timespan}
                    </span>
                  </div>
                  <h4 className="font-serif text-base font-bold text-[#F2E7D5] mb-2">
                    {epoch.name}
                  </h4>
                  <ul className="space-y-1.5 text-xs text-[#A19B8F] mb-4">
                    {epoch.keyEvents.map((evt, eIdx) => (
                      <li key={eIdx} className="flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#C5A059] mt-1.5 flex-shrink-0" />
                        <span>{evt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-[#2A2A2E] text-[11px] text-[#A19B8F]/70">
                  <span className="text-[#A19B8F] font-semibold">Characteristic Fauna: </span>
                  {epoch.representativeFauna.join(', ')}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evolutionary Milestones Sequence */}
        <div className="pt-6 border-t border-[#2A2A2E]">
          <h3 className="font-serif text-lg font-bold text-[#F2E7D5] mb-4">
            Major Milestones of the {activePeriod.name}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activePeriod.majorMilestones.map((milestone, idx) => (
              <div
                key={idx}
                className="bg-[#1E1E24] border border-[#2A2A2E] rounded-lg p-3.5 flex items-center gap-3 text-xs text-[#F2E7D5]"
              >
                <div className="w-6 h-6 rounded-md bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#C5A059] font-serif font-bold flex items-center justify-center flex-shrink-0 text-[11px]">
                  {idx + 1}
                </div>
                <span>{milestone}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Species Living in this Period */}
        <div className="pt-6 border-t border-[#2A2A2E]">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-serif text-lg font-bold text-[#F2E7D5]">
              Documented Dinosaurs of the {activePeriod.name} ({matchingDinosaurs.length} Species)
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {matchingDinosaurs.map((dino) => (
              <div
                key={dino.id}
                onClick={() => onSelectDinosaur(dino)}
                className="bg-[#1E1E24] rounded-xl overflow-hidden p-3 border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_12px_30px_-8px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all cursor-pointer group"
              >
                <DinosaurThumbnail
                  dino={dino}
                  aspectRatio="aspect-[16/10]"
                  className="rounded-lg mb-2.5 overflow-hidden"
                  imageClassName="group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                />
                <h4 className="font-sans text-sm font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors truncate">
                  {dino.commonName}
                </h4>
                <div className="font-sans italic text-xs text-[#A19B8F] truncate">
                  {dino.name}
                </div>
                <div className="text-[11px] text-[#A19B8F] mt-2 flex justify-between">
                  <span>{dino.diet}</span>
                  <span className="text-[#C5A059] font-mono">{dino.length}m</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
