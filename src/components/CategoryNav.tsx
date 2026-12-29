import React, { useMemo } from 'react';
import { Flame, Trees, Sparkles, Wind, Waves, Compass, History, Lightbulb } from 'lucide-react';
import { ALL_CATALOG_TAXA } from '../data/dinosaurs';
import { getCategoryCounts } from '../utils/taxonomyFilters';

interface CategoryNavProps {
  onSelectCategory: (category: string) => void;
}

export const CategoryNav: React.FC<CategoryNavProps> = ({ onSelectCategory }) => {
  const counts = useMemo(() => getCategoryCounts(ALL_CATALOG_TAXA), []);

  const categories = [
    {
      id: 'Carnivores',
      name: 'Carnivores',
      subtitle: 'Apex Predators & Theropoda',
      meta: `${counts['Carnivores']} Taxa`,
      icon: <Flame className="w-4 h-4 text-[#C5A059]" />,
    },
    {
      id: 'Herbivores',
      name: 'Herbivores',
      subtitle: 'Sauropods, Ceratopsians & Armored',
      meta: `${counts['Herbivores']} Taxa`,
      icon: <Trees className="w-4 h-4 text-[#DFBE7B]" />,
    },
    {
      id: 'Omnivores',
      name: 'Omnivores',
      subtitle: 'Generalist Mesozoic Foragers',
      meta: `${counts['Omnivores']} Taxa`,
      icon: <Sparkles className="w-4 h-4 text-[#C5A059]" />,
    },
    {
      id: 'Flying reptiles',
      name: 'Flying Reptiles',
      subtitle: 'Pterosauria & Early Winged Taxa',
      meta: `Pterosauria · ${counts['Flying reptiles']}`,
      icon: <Wind className="w-4 h-4 text-[#F2E7D5]" />,
    },
    {
      id: 'Marine reptiles',
      name: 'Marine Reptiles',
      subtitle: 'Mosasaurs & Apex Sea Hunters',
      meta: `Mosasauridae · ${counts['Marine reptiles']}`,
      icon: <Waves className="w-4 h-4 text-[#DFBE7B]" />,
    },
    {
      id: 'Early dinosaurs',
      name: 'Early Dinosaurs',
      subtitle: 'Triassic & Early Jurassic Pioneers',
      meta: `Triassic/Early Jur. · ${counts['Early dinosaurs']}`,
      icon: <Compass className="w-4 h-4 text-[#C5A059]" />,
    },
    {
      id: 'Late dinosaurs',
      name: 'Late Dinosaurs',
      subtitle: 'Campanian & Maastrichtian Climax',
      meta: `Late Cret. · ${counts['Late dinosaurs']}`,
      icon: <History className="w-4 h-4 text-[#DFBE7B]" />,
    },
    {
      id: 'Newly discovered species',
      name: 'Newly Discovered',
      subtitle: 'Modern Breakthrough Finds (1990+)',
      meta: `Recent · ${counts['Newly discovered species']}`,
      icon: <Lightbulb className="w-4 h-4 text-[#C5A059]" />,
    },
  ];

  return (
    <section id="category-navigation-section" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          CURATED TAXONOMIC PATHWAYS
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
          Explore by Category
        </h2>
        <p className="text-sm text-[#CBD5E1] mt-2">
          Navigate the prehistoric ecosystem through ecological niches, evolutionary epochs, and anatomical adaptations.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            id={`category-btn-${cat.id.toLowerCase().replace(/\s+/g, '-')}`}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className="p-5 rounded-xl bg-[#151518] border border-[#2A2A2E] hover:border-[#C5A059] hover:bg-[#1A1A1E] text-left transition-all duration-200 hover:shadow-[0_12px_30px_rgba(0,0,0,0.8),0_0_1px_1px_rgba(197,160,89,0.2)] hover:-translate-y-0.5 cursor-pointer group"
          >
            <div className="flex items-center justify-between mb-3 gap-2">
              <div className="p-2.5 rounded-lg bg-[#1E1E24] border border-[#2A2A2E] group-hover:border-[#C5A059]/50 transition-colors">
                {cat.icon}
              </div>
              <span className="text-[10px] font-mono tabular-nums tracking-wider text-[#CBD5E1] group-hover:text-[#FBBF24] transition-colors font-medium whitespace-nowrap">
                {cat.meta}
              </span>
            </div>

            <h3 className="font-serif text-base font-bold text-[#FFFFFF] group-hover:text-[#FBBF24] transition-colors">
              {cat.name}
            </h3>
            <p className="text-xs text-[#CBD5E1] mt-1 leading-snug">
              {cat.subtitle}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};
