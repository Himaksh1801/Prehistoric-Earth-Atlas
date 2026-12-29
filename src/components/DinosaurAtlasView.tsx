import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as d3 from 'd3';
import { WORLD_CONTINENTS_GEOJSON, PALEO_GEOLOGICAL_LINES } from '../data/geoWorld';
import { DINOSAURS_50_DATA, Dinosaur50Entry } from '../data/dinosaurs50';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { PORTRAIT_MAP } from '../data/all50Dinosaurs';
import { Dinosaur } from '../types';
import { useSettings } from '../context/SettingsContext';
import { useNotebook } from '../context/NotebookContext';
import { formatLength, formatMass, formatCoordinates } from '../utils/unitFormatters';
import {
  ArrowLeft,
  Compass,
  MapPin,
  Search,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Bookmark,
  ExternalLink,
  SlidersHorizontal,
  Layers,
  X,
} from 'lucide-react';

export type AtlasEraFilter = 'Triassic' | 'Jurassic' | 'Cretaceous' | 'Modern';

interface DinosaurAtlasViewProps {
  onExit: () => void;
  onSelectDinosaur: (dino: Dinosaur) => void;
  onOpenSettings?: () => void;
  initialEra?: AtlasEraFilter;
}

const PERIOD_COLORS: Record<Dinosaur50Entry['period'], string> = {
  Triassic: '#FB7185',
  Jurassic: '#38BDF8',
  Cretaceous: '#34D399',
};

const ERA_META: Record<
  AtlasEraFilter,
  { label: string; span: string; oceanTop: string; oceanBottom: string; rim: string; accent: string }
> = {
  Modern: {
    label: 'All 50 Sites',
    span: '252–66 MYA',
    oceanTop: '#16253A',
    oceanBottom: '#080E18',
    rim: 'rgba(245, 158, 11, 0.42)',
    accent: '#F59E0B',
  },
  Triassic: {
    label: 'Triassic',
    span: '252–201 MA',
    oceanTop: '#2D1B22',
    oceanBottom: '#0F0A0E',
    rim: 'rgba(251, 113, 133, 0.45)',
    accent: '#FB7185',
  },
  Jurassic: {
    label: 'Jurassic',
    span: '201–145 MA',
    oceanTop: '#11293D',
    oceanBottom: '#07111A',
    rim: 'rgba(56, 189, 248, 0.45)',
    accent: '#38BDF8',
  },
  Cretaceous: {
    label: 'Cretaceous',
    span: '145–66 MA',
    oceanTop: '#102B24',
    oceanBottom: '#06120F',
    rim: 'rgba(52, 211, 153, 0.45)',
    accent: '#34D399',
  },
};

export const DinosaurAtlasView: React.FC<DinosaurAtlasViewProps> = ({
  onExit,
  onSelectDinosaur,
  onOpenSettings,
  initialEra = 'Modern',
}) => {
  const { settings } = useSettings();
  const { isBookmarked, saveBookmark, removeBookmark } = useNotebook();

  const stageRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  const [activeEra, setActiveEra] = useState<AtlasEraFilter>(initialEra);
  const [dietFilter, setDietFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showGraticules, setShowGraticules] = useState(true);
  const [showPaleoLines, setShowPaleoLines] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [showIndexDrawer, setShowIndexDrawer] = useState(false);

  // Globe viewport state
  const [dimensions, setDimensions] = useState({ width: 920, height: 680 });
  const [rotation, setRotation] = useState<[number, number]>([18, -18]);
  const [zoomScale, setZoomScale] = useState<number>(1.0);

  const [selectedDino, setSelectedDino] = useState<Dinosaur50Entry>(
    DINOSAURS_50_DATA.find((d) => d.id === 'tyrannosaurus-rex') || DINOSAURS_50_DATA[0]
  );
  const [hoveredDino, setHoveredDino] = useState<{
    entry: Dinosaur50Entry;
    x: number;
    y: number;
  } | null>(null);

  const rotationRef = useRef(rotation);
  rotationRef.current = rotation;

  useEffect(() => {
    setActiveEra(initialEra);
  }, [initialEra]);

  // Responsive stage resize observer
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setDimensions({ width: Math.round(rect.width), height: Math.round(rect.height) });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Gentle auto-rotation when idle (respects reduced motion)
  useEffect(() => {
    if (!autoRotate || settings.motionMode === 'reduced') return;
    const id = window.setInterval(() => {
      setRotation(([lon, lat]) => [lon - 0.18, lat]);
    }, 40);
    return () => window.clearInterval(id);
  }, [autoRotate, settings.motionMode]);

  // D3 orthographic projection
  const radius = Math.max(120, Math.min(dimensions.width, dimensions.height) * 0.43 * zoomScale);
  const cx = dimensions.width / 2;
  const cy = dimensions.height / 2;

  const projection = useMemo(() => {
    return d3
      .geoOrthographic()
      .scale(radius)
      .translate([cx, cy])
      .clipAngle(90)
      .rotate([rotation[0], rotation[1], 0]);
  }, [radius, cx, cy, rotation]);

  const pathGenerator = useMemo(() => d3.geoPath(projection), [projection]);
  const graticulePath = useMemo(
    () => (showGraticules ? pathGenerator(d3.geoGraticule10()) || '' : ''),
    [pathGenerator, showGraticules]
  );

  // Filtered excavation sites
  const visibleDinosaurs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return DINOSAURS_50_DATA.filter((d) => {
      if (activeEra !== 'Modern' && d.period !== activeEra) return false;
      if (dietFilter !== 'All') {
        if (dietFilter === 'Carnivore' && d.diet !== 'Carnivore' && d.diet !== 'Piscivore') {
          return false;
        }
        if (dietFilter === 'Herbivore' && d.diet !== 'Herbivore') return false;
        if (dietFilter === 'Omnivore' && d.diet !== 'Omnivore') return false;
      }
      if (q) {
        return (
          d.name.toLowerCase().includes(q) ||
          d.commonName.toLowerCase().includes(q) ||
          d.fossilLocation.placeName.toLowerCase().includes(q) ||
          d.fossilLocation.country.toLowerCase().includes(q) ||
          d.fossilLocation.formation.toLowerCase().includes(q) ||
          d.paleoContinent.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [activeEra, dietFilter, searchQuery]);

  // Drag rotation with D3 drag behavior
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const selection = d3.select(svg);

    const drag = d3
      .drag<SVGSVGElement, unknown>()
      .on('start', () => {
        setAutoRotate(false);
      })
      .on('drag', (event) => {
        const sensitivity = 0.28 / Math.max(0.6, zoomScale);
        setRotation(([lon, lat]) => [
          lon + event.dx * sensitivity,
          Math.max(-80, Math.min(80, lat - event.dy * sensitivity)),
        ]);
      });

    selection.call(drag);
    return () => {
      selection.on('.drag', null);
    };
  }, [zoomScale]);

  // Smoothly focus globe on a selected dinosaur excavation site
  const focusDinosaur = useCallback((entry: Dinosaur50Entry) => {
    setSelectedDino(entry);
    setAutoRotate(false);
    setActiveEra((prev) => (prev === 'Modern' || prev === entry.period ? prev : 'Modern'));
    const targetLon = -entry.fossilLocation.lng;
    const targetLat = -Math.max(-60, Math.min(60, entry.fossilLocation.lat));
    setRotation([targetLon, targetLat]);
  }, []);

  const handleOpenProfile = useCallback(
    (entry: Dinosaur50Entry) => {
      const fullDino = DINOSAURS_DATA.find(
        (d) =>
          d.id === entry.id ||
          d.name.toLowerCase() === entry.name.toLowerCase() ||
          d.commonName.toLowerCase() === entry.commonName.toLowerCase()
      );
      if (fullDino) onSelectDinosaur(fullDino);
    },
    [onSelectDinosaur]
  );

  const handleResetView = () => {
    setRotation([18, -18]);
    setZoomScale(1.0);
    setActiveEra('Modern');
    setDietFilter('All');
    setSearchQuery('');
  };

  // Precompute front-hemisphere visible pins
  const viewCenter: [number, number] = [-rotation[0], -rotation[1]];
  const projectedPins = useMemo(() => {
    return visibleDinosaurs
      .map((entry) => {
        const coords: [number, number] = [entry.fossilLocation.lng, entry.fossilLocation.lat];
        const angularDistance = d3.geoDistance(coords, viewCenter);
        if (angularDistance > Math.PI / 2 - 0.04) return null;
        const point = projection(coords);
        if (!point) return null;
        return {
          entry,
          x: point[0],
          y: point[1],
          color: PERIOD_COLORS[entry.period],
          isSelected: selectedDino.id === entry.id,
        };
      })
      .filter((p): p is NonNullable<typeof p> => p !== null);
  }, [visibleDinosaurs, projection, selectedDino.id, viewCenter[0], viewCenter[1]]);

  const eraStyle = ERA_META[activeEra];
  const selectedPortrait = PORTRAIT_MAP[selectedDino.id] || selectedDino.thumbnail;
  const saved = isBookmarked(selectedDino.id);

  return (
    <div
      id="dinosaur-atlas-globe-app"
      data-testid="d3-globe-atlas"
      data-visible-sites={visibleDinosaurs.length}
      className="min-h-screen w-full bg-[#090B0E] text-[#F2E7D5] flex flex-col overflow-x-clip"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-[#0C0F14]/95 backdrop-blur-md border-b border-[#2A2E37] px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <button
            id="atlas-back-home-btn"
            type="button"
            onClick={onExit}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161B22] hover:bg-[#F59E0B] text-[#E2E8F0] hover:text-[#0A0A0B] border border-[#2F3640] hover:border-[#F59E0B] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Museum Home</span>
          </button>
          <div className="min-w-0">
            <h1 className="font-display text-sm sm:text-base font-bold tracking-wider text-white truncate">
              Dinosaur Atlas · D3 3D Globe
            </h1>
            <p className="text-[11px] text-[#CBD5E1] hidden sm:block">
              Interactive orthographic globe plotting {visibleDinosaurs.length} of 50 fossil excavation sites
            </p>
          </div>
        </div>

        {/* Era Filter Tabs */}
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#141820] border border-[#2A2E37] overflow-x-auto max-w-full">
          {(['Modern', 'Triassic', 'Jurassic', 'Cretaceous'] as AtlasEraFilter[]).map((era) => {
            const active = activeEra === era;
            return (
              <button
                key={era}
                type="button"
                id={`atlas-era-${era.toLowerCase()}`}
                onClick={() => setActiveEra(era)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#F59E0B] text-[#0A0A0B] shadow-sm'
                    : 'text-[#CBD5E1] hover:text-white hover:bg-white/5'
                }`}
              >
                {ERA_META[era].label}
              </button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            id="atlas-toggle-index-btn"
            onClick={() => setShowIndexDrawer((prev) => !prev)}
            className="lg:hidden inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#161B22] border border-[#2F3640] text-xs font-semibold text-white cursor-pointer"
          >
            <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
            <span>Sites ({visibleDinosaurs.length})</span>
          </button>
          {onOpenSettings && (
            <button
              type="button"
              onClick={onOpenSettings}
              aria-label="Open Atlas settings"
              className="p-2 rounded-lg bg-[#161B22] hover:bg-[#222832] border border-[#2F3640] text-[#CBD5E1] hover:text-[#FBBF24] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      {/* Main Split Workspace: Interactive D3 Globe + Right Dossier & Index */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-64px)]">
        {/* Left/Center Globe Viewport */}
        <div className="lg:col-span-8 relative flex flex-col bg-[#080A0E] border-b lg:border-b-0 lg:border-r border-[#232830]">
          {/* Diet & Search Toolbar */}
          <div className="relative z-10 px-4 sm:px-6 pt-4 pb-2 flex flex-wrap items-center justify-between gap-2.5">
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#F59E0B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter species, country, formation..."
                aria-label="Filter fossil excavation sites"
                className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-[#141820] border border-[#2E3440] focus:border-[#F59E0B] text-xs text-white placeholder-[#94A3B8] outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'Carnivore', 'Herbivore', 'Omnivore'].map((diet) => (
                <button
                  key={diet}
                  type="button"
                  onClick={() => setDietFilter(diet)}
                  className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer border ${
                    dietFilter === diet
                      ? 'bg-[#F59E0B]/15 text-[#FDE68A] border-[#F59E0B]'
                      : 'bg-[#141820] text-[#CBD5E1] border-[#2A2E37] hover:text-white'
                  }`}
                >
                  {diet}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive D3 Orthographic 3D SVG Canvas */}
          <div
            ref={stageRef}
            className="relative flex-1 min-h-[420px] sm:min-h-[540px] w-full overflow-hidden select-none cursor-grab active:cursor-grabbing"
          >
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
              data-testid="d3-globe-svg"
              aria-label="Interactive D3 3D globe showing fossil excavation sites"
              className="block w-full h-full"
              onWheel={(e) => {
                e.preventDefault();
                setZoomScale((z) => Math.max(0.75, Math.min(2.6, Number((z - e.deltaY * 0.001).toFixed(2)))));
              }}
            >
              <defs>
                <radialGradient id="atlasOceanGrad" cx="38%" cy="32%" r="70%">
                  <stop offset="0%" stopColor={eraStyle.oceanTop} />
                  <stop offset="100%" stopColor={eraStyle.oceanBottom} />
                </radialGradient>
                <radialGradient id="atlasAtmoGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="82%" stopColor="rgba(245, 158, 11, 0)" />
                  <stop offset="100%" stopColor={eraStyle.rim} />
                </radialGradient>
              </defs>

              {/* Soft atmospheric rim */}
              <circle cx={cx} cy={cy} r={radius + 14} fill="url(#atlasAtmoGlow)" />

              {/* Globe ocean sphere */}
              <circle
                cx={cx}
                cy={cy}
                r={radius}
                fill="url(#atlasOceanGrad)"
                stroke={eraStyle.accent}
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />

              {/* Latitude / Longitude Graticules */}
              {graticulePath && (
                <path
                  d={graticulePath}
                  fill="none"
                  stroke="#94A3B8"
                  strokeOpacity="0.14"
                  strokeWidth="0.6"
                />
              )}

              {/* Continents from self-contained GeoJSON */}
              <g>
                {WORLD_CONTINENTS_GEOJSON.features.map((feat, idx) => {
                  const dStr = pathGenerator(feat as unknown as d3.GeoPermissibleObjects);
                  if (!dStr) return null;
                  return (
                    <path
                      key={`${feat.properties.name}-${idx}`}
                      d={dStr}
                      fill="#1F2937"
                      stroke="#475569"
                      strokeWidth="0.8"
                    />
                  );
                })}
              </g>

              {/* Paleogeographic continental lines */}
              {showPaleoLines &&
                PALEO_GEOLOGICAL_LINES.map((line) => {
                  const geoLine = {
                    type: 'LineString' as const,
                    coordinates: line.coordinates,
                  };
                  const dStr = pathGenerator(geoLine);
                  if (!dStr) return null;
                  const lineStroke =
                    line.period === 'Triassic'
                      ? '#F59E0B'
                      : line.period === 'Jurassic'
                        ? '#38BDF8'
                        : line.period === 'Cretaceous'
                          ? '#10B981'
                          : '#C5A059';
                  return (
                    <path
                      key={line.id}
                      d={dStr}
                      fill="none"
                      stroke={lineStroke}
                      strokeOpacity="0.45"
                      strokeWidth="1.2"
                      strokeDasharray="4 4"
                    />
                  );
                })}

              {/* Interactive Excavation Site Pins */}
              <g>
                {projectedPins.map(({ entry, x, y, color, isSelected }) => (
                  <g
                    key={entry.id}
                    transform={`translate(${x}, ${y})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`${entry.commonName} excavation site in ${entry.fossilLocation.country}`}
                    className="cursor-pointer focus:outline-none"
                    onClick={() => focusDinosaur(entry)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        focusDinosaur(entry);
                      }
                    }}
                    onMouseEnter={() => setHoveredDino({ entry, x, y })}
                    onMouseLeave={() => setHoveredDino(null)}
                  >
                    {isSelected && (
                      <circle
                        r={12}
                        fill="rgba(245, 158, 11, 0.22)"
                        stroke="#FBBF24"
                        strokeWidth={1.8}
                      />
                    )}
                    <circle
                      r={isSelected ? 6 : 4.5}
                      fill={isSelected ? '#FBBF24' : color}
                      stroke="#0A0A0B"
                      strokeWidth={1.5}
                    />
                  </g>
                ))}
              </g>
            </svg>

            {/* Hover Tooltip */}
            {hoveredDino && (
              <div
                className="pointer-events-none absolute z-20 px-3 py-2 rounded-lg bg-[#0F131A]/95 border border-[#F59E0B]/60 shadow-2xl text-xs max-w-[230px]"
                style={{
                  left: Math.min(dimensions.width - 240, Math.max(12, hoveredDino.x + 14)),
                  top: Math.max(12, hoveredDino.y - 54),
                }}
              >
                <div className="font-bold text-white leading-tight">
                  {hoveredDino.entry.commonName}
                </div>
                <div className="italic text-[11px] text-[#FDE68A]">
                  {hoveredDino.entry.name}
                </div>
                <div className="text-[10px] text-[#CBD5E1] mt-1 font-mono">
                  {hoveredDino.entry.period} · {hoveredDino.entry.fossilLocation.country}
                </div>
              </div>
            )}

            {/* Bottom Controls Overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-3 pointer-events-none">
              <div className="pointer-events-auto flex items-center gap-1.5 bg-[#0F131A]/92 border border-[#2A2E37] rounded-lg p-1.5 shadow-xl">
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.min(2.6, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in globe"
                  className="p-1.5 rounded hover:bg-white/10 text-[#E2E8F0] cursor-pointer"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setZoomScale((z) => Math.max(0.75, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out globe"
                  className="p-1.5 rounded hover:bg-white/10 text-[#E2E8F0] cursor-pointer"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setAutoRotate((r) => !r)}
                  aria-label={autoRotate ? 'Pause globe rotation' : 'Auto-rotate globe'}
                  className="p-1.5 rounded hover:bg-white/10 text-[#FBBF24] cursor-pointer"
                >
                  {autoRotate ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  type="button"
                  onClick={handleResetView}
                  aria-label="Reset globe view"
                  className="p-1.5 rounded hover:bg-white/10 text-[#E2E8F0] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Clean Period Legend */}
              <div className="pointer-events-auto flex flex-wrap items-center gap-3 px-3 py-1.5 rounded-lg bg-[#0F131A]/92 border border-[#2A2E37] text-[11px] text-[#CBD5E1]">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showGraticules}
                    onChange={(e) => setShowGraticules(e.target.checked)}
                    className="accent-[#F59E0B]"
                  />
                  <span>Grid</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showPaleoLines}
                    onChange={(e) => setShowPaleoLines(e.target.checked)}
                    className="accent-[#F59E0B]"
                  />
                  <span>Paleo-Lines</span>
                </label>
                <span aria-hidden="true" className="text-[#475569]">|</span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#FB7185]" /> Triassic
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#38BDF8]" /> Jurassic
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#34D399]" /> Cretaceous
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Selected Specimen Dossier + Scrollable 50-Site Index */}
        <aside className="lg:col-span-4 bg-[#0E1117] flex flex-col max-h-[calc(100vh-64px)] overflow-y-auto">
          {/* Selected Site Dossier */}
          <div className="p-5 border-b border-[#232830] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div
                  className="text-[11px] uppercase tracking-widest font-semibold"
                  style={{ color: PERIOD_COLORS[selectedDino.period] }}
                >
                  {selectedDino.period} · {selectedDino.peakAgeMa} MYA
                </div>
                <h2 className="font-serif text-2xl font-bold text-white leading-tight mt-0.5">
                  {selectedDino.commonName}
                </h2>
                <p className="text-xs italic text-[#FDE68A]">{selectedDino.name}</p>
              </div>
              <button
                type="button"
                onClick={() =>
                  saved ? removeBookmark(selectedDino.id) : saveBookmark(selectedDino.id)
                }
                aria-label={saved ? 'Remove specimen bookmark' : 'Bookmark specimen'}
                className={`p-2 rounded-lg border transition-colors cursor-pointer ${
                  saved
                    ? 'bg-[#F59E0B] text-[#0A0A0B] border-[#FBBF24]'
                    : 'bg-[#161B22] text-[#CBD5E1] border-[#2F3640] hover:border-[#F59E0B]'
                }`}
              >
                <Bookmark className="w-4 h-4" />
              </button>
            </div>

            {selectedPortrait && (
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-[#2A2E37] bg-[#0A0A0B]">
                <img
                  src={selectedPortrait}
                  alt={`Life reconstruction of ${selectedDino.name}`}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <dl className="grid grid-cols-2 gap-3 text-xs border-y border-[#232830] py-3">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Length</dt>
                <dd className="font-mono font-semibold text-white tabular-nums mt-0.5">
                  {formatLength(selectedDino.lengthM, settings.unitSystem, 'long')}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">Body Mass</dt>
                <dd className="font-mono font-semibold text-white tabular-nums mt-0.5">
                  {formatMass(selectedDino.massKg, settings.unitSystem, 'long')}
                </dd>
              </div>
              <div className="col-span-2">
                <dt className="text-[10px] uppercase tracking-wider text-[#94A3B8]">
                  Excavation Site & Formation
                </dt>
                <dd className="text-[#E2E8F0] mt-0.5 flex items-start gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#F59E0B] flex-shrink-0 mt-0.5" />
                  <span>
                    {selectedDino.fossilLocation.placeName}, {selectedDino.fossilLocation.country} —{' '}
                    {selectedDino.fossilLocation.formation}
                  </span>
                </dd>
                <dd className="font-mono text-[11px] text-[#94A3B8] mt-1 tabular-nums pl-5">
                  {formatCoordinates(
                    selectedDino.fossilLocation.lat,
                    selectedDino.fossilLocation.lng,
                    settings.unitSystem
                  )}{' '}
                  · {selectedDino.paleoContinent}
                </dd>
              </div>
            </dl>

            <p className="text-xs text-[#CBD5E1] leading-relaxed">
              {selectedDino.briefExplanation}
            </p>

            <button
              type="button"
              id="atlas-open-profile-btn"
              onClick={() => handleOpenProfile(selectedDino)}
              className="w-full py-2.5 px-4 rounded-lg bg-[#F59E0B] hover:bg-[#FBBF24] text-[#0A0A0B] font-bold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <span>Open Full Monograph</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Interactive Excavation Index (desktop always shown; mobile drawer toggleable) */}
          <div className={`${showIndexDrawer ? 'block' : 'hidden lg:block'} p-5 space-y-3`}>
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-widest text-[#FDE68A] flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-[#F59E0B]" />
                <span>Excavation Index ({visibleDinosaurs.length})</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowIndexDrawer(false)}
                className="lg:hidden p-1 text-[#94A3B8] hover:text-white cursor-pointer"
                aria-label="Close site index"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-1.5">
              {visibleDinosaurs.map((entry) => {
                const isActive = entry.id === selectedDino.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => focusDinosaur(entry)}
                    className={`w-full text-left px-3 py-2 rounded-lg border transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      isActive
                        ? 'bg-[#F59E0B]/15 border-[#F59E0B] text-white'
                        : 'bg-[#141820] border-[#232830] hover:border-[#475569] text-[#E2E8F0]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate">{entry.commonName}</div>
                      <div className="text-[10px] text-[#94A3B8] truncate">
                        {entry.fossilLocation.country} · {entry.fossilLocation.formation}
                      </div>
                    </div>
                    <span
                      className="text-[10px] font-mono font-semibold flex-shrink-0"
                      style={{ color: PERIOD_COLORS[entry.period] }}
                    >
                      {entry.period.slice(0, 4)}
                    </span>
                  </button>
                );
              })}
              {visibleDinosaurs.length === 0 && (
                <p className="text-xs text-[#94A3B8] py-6 text-center">
                  No fossil sites match your filters. Try resetting.
                </p>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
