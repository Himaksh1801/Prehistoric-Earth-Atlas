import React from 'react';
import { X, Award } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AboutModal: React.FC<AboutModalProps> = ({ isOpen, onClose }) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  if (!isOpen) return null;

  return (
    <div
      id="about-museum-modal"
      className={`fixed inset-0 z-50 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 ${
        isDark ? 'bg-black/90' : 'bg-slate-900/55'
      }`}
      onClick={onClose}
    >
      <div
        className="bg-[#151518] border border-[#2A2A2E] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#2A2A2E] pb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-20 rounded-lg overflow-hidden border border-[#C5A059]/60 flex items-center justify-center bg-[#070b14] p-0.5 shadow-inner flex-shrink-0">
              <img
                src="/assets/atlas-emblem.jpg"
                alt="Prehistoric Earth Atlas Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h2 className="font-serif text-xl font-bold text-[#F2E7D5]">
                Prehistoric Earth Atlas
              </h2>
              <p className="text-[10px] text-[#C5A059] tracking-widest uppercase font-bold">
                The Prehistoric Wonders of the World
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-[#1E1E24] text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4 text-xs sm:text-sm text-[#A19B8F] leading-relaxed">
          <h3 className="font-serif text-base font-bold text-[#F2E7D5]">
            Institutional Mission
          </h3>
          <p>
            The Prehistoric Earth Atlas: The Prehistoric Wonders of the World is an educational natural-history initiative created to present deep geological time and the Mesozoic Era through peer-reviewed paleontology, specimen-level holotype archives, chronostratigraphic precision, and interactive digital cartography.
          </p>

          <h3 className="font-serif text-base font-bold text-[#F2E7D5] pt-2">
            Scientific Rigor & The SVP Standard
          </h3>
          <p>
            In accordance with guidelines from the <em>Society of Vertebrate Paleontology (SVP)</em> and the <em>International Commission on Zoological Nomenclature (ICZN)</em>, every species profile strictly separates verified physical evidence (fossil specimens, bone histology, dental microwear, synchrotron scanning) from biomechanical estimates and open hypotheses.
          </p>

          <div className="p-4 rounded-xl bg-[#1E1E24] border border-[#2A2A2E] space-y-2 text-xs">
            <div className="font-serif font-bold text-[#F2E7D5] flex items-center gap-2">
              <Award className="w-4 h-4 text-[#C5A059]" />
              <span>Partner Repositories & Reference Collections</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-[#A19B8F]">
              <li>American Museum of Natural History (AMNH), New York</li>
              <li>Royal Tyrrell Museum of Palaeontology, Drumheller, Alberta</li>
              <li>Natural History Museum (NHMUK), London</li>
              <li>Field Museum of Natural History (FMNH), Chicago</li>
              <li>Museum für Naturkunde (MB), Berlin</li>
              <li>Institute of Vertebrate Paleontology and Paleoanthropology (IVPP), Beijing</li>
              <li>Museo Paleontológico Egidio Feruglio (MEF), Trelew, Argentina</li>
            </ul>
          </div>

          <h3 className="font-serif text-base font-bold text-[#F2E7D5] pt-2">
            Legal & Educational Notice
          </h3>
          <p className="text-xs text-[#A19B8F]/80">
            Educational project. Scientific interpretations may change as new evidence emerges. All holotype accession designations remain property of their curatorial institutions.
          </p>
        </div>

        <div className="pt-4 border-t border-[#2A2A2E] flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-lg bg-[#C5A059] hover:bg-[#DFBE7B] text-[#0A0A0B] font-bold text-xs uppercase tracking-widest cursor-pointer transition-colors shadow-sm"
          >
            Close Dossier
          </button>
        </div>
      </div>
    </div>
  );
};
