import React from 'react';
import { Dinosaur, EvidenceStatus } from '../types';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { useSettings } from '../context/SettingsContext';
import { useNotebook } from '../context/NotebookContext';
import { MapsGroundingPanel } from './MapsGroundingPanel';
import { formatLength, formatMass } from '../utils/unitFormatters';
import { 
  ArrowLeft, 
  Scale, 
  BookOpen, 
  ExternalLink, 
  ShieldCheck, 
  CheckCircle2, 
  HelpCircle, 
  AlertCircle, 
  Info,
  Calendar,
  MapPin,
  Utensils,
  Ruler,
  Weight,
  Layers,
  Award,
  Activity,
  Sparkles,
  Bookmark,
  Save
} from 'lucide-react';

interface DinosaurDetailViewProps {
  dinosaur: Dinosaur;
  onBack: () => void;
  onCompareWithThis: (dinoId: string) => void;
  onSelectOtherDinosaur: (dino: Dinosaur) => void;
  allDinosaurs: Dinosaur[];
}

export const DinosaurDetailView: React.FC<DinosaurDetailViewProps> = ({
  dinosaur,
  onBack,
  onCompareWithThis,
  onSelectOtherDinosaur,
  allDinosaurs,
}) => {
  const { settings } = useSettings();
  const { unitSystem } = settings;
  const { getBookmark, saveBookmark, removeBookmark } = useNotebook();
  const existingBookmark = getBookmark(dinosaur.id);
  const [noteOpen, setNoteOpen] = React.useState(false);
  const [noteInput, setNoteInput] = React.useState(existingBookmark?.note || '');

  React.useEffect(() => {
    setNoteInput(existingBookmark?.note || '');
  }, [existingBookmark?.note, dinosaur.id]);
  const getStatusBadge = (status: EvidenceStatus) => {
    switch (status) {
      case 'FACT':
        return {
          label: 'FACT',
          color: 'text-emerald-300 bg-emerald-950/40 border-emerald-700/50',
          icon: <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />,
          desc: 'Direct empirical fossil verification with reproducible physical evidence.',
        };
      case 'EVIDENCE':
        return {
          label: 'EVIDENCE',
          color: 'text-[#DFBE7B] bg-[#1E1E24] border-[#C5A059]/60',
          icon: <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />,
          desc: 'Supported by trace fossils, bone pathologies, or comparative anatomy.',
        };
      case 'ESTIMATE':
        return {
          label: 'ESTIMATE',
          color: 'text-[#C5A059] bg-[#151518] border-[#C5A059]/40',
          icon: <Info className="w-3.5 h-3.5 text-[#C5A059]" />,
          desc: 'Calculated via biomechanical equations, finite element stress models, or allometric scaling.',
        };
      case 'HYPOTHESIS':
        return {
          label: 'HYPOTHESIS',
          color: 'text-[#A19B8F] bg-[#151518] border-[#2A2A2E]',
          icon: <HelpCircle className="w-3.5 h-3.5 text-[#A19B8F]" />,
          desc: 'Proposed academic interpretation under active scholarly peer discussion.',
        };
    }
  };

  // Related dinosaurs in same period or diet
  const relatedDinosaurs = allDinosaurs
    .filter((d) => d.id !== dinosaur.id && (d.period === dinosaur.period || d.majorGroup === dinosaur.majorGroup))
    .slice(0, 3);

  return (
    <article id={`dinosaur-detail-${dinosaur.id}`} className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Navigation breadcrumb & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#151518] hover:bg-[#1E1E24] border border-[#2A2A2E] hover:border-[#C5A059] text-xs font-semibold text-[#A19B8F] hover:text-[#F2E7D5] transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dinosaur Archives</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            id="detail-bookmark-btn"
            type="button"
            onClick={() => {
              if (existingBookmark) {
                setNoteOpen((v) => !v);
              } else {
                saveBookmark({
                  dinosaurId: dinosaur.id,
                  commonName: dinosaur.commonName,
                  scientificName: dinosaur.name,
                  period: dinosaur.period,
                  note: '',
                });
                setNoteOpen(true);
              }
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-all border cursor-pointer shadow-sm ${
              existingBookmark
                ? 'bg-[#F59E0B] text-zinc-950 border-[#FBBF24]'
                : 'bg-[#151518] hover:bg-[#C5A059] text-[#F2E7D5] hover:text-[#0A0A0B] border-[#2A2A2E] hover:border-[#C5A059]'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            <span>
              {existingBookmark ? 'Bookmarked · Field Note' : 'Bookmark Specimen'}
            </span>
          </button>

          <button
            onClick={() => onCompareWithThis(dinosaur.id)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#151518] hover:bg-[#C5A059] text-xs font-semibold text-[#F2E7D5] hover:text-[#0A0A0B] transition-all border border-[#2A2A2E] hover:border-[#C5A059] transition-all cursor-pointer shadow-sm"
          >
            <Scale className="w-3.5 h-3.5" />
            <span>Compare Size</span>
          </button>
        </div>
      </div>

      {noteOpen && (
        <div className="mb-8 p-4 rounded-xl bg-[#151518] border border-amber-500/40 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Personal Field Note · {dinosaur.commonName}
            </div>
            {existingBookmark && (
              <button
                type="button"
                onClick={() => {
                  void removeBookmark(dinosaur.id);
                  setNoteOpen(false);
                }}
                className="text-xs text-rose-400 hover:text-rose-300 cursor-pointer"
              >
                Remove Bookmark
              </button>
            )}
          </div>
          <textarea
            value={noteInput}
            maxLength={600}
            rows={2}
            onChange={(e) => setNoteInput(e.target.value)}
            placeholder="Record museum repository, osteology observations, or study reminders (saved locally on this device)..."
            className="w-full bg-[#0E0E11] border border-[#2A2A2E] focus:border-amber-500 rounded-lg p-2.5 text-xs text-[#F2E7D5] outline-none"
          />
          <div className="flex items-center justify-between text-[11px] text-[#A19B8F]">
            <span>{noteInput.length}/600 chars</span>
            <button
              type="button"
              onClick={async () => {
                await saveBookmark({
                  dinosaurId: dinosaur.id,
                  commonName: dinosaur.commonName,
                  scientificName: dinosaur.name,
                  period: dinosaur.period,
                  note: noteInput,
                });
                setNoteOpen(false);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-zinc-950 font-bold text-xs cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Field Note</span>
            </button>
          </div>
        </div>
      )}

      {/* Header Banner with Large Dinosaur Image */}
      <div className="always-dark-surface relative rounded-2xl overflow-hidden border border-[#3F3F46] bg-[#121417] mb-10 shadow-2xl">
        <div className="relative h-80 sm:h-96 md:h-[420px] w-full overflow-hidden">
          <img
            src={dinosaur.heroImage}
            alt={dinosaur.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center filter brightness-90 contrast-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121417] via-[#121417]/75 to-black/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#121417]/95 via-[#121417]/40 to-transparent" />

          {/* Translucent Background Species Watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute top-6 right-6 font-sans text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-widest text-[rgba(255,255,255,0.25)] leading-none text-right"
          >
            {dinosaur.commonName}
          </div>

          {/* Overlay Typography */}
          <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className="badge-luxury">
                {dinosaur.period} Period
              </span>
              <span className="px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest text-[#FFFFFF] bg-[#18181B]/85 border border-[#52525B] uppercase backdrop-blur-sm">
                {dinosaur.epoch}
              </span>
              {dinosaur.meaning && (
                <span className="text-xs text-[#FDF0D5] italic hidden sm:inline">
                  “{dinosaur.meaning}”
                </span>
              )}
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-bold text-[#FFFFFF] tracking-tight mb-2 leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {dinosaur.commonName}
            </h1>
            <div className="font-sans italic text-lg sm:text-xl text-[#FDF0D5]">
              {dinosaur.name}
              {dinosaur.pronunciation && (
                <span className="text-sm not-italic font-sans text-[#E2E8F0] ml-3">
                  [{dinosaur.pronunciation}]
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Quick Facts Sub-header strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 p-6 bg-[#121417] border-t border-[#27272A] text-xs">
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">APPROX. AGE</div>
            <div className="text-sm font-semibold text-[#E2E8F0] mt-0.5">{dinosaur.age}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">DISCOVERY LOCATION</div>
            <div className="text-sm font-semibold text-[#E2E8F0] mt-0.5 truncate" title={dinosaur.locations.join(', ')}>
              {dinosaur.locations[0]}
            </div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">DIETARY NICHE</div>
            <div className="text-sm font-semibold text-[#F97316] mt-0.5">{dinosaur.diet}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">LENGTH (SKELETON)</div>
            <div className="text-sm font-semibold text-[#E2E8F0] mt-0.5">{formatLength(dinosaur.length, unitSystem, 'long')}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">ESTIMATED MASS</div>
            <div className="text-sm font-semibold text-[#E2E8F0] mt-0.5">{formatMass(dinosaur.mass, unitSystem, 'long')}</div>
          </div>
          <div>
            <div className="text-[10px] uppercase font-bold tracking-widest text-[#D1D5DB]">TYPE SPECIMEN</div>
            <div className="text-sm font-mono text-[#E2E8F0] mt-0.5 truncate" title={dinosaur.typeSpecimen}>
              {dinosaur.typeSpecimen}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Facts Visual Statistics Panel */}
      <section className="mb-12">
        <div className="text-[10px] font-sans tracking-[0.2em] text-[#F59E0B] uppercase font-bold mb-3">
          ANATOMICAL METRICS PANEL
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          <div className="stat-card-luxury text-center">
            <Ruler className="w-5 h-5 text-[#FBBF24] mx-auto mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold">LENGTH</div>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F2E7D5] mt-1">{formatLength(dinosaur.length, unitSystem)}</div>
            <div className="text-[10px] text-[#A19B8F] mt-1">Snout to tail tip</div>
          </div>

          <div className="stat-card-luxury text-center">
            <Layers className="w-5 h-5 text-[#FBBF24] mx-auto mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold">HEIGHT</div>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F2E7D5] mt-1">{formatLength(dinosaur.height, unitSystem)}</div>
            <div className="text-[10px] text-[#A19B8F] mt-1">At hip joint</div>
          </div>

          <div className="stat-card-luxury text-center">
            <Weight className="w-5 h-5 text-[#FBBF24] mx-auto mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold">MASS</div>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F2E7D5] mt-1">
              {formatMass(dinosaur.mass, unitSystem, 'short')}
            </div>
            <div className="text-[10px] text-[#A19B8F] mt-1">Volumetric scan</div>
          </div>

          <div className="stat-card-luxury text-center">
            <Calendar className="w-5 h-5 text-[#FBBF24] mx-auto mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold">LIVED</div>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#F2E7D5] mt-1">{dinosaur.age.replace(' million years ago', ' MYA')}</div>
            <div className="text-[10px] text-[#A19B8F] mt-1">Stratigraphic range</div>
          </div>

          <div className="col-span-2 sm:col-span-1 stat-card-luxury text-center">
            <Utensils className="w-5 h-5 text-[#F97316] mx-auto mb-2" />
            <div className="text-[10px] uppercase tracking-widest text-[#A19B8F] font-semibold">DIET</div>
            <div className="font-serif text-2xl sm:text-3xl font-bold text-[#FBBF24] mt-1">{dinosaur.diet}</div>
            <div className="text-[10px] text-[#A19B8F] mt-1">Primary nutrition</div>
          </div>
        </div>
      </section>

      {/* Two Column Layout: Scientific Classification (Left) & Comprehensive Paleobiology (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        {/* Left Column: Scientific Classification & Holotype Provenance */}
        <div className="space-y-6">
          {/* Scientific Classification Table */}
          <div className="bg-[#151518] rounded-xl p-6 border border-[#2A2A2E]">
            <h3 className="font-serif text-sm font-bold text-[#F2E7D5] uppercase tracking-wider mb-4 border-b border-[#2A2A2E] pb-3 flex items-center justify-between">
              <span>Scientific Classification</span>
              <BookOpen className="w-4 h-4 text-[#C5A059]" />
            </h3>

            <table className="w-full text-xs">
              <tbody>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E] w-[110px]">Kingdom</th>
                  <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.kingdom}</td>
                </tr>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Phylum</th>
                  <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.phylum}</td>
                </tr>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Clade</th>
                  <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.clade}</td>
                </tr>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Order</th>
                  <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.order}</td>
                </tr>
                {dinosaur.classification.suborder && (
                  <tr>
                    <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Suborder</th>
                    <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.suborder}</td>
                  </tr>
                )}
                {dinosaur.classification.clade2 && (
                  <tr>
                    <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Clade II</th>
                    <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.clade2}</td>
                  </tr>
                )}
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Family</th>
                  <td className="py-2.5 font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.family}</td>
                </tr>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest border-b border-[#2A2A2E]">Genus</th>
                  <td className="py-2.5 font-serif italic font-medium text-[#F2E7D5] border-b border-[#2A2A2E]">{dinosaur.classification.genus}</td>
                </tr>
                <tr>
                  <th className="text-left py-2.5 text-[#C5A059] font-semibold uppercase text-[10px] tracking-widest">Species</th>
                  <td className="py-2.5 font-serif italic font-bold text-[#DFBE7B]">{dinosaur.classification.species}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Type Specimen & Repository */}
          <div className="bg-[#151518] rounded-xl p-6 border border-[#2A2A2E] text-xs space-y-3">
            <h4 className="font-serif text-xs font-bold text-[#F2E7D5] uppercase tracking-widest mb-2 border-b border-[#2A2A2E] pb-2">
              Holotype Repository
            </h4>
            <div>
              <span className="text-[#A19B8F]">Type Specimen:</span>{' '}
              <span className="font-mono text-[#F2E7D5]">{dinosaur.typeSpecimen}</span>
            </div>
            <div>
              <span className="text-[#A19B8F]">Curating Museum:</span>{' '}
              <span className="text-[#F2E7D5]">{dinosaur.typeMuseum}</span>
            </div>
            <div>
              <span className="text-[#A19B8F]">First Described:</span>{' '}
              <span className="text-[#F2E7D5]">{dinosaur.discoveryYear} by {dinosaur.discoverer}</span>
            </div>
            <div>
              <span className="text-[#A19B8F]">Geological Formations:</span>{' '}
              <span className="text-[#DFBE7B]">{dinosaur.formations.join(', ')}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Detailed Scientific Description Paragraphs */}
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-[#151518] rounded-xl p-8 border border-[#2A2A2E] space-y-6">
            <div>
              <h3 className="font-serif text-xl font-bold text-[#F2E7D5] mb-2">
                Paleobiological Description
              </h3>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.overview}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Physical Characteristics & Cranial Osteology
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.physicalCharacteristics}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Behavior, Sensory Neuroanatomy & Senses
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.behavior}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Hunting Mechanics & Diet
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.huntingAndDiet}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Social Structure & Herd Dynamics
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.socialStructure}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Growth, Histology & Ontogeny
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.growthAndOntogeny}
              </p>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E]">
              <h4 className="font-sans text-xs font-bold text-[#C5A059] uppercase tracking-widest mb-2">
                Habitat, Ecosystem & Extinction
              </h4>
              <p className="text-sm leading-relaxed text-[#A19B8F]">
                {dinosaur.description.habitatAndPaleoecology} {dinosaur.description.extinctionOrFate}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Scientific Integrity Section: Distinguishing Fact, Evidence, Estimate, and Hypothesis */}
      <section className="mb-16">
        <div className="mb-6">
          <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
            SCIENTIFIC INTEGRITY FRAMEWORK
          </div>
          <h3 className="font-serif text-2xl font-bold text-[#F2E7D5]">
            Evidence Verification & Scholarly Certainty
          </h3>
          <p className="text-sm text-[#A19B8F] mt-1 max-w-3xl">
            In accordance with natural history standards, claims are categorized by their empirical verification status to clearly distinguish direct physical fossils from biomechanical models and hypotheses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {dinosaur.scientificAssertions.map((assertion, idx) => {
            const badge = getStatusBadge(assertion.status);
            return (
              <div
                key={idx}
                className="bg-[#151518] rounded-xl p-5 border border-[#2A2A2E] hover:border-[#C5A059]/60 flex flex-col justify-between transition-all"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-widest uppercase border ${badge.color}`}
                    >
                      {badge.icon}
                      <span>{badge.label}</span>
                    </span>
                    <span className="text-[10px] text-[#A19B8F] italic">Ref: SVP Archives</span>
                  </div>

                  <h4 className="font-serif text-sm font-bold text-[#F2E7D5] mb-2 leading-snug">
                    {assertion.statement}
                  </h4>

                  <p className="text-xs text-[#A19B8F] leading-relaxed">
                    {assertion.explanation}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#2A2A2E] text-[10px] text-[#A19B8F]/80">
                  Status Definition: {badge.desc}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Sources & Citations Section */}
      <section className="mb-16 bg-[#151518] rounded-xl p-6 sm:p-8 border border-[#2A2A2E]">
        <div className="flex items-center justify-between mb-6 border-b border-[#2A2A2E] pb-4">
          <div>
            <h3 className="font-serif text-lg font-bold text-[#F2E7D5]">
              Peer-Reviewed Sources & Academic Citations
            </h3>
            <p className="text-xs text-[#A19B8F]">
              Grounding literature, museum monograph repositories, and scientific journals.
            </p>
          </div>
          <BookOpen className="w-5 h-5 text-[#C5A059]" />
        </div>

        <div className="space-y-4">
          {dinosaur.sources.map((source, i) => (
            <div
              key={i}
              className="p-4 rounded-lg bg-[#0E0E11] border border-[#2A2A2E] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div>
                <div className="font-semibold text-[#F2E7D5]">{source.title}</div>
                <div className="text-[#A19B8F] mt-0.5">
                  {source.authors} ({source.year}) • <span className="text-[#C5A059]">{source.publicationOrMuseum}</span>
                </div>
              </div>

              {source.doiOrUrl && (
                <div className="text-[11px] font-mono text-[#A19B8F] flex items-center gap-1 flex-shrink-0">
                  <span>DOI: {source.doiOrUrl}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Real-World Museums & Fossil Sites via Gemini Google Maps Grounding */}
      <section className="mb-16">
        <MapsGroundingPanel
          dinosaurId={dinosaur.id}
          dinosaurName={dinosaur.commonName}
          locationLabel={dinosaur.locations[0] || dinosaur.typeMuseum}
          defaultQuery={`Natural history museums exhibiting ${dinosaur.commonName} (${dinosaur.typeMuseum}) and fossil visitor sites in ${dinosaur.locations[0] || ''}`}
        />
      </section>

      {/* Related Dinosaurs in this Geological Stratum */}
      {relatedDinosaurs.length > 0 && (
        <section className="pt-8 border-t border-[#2A2A2E]">
          <h3 className="font-serif text-lg font-bold text-[#F2E7D5] mb-6">
            Contemporary Fauna & Co-Existing Taxa
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedDinosaurs.map((rel) => (
              <div
                key={rel.id}
                onClick={() => onSelectOtherDinosaur(rel)}
                className="bg-[#151518] rounded-xl overflow-hidden border border-[#2A2A2E] hover:border-[#C5A059] p-4 transition-all cursor-pointer group"
              >
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-black mb-3">
                  <DinosaurThumbnail
                    dino={rel}
                    aspectRatio="aspect-[16/10]"
                    imageClassName="group-hover:scale-105"
                  />
                </div>
                <h4 className="font-sans text-sm font-bold text-[#F2E7D5] group-hover:text-[#C5A059] transition-colors">
                  {rel.commonName}
                </h4>
                <div className="font-sans italic text-xs text-[#A19B8F]">
                  {rel.name}
                </div>
                <div className="text-[11px] text-[#A19B8F] mt-2">
                  {rel.period} • {rel.diet} • {rel.length}m
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </article>
  );
};
