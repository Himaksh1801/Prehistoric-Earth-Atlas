import React, { useState } from 'react';
import { Dinosaur } from '../types';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { DinosaurThumbnail } from './DinosaurThumbnail';
import { useSettings } from '../context/SettingsContext';
import { formatLength, formatMass } from '../utils/unitFormatters';
import { 
  Scale, 
  Plus, 
  X, 
  Ruler, 
  Weight, 
  Calendar, 
  Utensils, 
  MapPin, 
  User, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface ComparisonViewProps {
  selectedIds: string[];
  onToggleDino: (id: string) => void;
  onClearAll: () => void;
  onSelectDinosaur: (dino: Dinosaur) => void;
}

export const ComparisonView: React.FC<ComparisonViewProps> = ({
  selectedIds,
  onToggleDino,
  onClearAll,
  onSelectDinosaur,
}) => {
  const { settings } = useSettings();
  const { unitSystem } = settings;
  // If fewer than 2 dinosaurs selected, pre-populate with iconic pair (T. rex & Spinosaurus or Triceratops)
  const effectiveIds = selectedIds.length >= 2 
    ? selectedIds.slice(0, 4) 
    : selectedIds.length === 1 
      ? [selectedIds[0], selectedIds[0] === 'tyrannosaurus-rex' ? 'spinosaurus' : 'tyrannosaurus-rex']
      : ['tyrannosaurus-rex', 'triceratops', 'brachiosaurus'];

  const selectedDinosaurs = effectiveIds
    .map((id) => DINOSAURS_DATA.find((d) => d.id === id || d.id.startsWith(id)))
    .filter((d): d is Dinosaur => Boolean(d));

  const [searchDinoModal, setSearchDinoModal] = useState(false);

  // Maximum length in selection for proportional visualization
  const maxLength = Math.max(...selectedDinosaurs.map((d) => d.length), 10);
  const maxHeight = Math.max(...selectedDinosaurs.map((d) => d.height), 4);

  return (
    <div id="dinosaur-comparison-page" className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div>
          <div className="text-[10px] font-sans tracking-[0.2em] text-[#C5A059] uppercase font-bold mb-2">
            BIOMETRIC & SCALE COMPARATIVE SUITE
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
            Dinosaur Comparison
          </h1>
          <p className="text-sm text-[#A19B8F] mt-2 max-w-2xl">
            Compare anatomical dimensions, skeletal lengths, body mass estimates, and ecological niches side-by-side with human reference scale.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {selectedDinosaurs.length < 4 && (
            <button
              onClick={() => setSearchDinoModal(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#DFBE7B] text-[#0A0A0B] font-bold text-xs uppercase tracking-widest transition-colors cursor-pointer shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add Dinosaur ({selectedDinosaurs.length}/4)</span>
            </button>
          )}

          <button
            onClick={onClearAll}
            className="px-4 py-2.5 rounded-lg bg-[#151518] hover:bg-[#1E1E24] text-xs font-semibold text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E] hover:border-[#C5A059] transition-colors cursor-pointer"
          >
            Reset Selection
          </button>
        </div>
      </div>

      {/* Visual Scale Comparison Stage */}
      <section className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 sm:p-8 mb-12 shadow-2xl">
        <div className="flex items-center justify-between mb-4 border-b border-[#2A2A2E] pb-3">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#C5A059]">
            <Scale className="w-4 h-4" />
            <span>Proportional Scale Silhouette Visualizer</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-[#A19B8F]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C5A059]" />
            <span>Human Benchmark = {formatLength(1.8, unitSystem)}</span>
          </div>
        </div>

        {/* Visual Scale Diagram */}
        <div className="relative h-64 sm:h-72 w-full bg-[#0A0A0B] rounded-xl border border-[#2A2A2E] p-4 flex items-end justify-around gap-4 overflow-x-auto">
          {/* Human reference silhouette */}
          <div className="flex flex-col items-center justify-end h-full flex-shrink-0 z-10">
            <div
              className="bg-[#C5A059] w-5 rounded-t-sm flex items-center justify-center text-[9px] font-mono text-[#0A0A0B]"
              style={{ height: `${(1.8 / maxHeight) * 75}%` }}
              title={`Human Reference: ${formatLength(1.8, unitSystem)}, ${formatMass(80, unitSystem)}`}
            >
              <User className="w-3.5 h-3.5 text-[#0A0A0B]" />
            </div>
            <div className="text-[10px] font-bold text-[#C5A059] mt-1.5 whitespace-nowrap">Human</div>
            <div className="text-[9px] font-mono text-[#A19B8F]">{formatLength(1.8, unitSystem)}</div>
          </div>

          {/* Dinosaurs Proportional Bars & Silhouettes */}
          {selectedDinosaurs.map((dino, idx) => {
            const heightPercent = Math.min(95, Math.max(15, (dino.height / maxHeight) * 85));
            const colors = ['#C5A059', '#DFBE7B', '#A19B8F', '#F2E7D5'];
            const color = colors[idx % colors.length];

            return (
              <div
                key={dino.id}
                className="flex flex-col items-center justify-end h-full flex-1 min-w-[120px] max-w-[200px]"
              >
                {/* Proportional Box with Dinosaur Image preview */}
                <div
                  className="w-full rounded-t-lg relative overflow-hidden flex flex-col justify-between p-2 shadow-lg transition-all duration-300 group hover:brightness-110"
                  style={{
                    height: `${heightPercent}%`,
                    backgroundColor: `${color}18`,
                    border: `1px solid ${color}60`,
                  }}
                >
                  <img
                    src={dino.thumbnail}
                    alt={dino.name}
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover opacity-35 filter contrast-125"
                  />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#F2E7D5] bg-black/70 px-1.5 py-0.5 rounded">
                      {formatLength(dino.length, unitSystem)} L
                    </span>
                    <button
                      onClick={() => onToggleDino(dino.id)}
                      className="p-1 rounded bg-black/80 hover:bg-[#C5A059] text-white hover:text-black cursor-pointer transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="relative z-10 text-[10px] font-mono font-bold text-[#DFBE7B] bg-black/80 px-1.5 py-0.5 rounded w-fit">
                    {formatLength(dino.height, unitSystem)} H
                  </div>
                </div>

                <div className="text-xs font-sans font-bold text-[#F2E7D5] mt-2 truncate w-full text-center">
                  {dino.commonName}
                </div>
                <div className="text-[10px] font-mono text-[#A19B8F]">
                  {formatMass(dino.mass, unitSystem, 'long')}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Biometric Comparison Table */}
      <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#2A2A2E] bg-[#1E1E24]">
                <th className="p-4 sm:p-5 font-sans text-xs tracking-widest uppercase text-[#C5A059] font-bold w-48">
                  Biometric Spec
                </th>
                {selectedDinosaurs.map((dino) => (
                  <th key={dino.id} className="p-4 sm:p-5 min-w-[200px]">
                    <div 
                      onClick={() => onSelectDinosaur(dino)}
                      className="cursor-pointer group/th"
                    >
                      <DinosaurThumbnail
                        dino={dino}
                        aspectRatio="aspect-[16/10]"
                        className="rounded-lg mb-2.5 overflow-hidden border border-[#2A2A2E] group-hover/th:border-[#C5A059] transition-colors"
                        imageClassName="group-hover/th:scale-105"
                      />
                      <div className="font-sans text-base font-bold text-[#F2E7D5] group-hover/th:text-[#C5A059] transition-colors">
                        {dino.commonName}
                      </div>
                      <div className="font-sans italic text-xs text-[#A19B8F] font-normal">
                        {dino.name}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2A2A2E]">
              {/* Length */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#C5A059]" />
                  <span>Length (Total)</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 font-mono text-sm text-[#F2E7D5] font-bold">
                    {formatLength(dino.length, unitSystem, 'long')}
                  </td>
                ))}
              </tr>

              {/* Height */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <Ruler className="w-4 h-4 text-[#C5A059]" />
                  <span>Height (Hip)</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 font-mono text-sm text-[#F2E7D5] font-bold">
                    {formatLength(dino.height, unitSystem, 'long')}
                  </td>
                ))}
              </tr>

              {/* Mass */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <Weight className="w-4 h-4 text-[#C5A059]" />
                  <span>Estimated Mass</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 font-mono text-sm text-[#C5A059] font-bold">
                    {formatMass(dino.mass, unitSystem, 'long')}
                  </td>
                ))}
              </tr>

              {/* Period & Age */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#C5A059]" />
                  <span>Geological Period</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 text-[#F2E7D5]">
                    <span className="font-semibold text-[#DFBE7B]">{dino.period}</span> ({dino.age})
                  </td>
                ))}
              </tr>

              {/* Diet */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-[#C5A059]" />
                  <span>Dietary Niche</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 font-semibold text-[#F2E7D5]">
                    {dino.diet}
                  </td>
                ))}
              </tr>

              {/* Location Discovered */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F] flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#C5A059]" />
                  <span>Discovery Locations</span>
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 text-[#DFBE7B]">
                    {dino.locations.join(', ')}
                  </td>
                ))}
              </tr>

              {/* Classification */}
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F]">
                  Taxonomic Clade
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5 text-[#A19B8F]">
                    <div>{dino.classification.order} &gt; {dino.classification.family}</div>
                    <div className="font-mono text-[10px] text-[#A19B8F]/70 mt-0.5">Clade: {dino.majorGroup}</div>
                  </td>
                ))}
              </tr>

              {/* Actions row */}
              <tr className="bg-[#1E1E24]/50">
                <td className="p-4 sm:p-5 font-semibold text-[#A19B8F]">
                  Direct Profile
                </td>
                {selectedDinosaurs.map((dino) => (
                  <td key={dino.id} className="p-4 sm:p-5">
                    <button
                      onClick={() => onSelectDinosaur(dino)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C5A059] hover:text-[#DFBE7B] uppercase tracking-wider cursor-pointer"
                    >
                      <span>Read Dossier</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Dinosaur Modal Selector */}
      {searchDinoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSearchDinoModal(false)}
        >
          <div
            className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 max-w-2xl w-full max-h-[80vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#2A2A2E] mb-4">
              <h3 className="font-serif text-lg font-bold text-[#F2E7D5]">
                Add Dinosaur to Comparison
              </h3>
              <button
                onClick={() => setSearchDinoModal(false)}
                className="p-1 rounded hover:bg-[#1E1E24] text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto space-y-2 flex-1 pr-1">
              {DINOSAURS_DATA.map((dino) => {
                const isAlreadySelected = selectedDinosaurs.some((s) => s.id === dino.id);
                return (
                  <div
                    key={dino.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                      isAlreadySelected
                        ? 'bg-[#1E1E24]/40 border-[#2A2A2E] opacity-60'
                        : 'bg-[#1E1E24] border-[#2A2A2E] hover:border-[#C5A059] cursor-pointer'
                    }`}
                    onClick={() => {
                      if (!isAlreadySelected) {
                        onToggleDino(dino.id);
                        setSearchDinoModal(false);
                      }
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <DinosaurThumbnail
                        dino={dino}
                        aspectRatio="aspect-[4/3]"
                        className="w-12 h-10 rounded overflow-hidden flex-shrink-0"
                      />
                      <div>
                        <div className="font-sans text-sm font-bold text-[#F2E7D5]">
                          {dino.commonName}
                        </div>
                        <div className="text-xs text-[#A19B8F]">
                          {dino.period} • {dino.diet} • {formatLength(dino.length, unitSystem)} • {formatMass(dino.mass, unitSystem)}
                        </div>
                      </div>
                    </div>

                    <button
                      disabled={isAlreadySelected}
                      className={`px-3 py-1 rounded text-xs font-semibold ${
                        isAlreadySelected
                          ? 'bg-white/5 text-[#A19B8F]'
                          : 'bg-[#C5A059] text-[#0A0A0B] hover:bg-[#DFBE7B]'
                      }`}
                    >
                      {isAlreadySelected ? 'Added' : 'Select'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
