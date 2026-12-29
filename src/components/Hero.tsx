import React from 'react';
import { DustCanvas } from './DustCanvas';
import { Compass, Clock, ArrowRight, Brain, Globe2 } from 'lucide-react';
import { NavTab } from './Navbar';
import heroImage from '../assets/images/dinosaur_museum_hero_1788620721523.jpg';

interface HeroProps {
  onExploreDinosaurs: () => void;
  onExploreAtlas?: () => void;
  onExploreTimeline: () => void;
  onExploreFossils: () => void;
  onExploreQuiz?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onExploreDinosaurs,
  onExploreAtlas,
  onExploreTimeline,
  onExploreFossils,
  onExploreQuiz,
}) => {
  return (
    <section id="hero-section" className="always-dark-surface relative min-h-[85vh] flex items-center justify-center overflow-hidden border-b border-[#2A2A2E] bg-[#0A0A0B]">
      {/* Cinematic Background with atmospheric layers */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Prehistoric fossil skeleton of Tyrannosaurus rex in museum hall"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-30 filter contrast-110 scale-[1.02]"
        />
        {/* Deep Dark Luxury Vignette and gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/80 to-[#0A0A0B]/55" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#F59E0B]/12 via-[#0A0A0B]/75 to-[#0A0A0B]" />
      </div>

      {/* Animated dust particles */}
      <DustCanvas />

      {/* Hero Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-16 sm:py-20">
        {/* Main Logo Emblem - Lightweight Optimized Asset */}
        <div className="flex justify-center mb-7">
          <div className="relative group w-full max-w-[260px] sm:max-w-[340px] md:max-w-[380px]">
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-[#F59E0B]/30 via-[#FDE68A]/45 to-[#F59E0B]/30 blur-lg opacity-60 group-hover:opacity-90 transition duration-500" />
            <div className="relative w-full aspect-[1071/768] rounded-2xl overflow-hidden border border-[#F59E0B]/70 shadow-[0_15px_50px_rgba(0,0,0,0.85)] bg-[#070b14] p-1.5 flex items-center justify-center">
              <img
                src="/assets/atlas-emblem.jpg"
                alt="Prehistoric Earth Atlas - The Prehistoric Wonders of the World"
                className="w-full h-full object-contain rounded-xl group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>
          </div>
        </div>

        {/* Unboxed Museum Kicker */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#FDE68A] mb-5">
          <span>Curated Paleontological Survey</span>
          <span aria-hidden="true" className="text-[#F59E0B]">·</span>
          <span className="text-[#E2E8F0]">Global Fossil Atlas</span>
        </div>

        {/* Primary Headline */}
        <h1 className="font-display text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-[0.03em] sm:tracking-[0.06em] text-white leading-[1.12] mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] break-words">
          PREHISTORIC <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-[#FEF3C7] via-[#FDE68A] to-[#F59E0B] bg-clip-text text-transparent drop-shadow-[0_2px_12px_rgba(245,158,11,0.5)]">
            EARTH ATLAS
          </span>
        </h1>

        {/* Subheadline / Suggestion */}
        <p className="font-editorial italic text-lg sm:text-2xl text-[#FDE68A] max-w-2xl mx-auto font-normal leading-relaxed mb-6 text-balance drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
          “The Prehistoric Wonders of the World”
        </p>

        {/* Description text */}
        <p className="text-xs sm:text-base text-[#E2E8F0] max-w-2xl mx-auto leading-relaxed mb-8 sm:mb-10 px-2 sm:px-0">
          Enter a digital natural history museum. Unravel anatomical osteology, geological timelines, 3D global fossil excavation sites, and authentic holotype records grounded in peer-reviewed paleontology.
        </p>

        {/* Primary Actions */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-2.5 sm:gap-4 w-full max-w-2xl mx-auto">
          <button
            id="hero-explore-dinosaurs-btn"
            onClick={onExploreDinosaurs}
            className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0A0A0B] font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-[#F59E0B]/25 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Compass className="w-4 h-4 text-[#0A0A0B]" />
            <span>Explore Dinosaurs</span>
            <ArrowRight className="w-4 h-4 text-[#0A0A0B]" />
          </button>

          {onExploreAtlas && (
            <button
              id="hero-explore-atlas-btn"
              onClick={onExploreAtlas}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-lg bg-[#18181B] hover:bg-[#F59E0B] text-[#FDE68A] hover:text-[#0A0A0B] border border-[#F59E0B]/80 font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-[#F59E0B]/25 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Globe2 className="w-4 h-4 text-[#FBBF24]" />
              <span>Dinosaur Atlas · 3D Globe</span>
            </button>
          )}

          {onExploreQuiz && (
            <button
              id="hero-explore-quiz-btn"
              onClick={onExploreQuiz}
              className="w-full sm:w-auto px-5 sm:px-6 py-3 rounded-lg bg-emerald-950/70 hover:bg-emerald-600 text-emerald-200 hover:text-black border border-emerald-400/60 font-bold text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-emerald-900/30 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Brain className="w-4 h-4" />
              <span>Quiz Mode</span>
            </button>
          )}

          <button
            id="hero-explore-timeline-btn"
            onClick={onExploreTimeline}
            className="w-full sm:w-auto px-6 py-3 rounded-lg bg-[#18181B] hover:bg-[#27272A] text-[#FFFFFF] border border-[#52525B] hover:border-[#F59E0B] font-semibold text-xs tracking-widest uppercase transition-all duration-300 hover:shadow-xl hover:shadow-black/70 active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Clock className="w-4 h-4 text-[#FBBF24]" />
            <span>Timeline</span>
          </button>
        </div>

        {/* High-Contrast Museum Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-16 pt-10 border-t border-[#3F3F46] text-left max-w-4xl mx-auto">
          <div className="stat-card-luxury">
            <div className="text-[10px] text-[#D1D5DB] uppercase tracking-widest font-semibold mb-1">Origin of Dinosaurs</div>
            <div className="text-2xl font-bold font-serif text-[#FBBF24]">230 MYA</div>
          </div>
          <div className="stat-card-luxury">
            <div className="text-[10px] text-[#D1D5DB] uppercase tracking-widest font-semibold mb-1">Mesozoic Epochs</div>
            <div className="text-2xl font-bold font-serif text-[#FFFFFF]">3 Periods</div>
          </div>
          <div className="stat-card-luxury">
            <div className="text-[10px] text-[#D1D5DB] uppercase tracking-widest font-semibold mb-1">Peer-Reviewed Data</div>
            <div className="text-2xl font-bold font-serif text-[#FBBF24]">100% Verified</div>
          </div>
          <div className="stat-card-luxury">
            <div className="text-[10px] text-[#D1D5DB] uppercase tracking-widest font-semibold mb-1">Cartographic Engine</div>
            <div className="text-2xl font-bold font-serif text-[#FFFFFF]">D3 Deep-Time</div>
          </div>
        </div>
      </div>
    </section>
  );
};
