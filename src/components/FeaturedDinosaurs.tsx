import React from 'react';
import { Dinosaur } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { useSettings } from '../context/SettingsContext';
import { formatLength } from '../utils/unitFormatters';
import { ArrowRight, Scale, Check, Ruler, Utensils } from 'lucide-react';

interface FeaturedDinosaursProps {
  dinosaurs: Dinosaur[];
  onSelectDinosaur: (dino: Dinosaur) => void;
  onViewAll: () => void;
  selectedForComparison: string[];
  onToggleCompare: (id: string) => void;
}

export const FeaturedDinosaurs: React.FC<FeaturedDinosaursProps> = ({
  dinosaurs,
  onSelectDinosaur,
  onViewAll,
  selectedForComparison,
  onToggleCompare,
}) => {
  const { settings } = useSettings();
  // Only show the 8 featured famous dinosaurs requested
  const featuredList = dinosaurs.filter((d) => d.featured).slice(0, 8);

  const getPeriodBadgeColor = (period: string) => {
    switch (period) {
      case 'Triassic':
        return 'text-amber-300 bg-amber-950/40 border-amber-800/40';
      case 'Jurassic':
        return 'text-[#DFBE7B] bg-[#1E1E24] border-[#C5A059]/40';
      case 'Cretaceous':
        return 'text-[#F2E7D5] bg-[#151518] border-[#C5A059]/60';
      default:
        return 'text-[#C5A059] bg-[#151518] border-[#2A2A2E]';
    }
  };

  return (
    <section id="featured-dinosaurs-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
        <div>
          <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
            EXEMPLARY SPECIMENS
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
            Featured Dinosaurs
          </h2>
          <p className="text-sm text-[#A19B8F] mt-2 max-w-xl">
            From the bone-crushing jaws of Tyrannosaurus rex to the armored spires of Stegosaurus, inspect iconic specimens of the Mesozoic Era.
          </p>
        </div>
        <button
          onClick={onViewAll}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C5A059] hover:text-[#DFBE7B] transition-colors uppercase border-b border-[#C5A059]/40 pb-1 cursor-pointer w-fit"
        >
          <span>View All 50 Species in Directory</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Grid of 8 Featured Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredList.map((dino) => {
          const isComparing = selectedForComparison.includes(dino.id);

          return (
            <article
              key={dino.id}
              id={`featured-card-${dino.id}`}
              className="group bg-[#151518] rounded-xl overflow-hidden flex flex-col justify-between border border-[#2A2A2E] hover:border-[#C5A059] hover:shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] transition-all duration-300 relative"
            >
              {/* Image Container with Period Badge */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0A0A0B]">
                <DinosaurThumbnail
                  dino={dino}
                  aspectRatio="aspect-[4/3]"
                  imageClassName="group-hover:scale-105"
                  showAnatomyBadge={true}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#151518] via-transparent to-black/30 pointer-events-none" />

                {/* Geological Period Label */}
                <div className="absolute top-3 left-3">
                  <span
                    className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold tracking-[0.14em] uppercase border backdrop-blur-md ${getPeriodBadgeColor(
                      dino.period
                    )}`}
                  >
                    {dino.period}
                  </span>
                </div>

                {/* Quick Compare Button */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleCompare(dino.id);
                  }}
                  className={`absolute top-3 right-3 p-1.5 rounded-full text-xs transition-all backdrop-blur-md cursor-pointer ${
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

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-sans uppercase tracking-[0.14em] text-[#C5A059]/90 truncate mb-1">
                    {dino.formations[0] || dino.locations[0]}
                  </div>
                  <h3 className="font-sans text-lg font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors leading-snug">
                    {dino.commonName}
                  </h3>
                  <div className="font-sans italic text-xs text-[#A19B8F] mb-4">
                    {dino.name}
                  </div>

                  {/* Metadata Specs Grid */}
                  <div className="grid grid-cols-2 gap-2 text-[11px] py-3 border-y border-[#2A2A2E] mb-4 text-[#A19B8F]">
                    <div className="flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span>{dino.diet}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Ruler className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                      <span className="tabular-nums">{formatLength(dino.length, settings.unitSystem, 'long')}</span>
                    </div>
                  </div>
                </div>

                {/* Action: Discover Button */}
                <button
                  id={`btn-discover-${dino.id}`}
                  onClick={() => onSelectDinosaur(dino)}
                  className="w-full py-2 px-3 rounded-lg bg-[#1E1E24] hover:bg-[#C5A059] text-[#F2E7D5] hover:text-[#0A0A0B] font-semibold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 border border-[#2A2A2E] hover:border-transparent cursor-pointer"
                >
                  <span>Discover Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};
