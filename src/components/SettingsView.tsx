import React, { useState } from 'react';
import {
  useSettings,
  MotionMode,
  InfoPanelStyle,
  UnitSystem,
} from '../context/SettingsContext';
import { useTheme, ThemeMode } from '../context/ThemeContext';
import { formatLength, formatMass, formatCoordinates } from '../utils/unitFormatters';
import {
  SlidersHorizontal,
  Eye,
  Gauge,
  Layout,
  Ruler,
  RotateCcw,
  Check,
  PanelRight,
  Layers,
  FileText,
  Sun,
  Moon,
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const { settings, updateSetting, resetSettings } = useSettings();
  const { theme, setTheme } = useTheme();
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const handleUpdateSetting = <K extends keyof typeof settings>(
    key: K,
    value: (typeof settings)[K]
  ) => {
    updateSetting(key, value);
  };

  const handleSetTheme = (nextTheme: ThemeMode) => {
    setTheme(nextTheme);
  };

  const handleReset = () => {
    resetSettings();
    setTheme('light');
    setResetConfirmed(true);
    setTimeout(() => setResetConfirmed(false), 2000);
  };

  return (
    <section
      id="settings-view-page"
      className="py-12 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10"
    >
      {/* Page Header */}
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#2A2A2E] pb-6">
        <div>
          <div className="flex items-center gap-2 text-[10px] font-sans tracking-[0.2em] text-[#F59E0B] uppercase font-bold mb-2">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>PREFERENCES & ACCESSIBILITY</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#F2E7D5]">
            Atlas Settings
          </h1>
          <p className="text-sm text-[#A19B8F] mt-2 max-w-2xl">
            Customize visual legibility, globe camera motion, encyclopedia display behavior, and measurement units. All preferences save automatically to this device.
          </p>
        </div>

        <button
          id="settings-reset-btn"
          onClick={handleReset}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1A1D20] hover:bg-[#F59E0B] hover:text-zinc-950 border border-[#3F3F46] hover:border-[#FBBF24] text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer self-start sm:self-auto ${
            theme === 'light' ? 'text-slate-900' : 'text-slate-200'
          }`}
        >
          {resetConfirmed ? (
            <>
              <Check className="w-3.5 h-3.5" />
              <span>Restored Defaults</span>
            </>
          ) : (
            <>
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </>
          )}
        </button>
      </header>

      {/* Section 1: Visuals, Contrasts and Motions */}
      <div className="space-y-6">
        <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
          Visuals, Contrasts and Motions
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Display Theme (Dark / Light Mode) Card */}
          <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F59E0B] flex-shrink-0">
                {theme === 'light' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#F2E7D5]">
                  Appearance Mode
                </h2>
                <p className="text-xs text-[#A19B8F] mt-1 leading-relaxed">
                  Switch the museum interface between dark obsidian and crisp daylight archival parchment.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-2">
              {(
                [
                  {
                    id: 'dark',
                    label: 'Dark Mode',
                    desc: 'Obsidian archive',
                    icon: <Moon className="w-4 h-4" />,
                  },
                  {
                    id: 'light',
                    label: 'Light Mode',
                    desc: 'Daylight gallery',
                    icon: <Sun className="w-4 h-4" />,
                  },
                ] as { id: ThemeMode; label: string; desc: string; icon: React.ReactNode }[]
              ).map((opt) => {
                const active = theme === opt.id;
                return (
                  <button
                    key={opt.id}
                    id={`settings-theme-${opt.id}`}
                    type="button"
                    onClick={() => handleSetTheme(opt.id)}
                    className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F59E0B] text-zinc-950 border-[#FBBF24]'
                        : 'bg-[#1A1D20] text-[#E2E8F0] border-[#2A2A2E] hover:border-[#F59E0B]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold leading-tight">
                      <span className={active ? 'text-zinc-950' : 'text-[#F59E0B]'}>{opt.icon}</span>
                      <span>{opt.label}</span>
                    </div>
                    <div
                      className={`text-[10px] mt-1 leading-tight ${
                        active ? 'text-zinc-900 font-medium' : 'text-[#A19B8F]'
                      }`}
                    >
                      {opt.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          {/* High-Contrast Mode Card */}
          <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F59E0B] flex-shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#F2E7D5]">
                    High-Contrast Mode
                  </h2>
                  <p className="text-xs text-[#A19B8F] mt-1 leading-relaxed">
                    Boosts text crispness, divider visibility, card outlines, and globe tooltip borders so labels remain sharp over dark imagery and maps.
                  </p>
                </div>
              </div>

              <button
                id="settings-high-contrast-toggle"
                type="button"
                role="switch"
                aria-checked={settings.highContrast}
                aria-label="Toggle High-Contrast Mode"
                onClick={() => handleUpdateSetting('highContrast', !settings.highContrast)}
                className={`relative inline-flex h-7 w-12 flex-shrink-0 items-center rounded-full border transition-colors cursor-pointer ${
                  settings.highContrast
                    ? 'bg-[#F59E0B] border-[#FBBF24]'
                    : 'bg-[#27272A] border-[#3F3F46]'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                    settings.highContrast ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="pt-4 border-t border-[#2A2A2E] flex items-center justify-between text-xs">
              <span className="text-[#A19B8F]">Active Level</span>
              <span className="font-mono font-bold text-[#F59E0B]">
                {settings.highContrast ? 'Boosted Contrast Enabled' : 'Standard Museum Contrast'}
              </span>
            </div>
          </div>

          {/* Animation Speed / Reduced Motion Card */}
          <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F59E0B] flex-shrink-0">
                <Gauge className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#F2E7D5]">
                  Animation Speed & Reduced Motion
                </h2>
                <p className="text-xs text-[#A19B8F] mt-1 leading-relaxed">
                  Adjusts 3D globe camera fly-to speed and interface transitions for motion comfort or faster navigation.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2">
              {(
                [
                  { id: 'standard', label: 'Standard', desc: '1× fly-to speed' },
                  { id: 'smooth', label: 'Gentle', desc: '0.5× slow glide' },
                  { id: 'reduced', label: 'Reduced', desc: 'Instant jump' },
                ] as { id: MotionMode; label: string; desc: string }[]
              ).map((option) => {
                const active = settings.motionMode === option.id;
                return (
                  <button
                    key={option.id}
                    id={`settings-motion-${option.id}`}
                    type="button"
                    onClick={() => handleUpdateSetting('motionMode', option.id)}
                    className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F59E0B] text-zinc-950 border-[#FBBF24]'
                        : 'bg-[#1A1D20] text-[#E2E8F0] border-[#2A2A2E] hover:border-[#F59E0B]'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight">{option.label}</div>
                    <div
                      className={`text-[10px] mt-1 leading-tight ${
                        active ? 'text-zinc-900 font-medium' : 'text-[#A19B8F]'
                      }`}
                    >
                      {option.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Encyclopedia & Display Preferences */}
      <div className="space-y-6">
        <div className="text-xs font-bold uppercase tracking-widest text-[#F59E0B]">
          Encyclopedia & Display Preferences
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Default Info Panel Style */}
          <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F59E0B] flex-shrink-0">
                <Layout className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#F2E7D5]">
                  Default Info Panel Style
                </h2>
                <p className="text-xs text-[#A19B8F] mt-1 leading-relaxed">
                  Choose how selected dinosaurs open across the 3D Dinosaur Atlas globe and Encyclopedia.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              {(
                [
                  {
                    id: 'side-panel',
                    label: 'Docked Side Panel',
                    desc: 'Full searchable species index and dossier pinned beside the globe',
                    icon: <PanelRight className="w-4 h-4" />,
                  },
                  {
                    id: 'floating-card',
                    label: 'Compact Floating Card',
                    desc: 'Minimal corner species card keeping the 3D globe unobstructed',
                    icon: <Layers className="w-4 h-4" />,
                  },
                  {
                    id: 'separate-page',
                    label: 'Dedicated Separate Page',
                    desc: 'Opens the full scientific monograph view immediately on selection',
                    icon: <FileText className="w-4 h-4" />,
                  },
                ] as {
                  id: InfoPanelStyle;
                  label: string;
                  desc: string;
                  icon: React.ReactNode;
                }[]
              ).map((opt) => {
                const active = settings.infoPanelStyle === opt.id;
                return (
                  <button
                    key={opt.id}
                    id={`settings-panel-${opt.id}`}
                    type="button"
                    onClick={() => handleUpdateSetting('infoPanelStyle', opt.id)}
                    className={`w-full p-3.5 rounded-xl border text-left transition-colors flex items-start gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#F59E0B] text-zinc-950 border-[#FBBF24]'
                        : 'bg-[#1A1D20] text-[#E2E8F0] border-[#2A2A2E] hover:border-[#F59E0B]'
                    }`}
                  >
                    <span className={`mt-0.5 ${active ? 'text-zinc-950' : 'text-[#F59E0B]'}`}>
                      {opt.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold leading-tight">{opt.label}</div>
                      <div
                        className={`text-[11px] mt-0.5 leading-snug ${
                          active ? 'text-zinc-900' : 'text-[#A19B8F]'
                        }`}
                      >
                        {opt.desc}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Measurement Units Card */}
          <div className="bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 flex flex-col justify-between gap-5">
            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 border border-amber-500/40 flex items-center justify-center text-[#F59E0B] flex-shrink-0">
                  <Ruler className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-serif text-lg font-bold text-[#F2E7D5]">
                    Measurement Units
                  </h2>
                  <p className="text-xs text-[#A19B8F] mt-1 leading-relaxed">
                    Switch skeletal lengths, body mass estimates, and excavation coordinates across cards, comparisons, and the 3D globe.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    {
                      id: 'metric',
                      label: 'Metric (SI)',
                      desc: 'Meters, kg / tonnes & Decimal°',
                    },
                    {
                      id: 'imperial',
                      label: 'Imperial / US',
                      desc: 'Feet, lbs / short tons & DMS',
                    },
                  ] as { id: UnitSystem; label: string; desc: string }[]
                ).map((opt) => {
                  const active = settings.unitSystem === opt.id;
                  return (
                    <button
                      key={opt.id}
                      id={`settings-units-${opt.id}`}
                      type="button"
                      onClick={() => handleUpdateSetting('unitSystem', opt.id)}
                      className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F59E0B] text-zinc-950 border-[#FBBF24]'
                          : 'bg-[#1A1D20] text-[#E2E8F0] border-[#2A2A2E] hover:border-[#F59E0B]'
                      }`}
                    >
                      <div className="text-xs font-bold leading-tight">{opt.label}</div>
                      <div
                        className={`text-[11px] mt-1 leading-snug ${
                          active ? 'text-zinc-900 font-medium' : 'text-[#A19B8F]'
                        }`}
                      >
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Unit Preview Specimen Readout */}
            <div className="p-4 rounded-xl bg-[#1A1D20] border border-[#2A2A2E] space-y-2">
              <div className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B]">
                Live Format Preview · Tyrannosaurus rex
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs pt-1">
                <div>
                  <div className="text-[10px] text-[#A19B8F] uppercase">Length</div>
                  <div className="font-mono font-bold text-[#F2E7D5] mt-0.5 tabular-nums">
                    {formatLength(12.3, settings.unitSystem, 'long')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#A19B8F] uppercase">Mass</div>
                  <div className="font-mono font-bold text-[#F2E7D5] mt-0.5 tabular-nums">
                    {formatMass(8400, settings.unitSystem, 'long')}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] text-[#A19B8F] uppercase">Dig Site</div>
                  <div className="font-mono font-bold text-[#F2E7D5] mt-0.5 tabular-nums">
                    {formatCoordinates(47.2, -106.6, settings.unitSystem)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
