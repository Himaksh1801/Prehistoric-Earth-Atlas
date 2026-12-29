import React from 'react';
import { NavTab } from './Navbar';
import { BookOpen, Landmark, ExternalLink, ShieldAlert, Award } from 'lucide-react';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenAboutModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab, onOpenAboutModal }) => {
  return (
    <footer id="main-footer" className="bg-[#0A0A0B] border-t border-[#2A2A2E] text-[#A19B8F] pt-16 pb-12 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2A2A2E]">
          {/* Col 1 & 2: Branding & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-20 rounded-lg overflow-hidden border border-[#C5A059]/60 flex items-center justify-center bg-[#070b14] p-0.5 shadow-inner flex-shrink-0">
                <img
                  src="/assets/atlas-emblem.jpg"
                  alt="Prehistoric Earth Atlas Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#F2E7D5] tracking-widest">
                  PREHISTORIC EARTH ATLAS
                </h3>
                <p className="text-[10px] text-[#C5A059] tracking-widest uppercase font-bold">
                  The Prehistoric Wonders of the World
                </p>
              </div>
            </div>
            <p className="font-serif italic text-base leading-relaxed text-[#DFBE7B] max-w-md">
              “The Prehistoric Wonders of the World — exploring deep geological time through fossils, paleomaps, and scientific reconstructions.”
            </p>
            <p className="text-xs text-[#A19B8F] leading-relaxed max-w-md">
              A comprehensive digital natural history museum dedicated to the empirical documentation of Mesozoic paleobiology, chronostratigraphy, osteology, and fossil archives.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#C5A059] pt-1 font-medium">
              <Award className="w-4 h-4 text-[#C5A059]" />
              <span>Conforms to Society of Vertebrate Paleontology (SVP) academic guidelines</span>
            </div>
          </div>

          {/* Col 3: Encyclopedia Modules */}
          <div>
            <h4 className="font-sans text-xs text-[#F2E7D5] tracking-widest uppercase mb-4 font-bold border-b border-[#2A2A2E] pb-2">
              EXHIBITIONS
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onSelectTab('dinosaurs')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Dinosaur Directory
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('atlas')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left flex items-center gap-1.5"
                >
                  <span className="text-[#F59E0B]">✦</span>
                  <span>Dinosaur Atlas · 3D Globe</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('quiz')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left flex items-center gap-1.5 text-[#F2E7D5]"
                >
                  <span className="text-emerald-400">⚡</span>
                  <span>Paleontology Quiz (15 Qs)</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('timeline')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Geological Deep Time
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('fossils')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Fossil Specimen Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('compare')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Comparative Biometrics
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('settings')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Atlas Settings &amp; Units
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Scientific Resources */}
          <div>
            <h4 className="font-sans text-xs text-[#F2E7D5] tracking-widest uppercase mb-4 font-bold border-b border-[#2A2A2E] pb-2">
              RESEARCH & EVIDENCE
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={() => onSelectTab('how-we-know')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  “How We Know” Methods
                </button>
              </li>
              <li>
                <button
                  onClick={() => onSelectTab('discoveries')}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Historic Discovery Stories
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Partner Museums & Archives
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Peer-Reviewed Citations (DOIs)
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Taxonomic Methodology
                </button>
              </li>
            </ul>
          </div>

          {/* Col 5: Institutional Info */}
          <div>
            <h4 className="font-sans text-xs text-[#F2E7D5] tracking-widest uppercase mb-4 font-bold border-b border-[#2A2A2E] pb-2">
              ABOUT & CONTACT
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  About This Museum
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Curatorial Standards
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Contact Paleontology Team
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Privacy & Data Rights
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenAboutModal}
                  className="hover:text-[#C5A059] transition-colors cursor-pointer text-left"
                >
                  Terms of Educational Use
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Educational Disclaimer Notice */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#CBD5E1]">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#C5A059] flex-shrink-0" />
            <p className="leading-normal">
              Educational project. Scientific interpretations may change as new evidence emerges.
            </p>
          </div>
          <div className="text-right">
            <p>© 2026 Prehistoric Earth Atlas. All taxonomic rights referenced to original museum holotypes.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
