import React, { useState, useEffect } from 'react';
import { PALEONTOLOGY_METHODS } from '../data/howWeKnow';
import { PaleontologyMethod } from '../types';
import { 
  ArrowRight,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Compass,
  CheckCircle2
} from 'lucide-react';

interface HowWeKnowViewProps {
  initialCategory?: string;
}

export const HowWeKnowView: React.FC<HowWeKnowViewProps> = ({ initialCategory }) => {
  const [activeCategory, setActiveCategory] = useState<string>(initialCategory || 'ALL');
  const [selectedMethod, setSelectedMethod] = useState<PaleontologyMethod>(() => {
    if (initialCategory && initialCategory !== 'ALL') {
      return PALEONTOLOGY_METHODS.find((m) => m.category === initialCategory) || PALEONTOLOGY_METHODS[0];
    }
    return PALEONTOLOGY_METHODS[0];
  });

  useEffect(() => {
    if (initialCategory) {
      setActiveCategory(initialCategory);
      const firstMatch =
        initialCategory === 'ALL'
          ? PALEONTOLOGY_METHODS[0]
          : PALEONTOLOGY_METHODS.find((m) => m.category === initialCategory);
      if (firstMatch) setSelectedMethod(firstMatch);
    }
  }, [initialCategory]);

  const categories = ['ALL', 'Anatomy', 'Trace Evidence', 'Biochemistry', 'Geology & Dating', 'Imaging & Digital'];

  const filteredMethods = PALEONTOLOGY_METHODS.filter(
    (m) => activeCategory === 'ALL' || m.category === activeCategory
  );

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    const list = cat === 'ALL' ? PALEONTOLOGY_METHODS : PALEONTOLOGY_METHODS.filter((m) => m.category === cat);
    if (list.length > 0 && !list.some((m) => m.id === selectedMethod.id)) {
      setSelectedMethod(list[0]);
    }
  };

  return (
    <div id="how-we-know-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center sm:text-left">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
          EMPIRICAL SCIENTIFIC METHODOLOGY
        </div>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
          How Paleontologists Know
        </h1>
        <p className="text-sm text-[#A19B8F] mt-2 max-w-3xl">
          Paleobiology is not guesswork—it is rigorous empirical detective work. Discover the scientific avenues used to reconstruct anatomy, coloration, locomotion, temperature, and ecology from the rock record.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center gap-2 mb-8 bg-[#151518] p-2.5 rounded-xl border border-[#2A2A2E]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
              activeCategory === cat
                ? 'bg-[#C5A059] text-[#0A0A0B] font-bold'
                : 'bg-[#1E1E24] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Main Grid: Methods Navigator (Left) and In-Depth Method Exhibition (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Methods Navigator List */}
        <div className="lg:col-span-5 space-y-3">
          {filteredMethods.map((method) => {
            const isSelected = selectedMethod.id === method.id;
            return (
              <button
                key={method.id}
                id={`method-nav-${method.id}`}
                onClick={() => setSelectedMethod(method)}
                className={`w-full p-4 rounded-xl text-left border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-[#1E1E24] border-[#C5A059] shadow-xl shadow-black/70'
                    : 'bg-[#151518] border-[#2A2A2E] hover:border-[#C5A059]/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                      {method.category}
                    </span>
                  </div>
                  <h3 className="font-serif text-base font-bold text-[#F2E7D5]">
                    {method.title}
                  </h3>
                  <p className="text-xs text-[#A19B8F] line-clamp-1 mt-0.5">
                    {method.subtitle}
                  </p>
                </div>

                <div
                  className={`p-2 rounded-lg mt-1 flex-shrink-0 transition-colors ${
                    isSelected ? 'bg-[#C5A059] text-[#0A0A0B]' : 'bg-[#1E1E24] text-[#A19B8F]'
                  }`}
                >
                  <ArrowRight className="w-4 h-4" />
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Method In-Depth Exhibition Card */}
        <div className="lg:col-span-7 bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
          {/* Method Hero Image */}
          {selectedMethod.imageUrl && (
            <div className="always-dark-surface relative aspect-[16/9] rounded-xl overflow-hidden bg-[#121417] border border-[#3F3F46]">
              <img
                src={selectedMethod.imageUrl}
                alt={selectedMethod.title}
                className="w-full h-full object-cover filter brightness-90"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (target.dataset.fallbackApplied) return;
                  target.dataset.fallbackApplied = '1';
                  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450"><rect width="800" height="450" fill="#18181B"/><text x="400" y="225" font-family="sans-serif" font-size="18" fill="#FBBF24" text-anchor="middle" font-weight="bold">${selectedMethod.title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text></svg>`;
                  target.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-transparent to-black/40" />

              <div className="absolute bottom-4 left-4 right-4">
                <span className="badge-luxury">
                  {selectedMethod.category}
                </span>
                <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#FFFFFF] mt-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                  {selectedMethod.title}
                </h2>
              </div>
            </div>
          )}

          {/* Scientific Subtitle & Core Principle */}
          <div className="space-y-3">
            <p className="font-serif text-sm sm:text-base text-[#C5A059] italic">
              {selectedMethod.subtitle}
            </p>
            <p className="text-xs sm:text-sm text-[#F2E7D5] leading-relaxed">
              {selectedMethod.summary}
            </p>
          </div>

          {/* How It Works & What It Reveals Grid */}
          <div className="grid grid-cols-1 gap-4">
            <div className="p-4 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                Laboratory & Field Process
              </div>
              <p className="text-xs text-[#A19B8F] leading-relaxed">
                {selectedMethod.howItWorks}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] space-y-2">
              <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                What It Reveals To Science
              </div>
              <p className="text-xs text-[#A19B8F] leading-relaxed">
                {selectedMethod.whatItReveals}
              </p>
            </div>
          </div>

          {/* Benchmark Fossil Example */}
          <div className="p-4 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] text-xs space-y-1.5">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
              <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
              Benchmark Fossil Specimen
            </div>
            <div className="font-serif text-sm font-bold text-[#F2E7D5]">
              {selectedMethod.famousExample}
            </div>
          </div>

          {/* Scientific Limitations & Confidence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 rounded-xl bg-[#1E1E24]/60 border border-[#2A2A2E] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-amber-400">
                <AlertTriangle className="w-3 h-3 text-amber-400" />
                Limitations & Biases
              </div>
              <p className="text-[11px] text-[#A19B8F] leading-relaxed">
                {selectedMethod.limitations}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#1E1E24]/60 border border-[#2A2A2E] space-y-1">
              <div className="flex items-center gap-1.5 text-[10px] uppercase font-bold tracking-widest text-blue-400">
                <ShieldCheck className="w-3 h-3 text-blue-400" />
                Empirical Confidence
              </div>
              <p className="text-[11px] text-[#A19B8F] leading-relaxed">
                {selectedMethod.scientificConfidence}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
