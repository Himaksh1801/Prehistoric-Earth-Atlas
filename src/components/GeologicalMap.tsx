import React, { useEffect, useRef, useState, useMemo } from 'react';
import * as d3 from 'd3';
import { 
  WORLD_CONTINENTS_GEOJSON, 
  PALEO_GEOLOGICAL_LINES, 
  PaleoLineOverlay 
} from '../data/geoWorld';
import { 
  FOSSIL_DISCOVERIES, 
  FossilDiscoverySite 
} from '../data/fossilDiscoveries';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { Dinosaur, GeologicalPeriod, Continent } from '../types';
import { 
  Globe2, 
  Compass, 
  Play, 
  Pause, 
  RotateCcw, 
  ZoomIn, 
  ZoomOut, 
  Search, 
  Layers, 
  Calendar, 
  Sparkles, 
  Info, 
  MapPin, 
  ExternalLink, 
  ChevronRight, 
  Maximize2, 
  Activity, 
  Eye, 
  Clock, 
  Filter,
  Check,
  BookOpen
} from 'lucide-react';

interface GeologicalMapProps {
  onSelectDinosaur: (dino: Dinosaur) => void;
}

type ProjectionType = 'naturalEarth' | 'mercator' | 'orthographic';
type TimeScrubberMode = 'geological' | 'discovery';

export const GeologicalMap: React.FC<GeologicalMapProps> = ({
  onSelectDinosaur,
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Projection and Map Display States
  const [projectionType, setProjectionType] = useState<ProjectionType>('naturalEarth');
  const [showPaleoOverlays, setShowPaleoOverlays] = useState<boolean>(true);
  const [showGraticules, setShowGraticules] = useState<boolean>(true);
  const [orthoRotation, setOrthoRotation] = useState<[number, number]>([-10, -20]);

  // Filter States
  const [selectedPeriod, setSelectedPeriod] = useState<GeologicalPeriod | 'All'>('All');
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<string>('All');
  const [speciesSearchQuery, setSpeciesSearchQuery] = useState<string>('');
  const [selectedContinent, setSelectedContinent] = useState<Continent | 'All'>('All');
  const [onlyLagerstatten, setOnlyLagerstatten] = useState<boolean>(false);

  // Time Scrubber States
  const [timeMode, setTimeMode] = useState<TimeScrubberMode>('geological');
  // Geological: from 250 Ma (Triassic) to 66 Ma (K-Pg extinction)
  const [geoAgeFilterMa, setGeoAgeFilterMa] = useState<number>(66); // When 66, show up to 66 Ma (or window)
  const [geoAgeMinMa, setGeoAgeMinMa] = useState<number>(66);
  const [geoAgeMaxMa, setGeoAgeMaxMa] = useState<number>(252);
  // Discovery history: from 1820 to 2026
  const [discoveryYearMax, setDiscoveryYearMax] = useState<number>(2026);

  // Animation Playback States
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const animationTimerRef = useRef<number | null>(null);

  // Interactive Selection State
  const [selectedSite, setSelectedSite] = useState<FossilDiscoverySite | null>(FOSSIL_DISCOVERIES[0]);
  const [hoveredSite, setHoveredSite] = useState<FossilDiscoverySite | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  // D3 Zoom Transform Ref
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const gRef = useRef<d3.Selection<SVGGElement, unknown, null, undefined> | null>(null);

  // Build unique dinosaur species list for the species dropdown
  const dinosaurSpeciesOptions = useMemo(() => {
    const map = new Map<string, { id: string; name: string; count: number }>();
    
    // Add all encyclopedia dinosaurs
    DINOSAURS_DATA.forEach((dino) => {
      map.set(dino.id, { id: dino.id, name: dino.name, count: 0 });
    });

    // Count occurrences in fossil discoveries
    FOSSIL_DISCOVERIES.forEach((site) => {
      if (map.has(site.primaryDinosaurId)) {
        const item = map.get(site.primaryDinosaurId)!;
        item.count += 1;
      }
    });

    return Array.from(map.values()).sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  }, []);

  // Filtered Discoveries calculation
  const filteredSites = useMemo(() => {
    return FOSSIL_DISCOVERIES.filter((site) => {
      // Period filter
      if (selectedPeriod !== 'All' && site.geologicalPeriod !== selectedPeriod) {
        return false;
      }

      // Species filter
      if (selectedSpeciesId !== 'All') {
        const matchesPrimary = site.primaryDinosaurId === selectedSpeciesId;
        const matchesAssociated = site.associatedSpecies.some((s) => {
          const dino = DINOSAURS_DATA.find((d) => d.id === selectedSpeciesId);
          return dino && s.toLowerCase().includes(dino.name.toLowerCase());
        });
        if (!matchesPrimary && !matchesAssociated) return false;
      }

      // Continent filter
      if (selectedContinent !== 'All' && site.continent !== selectedContinent) {
        return false;
      }

      // Lagerstätte filter
      if (onlyLagerstatten && !site.isLagerstatte) {
        return false;
      }

      // Temporal Scrubber Filter
      if (timeMode === 'geological') {
        // Site must be within the active geological Ma window
        if (site.ageMa > geoAgeMaxMa || site.ageMa < geoAgeMinMa) {
          return false;
        }
      } else {
        // Discovery history mode: site must have been discovered on or before discoveryYearMax
        if (site.discoveryYear > discoveryYearMax) {
          return false;
        }
      }

      return true;
    });
  }, [
    selectedPeriod,
    selectedSpeciesId,
    selectedContinent,
    onlyLagerstatten,
    timeMode,
    geoAgeMinMa,
    geoAgeMaxMa,
    discoveryYearMax,
  ]);

  // Color helper for geological period
  const getPeriodColor = (period: GeologicalPeriod): string => {
    switch (period) {
      case 'Triassic':
        return '#10B981'; // Emerald
      case 'Jurassic':
        return '#06B6D4'; // Cyan
      case 'Cretaceous':
        return '#F59E0B'; // Amber
    }
  };

  // Dimensions of map container
  const [dimensions, setDimensions] = useState({ width: 960, height: 540 });

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { clientWidth } = containerRef.current;
        const width = Math.max(340, clientWidth);
        const height = Math.round(width * 0.54);
        setDimensions({ width, height: Math.max(380, Math.min(620, height)) });
      }
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Time scrubber animated playback
  useEffect(() => {
    if (!isPlaying) {
      if (animationTimerRef.current) clearInterval(animationTimerRef.current);
      return;
    }

    if (timeMode === 'geological') {
      // Step backwards in deep time (from 252 Ma towards 66 Ma)
      animationTimerRef.current = window.setInterval(() => {
        setGeoAgeMinMa((prevMin) => {
          // If we reach the end of Cretaceous (66 Ma), loop back
          if (prevMin <= 66) {
            return 245;
          }
          return Math.max(66, prevMin - 4);
        });
      }, 180);
    } else {
      // Step forwards in discovery year (1820 -> 2026)
      animationTimerRef.current = window.setInterval(() => {
        setDiscoveryYearMax((prevYear) => {
          if (prevYear >= 2026) {
            return 1820;
          }
          return Math.min(2026, prevYear + 4);
        });
      }, 150);
    }

    return () => {
      if (animationTimerRef.current) clearInterval(animationTimerRef.current);
    };
  }, [isPlaying, timeMode]);

  // D3 Map Rendering and Projection Logic
  useEffect(() => {
    if (!svgRef.current) return;

    const { width, height } = dimensions;
    const svg = d3.select(svgRef.current);

    // Setup projection
    let projection: d3.GeoProjection;
    if (projectionType === 'naturalEarth') {
      projection = d3.geoNaturalEarth1()
        .scale(width / 5.4)
        .translate([width / 2, height / 2]);
    } else if (projectionType === 'mercator') {
      projection = d3.geoMercator()
        .scale(width / 6.4)
        .translate([width / 2, height / 1.75]);
    } else {
      // Orthographic Globe
      projection = d3.geoOrthographic()
        .scale(height * 0.45)
        .translate([width / 2, height / 2])
        .rotate(orthoRotation)
        .clipAngle(90);
    }

    const pathGenerator = d3.geoPath().projection(projection);

    // Clear previous drawing
    svg.selectAll('*').remove();

    // Definitions (Gradients and Filters)
    const defs = svg.append('defs');

    // Ocean Gradient
    const oceanGradient = defs.append('radialGradient')
      .attr('id', 'ocean-gradient')
      .attr('cx', '50%')
      .attr('cy', '50%')
      .attr('r', '75%');
    oceanGradient.append('stop').attr('offset', '0%').attr('stop-color', '#0E131F');
    oceanGradient.append('stop').attr('offset', '100%').attr('stop-color', '#07090E');

    // Glow Filter for Discoveries
    const glowFilter = defs.append('filter')
      .attr('id', 'fossil-glow')
      .attr('x', '-50%')
      .attr('y', '-50%')
      .attr('width', '200%')
      .attr('height', '200%');
    glowFilter.append('feGaussianBlur').attr('stdDeviation', '4').attr('result', 'coloredBlur');
    const feMerge = glowFilter.append('feMerge');
    feMerge.append('feMergeNode').attr('in', 'coloredBlur');
    feMerge.append('feMergeNode').attr('in', 'SourceGraphic');

    // Main Zoomable Group Container
    const g = svg.append('g').attr('class', 'map-root-group');
    gRef.current = g;

    // Ocean Sphere Background
    if (projectionType === 'orthographic') {
      g.append('path')
        .datum({ type: 'Sphere' } as any)
        .attr('class', 'sphere-ocean')
        .attr('d', pathGenerator)
        .attr('fill', 'url(#ocean-gradient)')
        .attr('stroke', '#C5A059')
        .attr('stroke-width', 1.5)
        .attr('opacity', 0.95);
    } else {
      g.append('rect')
        .attr('width', width)
        .attr('height', height)
        .attr('fill', 'url(#ocean-gradient)');
    }

    // Graticules (Latitude / Longitude 30° grid)
    if (showGraticules) {
      const graticule = d3.geoGraticule().step([30, 30]);
      g.append('path')
        .datum(graticule)
        .attr('class', 'graticule')
        .attr('d', pathGenerator)
        .attr('fill', 'none')
        .attr('stroke', '#222634')
        .attr('stroke-width', 0.75)
        .attr('stroke-dasharray', '2,4')
        .attr('opacity', 0.6);

      // Equator highlight
      const equator = d3.geoGraticule().lines().filter(line => line.coordinates[0][1] === 0);
      g.append('path')
        .datum({ type: 'MultiLineString', coordinates: equator.map(e => e.coordinates) } as any)
        .attr('d', pathGenerator)
        .attr('fill', 'none')
        .attr('stroke', '#C5A059')
        .attr('stroke-width', 0.8)
        .attr('opacity', 0.35);
    }

    // Continents Landmass Layer
    const landGroup = g.append('g').attr('class', 'landmass-group');
    landGroup.selectAll('path.continent')
      .data(WORLD_CONTINENTS_GEOJSON.features)
      .enter()
      .append('path')
      .attr('class', 'continent')
      .attr('d', pathGenerator as any)
      .attr('fill', (d) => {
        // Slight tint based on Mesozoic realm
        if (d.properties.paleoContinent === 'Laurasia') return '#161822';
        if (d.properties.paleoContinent === 'Gondwana') return '#1A1820';
        return '#151720';
      })
      .attr('stroke', '#2F3244')
      .attr('stroke-width', 1)
      .attr('stroke-linejoin', 'round')
      .attr('opacity', 0.92);

    // Paleogeographic Seaway and Rift Overlays
    if (showPaleoOverlays) {
      const paleoGroup = g.append('g').attr('class', 'paleo-lines-group');
      
      PALEO_GEOLOGICAL_LINES.forEach((line) => {
        const geoLineData = {
          type: 'LineString',
          coordinates: line.coordinates
        };

        paleoGroup.append('path')
          .datum(geoLineData as any)
          .attr('d', pathGenerator as any)
          .attr('fill', 'none')
          .attr('stroke', '#C5A059')
          .attr('stroke-width', 2)
          .attr('stroke-dasharray', '4,4')
          .attr('stroke-linecap', 'round')
          .attr('opacity', 0.65);

        // Label on the center of the paleo-line
        const midIndex = Math.floor(line.coordinates.length / 2);
        const midPoint = projection(line.coordinates[midIndex]);
        if (midPoint && !isNaN(midPoint[0])) {
          paleoGroup.append('text')
            .attr('x', midPoint[0])
            .attr('y', midPoint[1] - 8)
            .attr('text-anchor', 'middle')
            .attr('fill', '#C5A059')
            .attr('font-size', '9px')
            .attr('font-family', 'var(--font-sans)')
            .attr('letter-spacing', '0.08em')
            .attr('opacity', 0.75)
            .text(line.name.toUpperCase());
        }
      });
    }

    // Fossil Discovery Pins / Nodes Group
    const sitesGroup = g.append('g').attr('class', 'fossil-sites-group');

    filteredSites.forEach((site) => {
      const [lat, lng] = site.coordinates;
      const coords = projection([lng, lat]);
      if (!coords || isNaN(coords[0]) || isNaN(coords[1])) return;

      const isSelected = selectedSite?.id === site.id;
      const periodColor = getPeriodColor(site.geologicalPeriod);

      const siteG = sitesGroup.append('g')
        .attr('class', `site-node site-${site.id}`)
        .attr('transform', `translate(${coords[0]}, ${coords[1]})`)
        .attr('cursor', 'pointer')
        .on('click', (event) => {
          event.stopPropagation();
          setSelectedSite(site);
          // Smoothly pan to this coordinate
          if (projectionType !== 'orthographic' && zoomBehaviorRef.current) {
            svg.transition().duration(600).call(
              zoomBehaviorRef.current.transform,
              d3.zoomIdentity.translate(width / 2 - coords[0] * 2, height / 2 - coords[1] * 2).scale(2)
            );
          }
        })
        .on('mouseenter', (event) => {
          setHoveredSite(site);
          const rect = containerRef.current?.getBoundingClientRect();
          if (rect) {
            setTooltipPos({
              x: event.clientX - rect.left,
              y: event.clientY - rect.top,
            });
          }
        })
        .on('mouseleave', () => {
          setHoveredSite(null);
          setTooltipPos(null);
        });

      // Animated Radar Ripple Circle (CSS keyframe styled)
      if (isSelected || site.isLagerstatte) {
        siteG.append('circle')
          .attr('r', 14)
          .attr('fill', 'none')
          .attr('stroke', periodColor)
          .attr('stroke-width', 1.5)
          .attr('class', 'animate-radar-pulse');
      }

      // Outer Selection Halo
      if (isSelected) {
        siteG.append('circle')
          .attr('r', 11)
          .attr('fill', 'none')
          .attr('stroke', '#C5A059')
          .attr('stroke-width', 2.5)
          .attr('filter', 'url(#fossil-glow)');
      }

      // Lagerstätte Special Ring
      if (site.isLagerstatte) {
        siteG.append('circle')
          .attr('r', 8)
          .attr('fill', 'none')
          .attr('stroke', '#E2D19E')
          .attr('stroke-dasharray', '2,2')
          .attr('stroke-width', 1.2);
      }

      // Core Marker Dot
      siteG.append('circle')
        .attr('r', isSelected ? 6.5 : 5)
        .attr('fill', periodColor)
        .attr('stroke', '#0A0A0B')
        .attr('stroke-width', 1.5)
        .attr('filter', isSelected ? 'url(#fossil-glow)' : null);

      // Label on selection
      if (isSelected) {
        siteG.append('text')
          .attr('x', 14)
          .attr('y', 4)
          .attr('fill', '#F2E7D5')
          .attr('font-size', '11px')
          .attr('font-weight', '700')
          .attr('font-family', 'var(--font-sans)')
          .text(site.siteName);
      }
    });

    // D3 Zoom & Drag Behavior
    if (projectionType !== 'orthographic') {
      const zoom = d3.zoom<SVGSVGElement, unknown>()
        .scaleExtent([1, 8])
        .translateExtent([[0, 0], [width, height]])
        .on('zoom', (event) => {
          g.attr('transform', event.transform);
        });

      svg.call(zoom);
      zoomBehaviorRef.current = zoom;
    } else {
      // Orthographic globe rotation dragging
      let lastX = 0;
      let lastY = 0;
      const drag = d3.drag<SVGSVGElement, unknown>()
        .on('start', (event) => {
          lastX = event.x;
          lastY = event.y;
        })
        .on('drag', (event) => {
          const dx = event.x - lastX;
          const dy = event.y - lastY;
          lastX = event.x;
          lastY = event.y;
          setOrthoRotation(([rotX, rotY]) => [
            rotX + dx * 0.4,
            Math.max(-80, Math.min(80, rotY - dy * 0.4))
          ]);
        });

      svg.call(drag);
    }

  }, [
    dimensions,
    projectionType,
    showPaleoOverlays,
    showGraticules,
    orthoRotation,
    filteredSites,
    selectedSite,
  ]);

  // Zoom control helpers
  const handleZoomIn = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 1.4);
  };

  const handleZoomOut = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(300).call(zoomBehaviorRef.current.scaleBy, 0.7);
  };

  const handleResetZoom = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(500).call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
  };

  // Find actual Dinosaur object associated with selected site
  const activePrimaryDinosaur = useMemo(() => {
    if (!selectedSite) return null;
    return DINOSAURS_DATA.find((d) => d.id === selectedSite.primaryDinosaurId) || null;
  }, [selectedSite]);

  return (
    <div className="py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#2A2A2E] pb-6">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#C5A059] uppercase font-bold mb-2">
            <Globe2 className="w-4 h-4 text-[#C5A059]" />
            D3 Paleogeographic & Stratigraphic Atlas
          </div>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2E7D5]">
            Mesozoic Fossil Discoveries
          </h1>
          <p className="text-sm text-[#A19B8F] mt-2 max-w-2xl leading-relaxed">
            Interactive D3 cartographic projection tracking global dinosaur discoveries across deep time (252–66 Ma) and human excavation history. Filter by geological stage, species, and exceptional Lagerstätten bonebeds.
          </p>
        </div>

        {/* Global Statistics Pill */}
        <div className="flex items-center gap-3 bg-[#151518] px-4 py-3 rounded-xl border border-[#2A2A2E] self-start md:self-auto">
          <div className="text-right">
            <div className="text-[10px] uppercase font-semibold text-[#A19B8F] tracking-wider">
              Active Sites
            </div>
            <div className="text-xl font-bold text-[#C5A059] font-mono">
              {filteredSites.length} <span className="text-xs text-[#A19B8F] font-normal">/ {FOSSIL_DISCOVERIES.length}</span>
            </div>
          </div>
          <div className="h-8 w-px bg-[#2A2A2E]" />
          <div>
            <div className="text-[10px] uppercase font-semibold text-[#A19B8F] tracking-wider">
              Time Span
            </div>
            <div className="text-sm font-bold text-[#F2E7D5]">
              {timeMode === 'geological' ? `${geoAgeMaxMa}–${geoAgeMinMa} Ma` : `Up to ${discoveryYearMax}`}
            </div>
          </div>
        </div>
      </div>

      {/* Primary Control & Filtering Dashboard */}
      <div className="bg-[#151518] p-5 rounded-2xl border border-[#2A2A2E] shadow-xl space-y-5">
        {/* Row 1: Period Filter Buttons & Species Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          {/* Period Filter */}
          <div className="lg:col-span-6 flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-semibold text-[#A19B8F] uppercase tracking-wider mr-1 flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              Period:
            </span>
            {(['All', 'Triassic', 'Jurassic', 'Cretaceous'] as const).map((period) => (
              <button
                key={period}
                onClick={() => {
                  setSelectedPeriod(period);
                  if (period === 'Triassic') {
                    setGeoAgeMinMa(201);
                    setGeoAgeMaxMa(252);
                  } else if (period === 'Jurassic') {
                    setGeoAgeMinMa(145);
                    setGeoAgeMaxMa(201);
                  } else if (period === 'Cretaceous') {
                    setGeoAgeMinMa(66);
                    setGeoAgeMaxMa(145);
                  } else {
                    setGeoAgeMinMa(66);
                    setGeoAgeMaxMa(252);
                  }
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedPeriod === period
                    ? 'bg-[#C5A059] text-black font-bold shadow-md'
                    : 'bg-[#1C1C22] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E]'
                }`}
              >
                {period !== 'All' && (
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getPeriodColor(period) }}
                  />
                )}
                {period === 'All' ? 'All Mesozoic' : period}
              </button>
            ))}
          </div>

          {/* Species Filter Dropdown */}
          <div className="lg:col-span-6 flex items-center gap-2">
            <span className="text-xs font-semibold text-[#A19B8F] uppercase tracking-wider flex-shrink-0 flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-[#C5A059]" />
              Dinosaur Species:
            </span>
            <div className="relative flex-1">
              <select
                value={selectedSpeciesId}
                onChange={(e) => setSelectedSpeciesId(e.target.value)}
                className="w-full bg-[#1C1C22] text-[#F2E7D5] text-xs rounded-xl px-3 py-2 border border-[#2A2A2E] focus:outline-none focus:border-[#C5A059] appearance-none pr-8 cursor-pointer font-sans"
              >
                <option value="All">All Species ({FOSSIL_DISCOVERIES.length} fossil beds)</option>
                {dinosaurSpeciesOptions.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.name} {opt.count > 0 ? `(${opt.count} discovery sites)` : ''}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[#A19B8F]">
                ▼
              </div>
            </div>

            {selectedSpeciesId !== 'All' && (
              <button
                onClick={() => setSelectedSpeciesId('All')}
                className="px-2.5 py-1.5 rounded-lg text-xs bg-[#24242C] text-[#A19B8F] hover:text-white border border-[#2A2A2E] cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Row 2: Secondary Quick Filters (Continent, Lagerstätte toggle, Projection) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#222228] text-xs">
          {/* Continent Filter Chips */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[#A19B8F] font-semibold mr-1">Continent:</span>
            {['All', 'North America', 'South America', 'Europe', 'Asia', 'Africa', 'Oceania', 'Antarctica'].map(
              (cont) => (
                <button
                  key={cont}
                  onClick={() => setSelectedContinent(cont as any)}
                  className={`px-2.5 py-1 rounded-md text-[11px] transition-colors cursor-pointer ${
                    selectedContinent === cont
                      ? 'bg-[#2E2818] text-[#C5A059] font-bold border border-[#C5A059]'
                      : 'bg-[#18181E] text-[#A19B8F] hover:text-[#F2E7D5] border border-[#2A2A2E]'
                  }`}
                >
                  {cont}
                </button>
              )
            )}
          </div>

          {/* Special Lagerstätte Highlight Toggle */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setOnlyLagerstatten(!onlyLagerstatten)}
              className={`px-3 py-1 rounded-md text-[11px] flex items-center gap-1.5 transition-colors cursor-pointer border ${
                onlyLagerstatten
                  ? 'bg-amber-950/40 text-[#E2D19E] border-[#C5A059] font-bold'
                  : 'bg-[#18181E] text-[#A19B8F] border-[#2A2A2E] hover:text-[#F2E7D5]'
              }`}
            >
              <Sparkles className="w-3 h-3 text-[#C5A059]" />
              Lagerstätten Only (Feathers / Soft Tissue)
            </button>

            {/* Projection Mode Selector */}
            <div className="flex items-center bg-[#18181E] p-0.5 rounded-lg border border-[#2A2A2E]">
              <button
                onClick={() => setProjectionType('naturalEarth')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  projectionType === 'naturalEarth'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                }`}
                title="Natural Earth Projection (Recommended)"
              >
                Planar Atlas
              </button>
              <button
                onClick={() => setProjectionType('orthographic')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  projectionType === 'orthographic'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                }`}
                title="Orthographic Globe View"
              >
                3D Globe
              </button>
              <button
                onClick={() => setProjectionType('mercator')}
                className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-colors cursor-pointer ${
                  projectionType === 'mercator'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'text-[#A19B8F] hover:text-[#F2E7D5]'
                }`}
                title="Mercator Projection"
              >
                Mercator
              </button>
            </div>
          </div>
        </div>

        {/* Row 3: Interactive Time Slider / Scrubber */}
        <div className="bg-[#101014] p-4 rounded-xl border border-[#24242C] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => setTimeMode('geological')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  timeMode === 'geological'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'bg-[#1C1C22] text-[#A19B8F] hover:text-white'
                }`}
              >
                Geological Deep Time (Ma)
              </button>
              <button
                onClick={() => setTimeMode('discovery')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                  timeMode === 'discovery'
                    ? 'bg-[#C5A059] text-black font-bold'
                    : 'bg-[#1C1C22] text-[#A19B8F] hover:text-white'
                }`}
              >
                Human Discovery History (1820–2026)
              </button>
            </div>

            {/* Play/Pause Animation Button */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-3 py-1 rounded-lg bg-[#24242C] hover:bg-[#2F2F3A] text-xs font-semibold text-[#F2E7D5] border border-[#3A3A46] flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#C5A059]" />
                    Pause Timeline
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#C5A059]" />
                    Animate Timeline
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  setIsPlaying(false);
                  if (timeMode === 'geological') {
                    setGeoAgeMinMa(66);
                    setGeoAgeMaxMa(252);
                  } else {
                    setDiscoveryYearMax(2026);
                  }
                }}
                className="p-1 rounded-lg bg-[#24242C] text-[#A19B8F] hover:text-white border border-[#3A3A46] cursor-pointer"
                title="Reset Timeline to Full Range"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Slider & Chronostratigraphic Track */}
          {timeMode === 'geological' ? (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#A19B8F]">
                  Mesozoic Era Onset: <strong className="text-emerald-400">252 Ma (Triassic)</strong>
                </span>
                <span className="font-mono text-sm font-bold text-[#C5A059]">
                  Stratigraphic Window: {geoAgeMaxMa} Ma → {geoAgeMinMa} Ma
                </span>
                <span className="text-[#A19B8F]">
                  K-Pg Extinction: <strong className="text-amber-400">66 Ma (Cretaceous)</strong>
                </span>
              </div>

              {/* Slider Input */}
              <div className="relative pt-1 pb-1">
                <input
                  type="range"
                  min={66}
                  max={252}
                  step={1}
                  value={geoAgeMinMa}
                  onChange={(e) => setGeoAgeMinMa(Number(e.target.value))}
                  className="w-full h-2 bg-[#202028] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
                />
              </div>

              {/* Epoch Indicator Bar */}
              <div className="grid grid-cols-3 gap-1 text-[10px] text-center font-bold font-mono">
                <div className="bg-emerald-950/40 text-emerald-400 border border-emerald-800/40 py-1 rounded">
                  TRIASSIC (252–201 Ma)
                </div>
                <div className="bg-cyan-950/40 text-cyan-400 border border-cyan-800/40 py-1 rounded">
                  JURASSIC (201–145 Ma)
                </div>
                <div className="bg-amber-950/40 text-amber-400 border border-amber-800/40 py-1 rounded">
                  CRETACEOUS (145–66 Ma)
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-[#A19B8F]">
                  First Described Dinosaurs: <strong>1820s</strong>
                </span>
                <span className="font-mono text-sm font-bold text-[#C5A059]">
                  Excavated by: <strong>Year {discoveryYearMax}</strong>
                </span>
                <span className="text-[#A19B8F]">
                  Present Day: <strong>2026</strong>
                </span>
              </div>

              <input
                type="range"
                min={1820}
                max={2026}
                step={1}
                value={discoveryYearMax}
                onChange={(e) => setDiscoveryYearMax(Number(e.target.value))}
                className="w-full h-2 bg-[#202028] rounded-lg appearance-none cursor-pointer accent-[#C5A059]"
              />

              <div className="grid grid-cols-4 gap-1 text-[10px] text-center font-mono text-[#A19B8F]">
                <div className="bg-[#181820] py-1 rounded border border-[#2A2A2E]">
                  1820s: Early Pioneers
                </div>
                <div className="bg-[#181820] py-1 rounded border border-[#2A2A2E]">
                  1870s: Bone Wars
                </div>
                <div className="bg-[#181820] py-1 rounded border border-[#2A2A2E]">
                  1920s: Gobi Expeditions
                </div>
                <div className="bg-[#181820] py-1 rounded border border-[#2A2A2E]">
                  1990s+: Feathers & CT Scans
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Map Canvas and Specimen Dossier Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* D3 Map Viewport */}
        <div className="lg:col-span-8 bg-[#101014] border border-[#2A2A2E] rounded-2xl relative overflow-hidden shadow-2xl flex flex-col">
          {/* Top Bar on Map: Toggles and Legend */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-[#15151A] border-b border-[#222228] text-xs">
            <div className="flex items-center gap-3 text-[#A19B8F]">
              <span className="flex items-center gap-1.5 font-semibold text-[#F2E7D5]">
                <Compass className="w-4 h-4 text-[#C5A059]" />
                Cartographic Projection:
              </span>
              <span className="font-mono text-[#C5A059] uppercase">
                {projectionType}
              </span>
            </div>

            {/* Overlays Switch */}
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-1.5 cursor-pointer text-[#A19B8F] hover:text-[#F2E7D5]">
                <input
                  type="checkbox"
                  checked={showPaleoOverlays}
                  onChange={(e) => setShowPaleoOverlays(e.target.checked)}
                  className="rounded bg-[#2A2A2E] border-none text-[#C5A059] focus:ring-0 cursor-pointer"
                />
                <span className="text-[11px]">Paleo-Seaways</span>
              </label>

              <label className="flex items-center gap-1.5 cursor-pointer text-[#A19B8F] hover:text-[#F2E7D5]">
                <input
                  type="checkbox"
                  checked={showGraticules}
                  onChange={(e) => setShowGraticules(e.target.checked)}
                  className="rounded bg-[#2A2A2E] border-none text-[#C5A059] focus:ring-0 cursor-pointer"
                />
                <span className="text-[11px]">30° Graticule</span>
              </label>
            </div>
          </div>

          {/* D3 SVG Canvas Container */}
          <div
            ref={containerRef}
            className="w-full relative flex items-center justify-center bg-[#07090E] select-none cursor-grab active:cursor-grabbing"
            style={{ minHeight: '440px' }}
          >
            <svg
              ref={svgRef}
              width={dimensions.width}
              height={dimensions.height}
              className="w-full h-auto block"
            />

            {/* Floating Zoom & Pan Controls */}
            {projectionType !== 'orthographic' && (
              <div className="absolute top-4 right-4 flex flex-col gap-1.5 bg-[#151518]/90 backdrop-blur-md p-1.5 rounded-xl border border-[#2A2A2E] shadow-lg z-10">
                <button
                  onClick={handleZoomIn}
                  className="p-2 rounded-lg bg-[#202028] hover:bg-[#2A2A34] text-[#F2E7D5] transition-colors cursor-pointer"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4 text-[#C5A059]" />
                </button>
                <button
                  onClick={handleZoomOut}
                  className="p-2 rounded-lg bg-[#202028] hover:bg-[#2A2A34] text-[#F2E7D5] transition-colors cursor-pointer"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4 text-[#C5A059]" />
                </button>
                <button
                  onClick={handleResetZoom}
                  className="p-2 rounded-lg bg-[#202028] hover:bg-[#2A2A34] text-[#F2E7D5] transition-colors cursor-pointer"
                  title="Reset View"
                >
                  <RotateCcw className="w-4 h-4 text-[#C5A059]" />
                </button>
              </div>
            )}

            {/* Interactive Tooltip on Node Hover */}
            {hoveredSite && tooltipPos && (
              <div
                className="absolute pointer-events-none z-30 bg-[#121216]/95 border border-[#C5A059]/60 px-3.5 py-2.5 rounded-xl shadow-2xl text-xs max-w-xs transform -translate-x-1/2 -translate-y-full mb-3"
                style={{ left: `${tooltipPos.x}px`, top: `${tooltipPos.y}px` }}
              >
                <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold tracking-wider uppercase text-[#C5A059]">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: getPeriodColor(hoveredSite.geologicalPeriod) }}
                  />
                  {hoveredSite.geologicalPeriod} • {hoveredSite.ageMa} Ma
                </div>
                <div className="font-serif font-bold text-sm text-[#F2E7D5] mt-0.5">
                  {hoveredSite.siteName}
                </div>
                <div className="text-[11px] text-[#A19B8F] mt-0.5">
                  {hoveredSite.formation} ({hoveredSite.country})
                </div>
                <div className="text-[11px] text-amber-200/90 font-medium mt-1">
                  Primary: {hoveredSite.associatedSpecies[0]}
                </div>
              </div>
            )}

            {/* Legend Overlay at Bottom Left */}
            <div className="absolute bottom-3 left-3 bg-[#121216]/90 backdrop-blur-md px-3 py-2 rounded-xl border border-[#24242C] text-[11px] flex items-center gap-4 shadow-lg pointer-events-none">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-[#A19B8F]">Triassic</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
                <span className="text-[#A19B8F]">Jurassic</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="text-[#A19B8F]">Cretaceous</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full border border-[#E2D19E] border-dashed" />
                <span className="text-[#E2D19E]">Lagerstätte</span>
              </div>
            </div>
          </div>
        </div>

        {/* Selected Fossil Site Dossier Panel (Right Column) */}
        <div className="lg:col-span-4 bg-[#151518] border border-[#2A2A2E] rounded-2xl p-6 shadow-2xl flex flex-col justify-between space-y-6">
          {selectedSite ? (
            <div className="space-y-5">
              {/* Top Banner Tag */}
              <div className="flex items-center justify-between border-b border-[#2A2A2E] pb-4">
                <div className="flex items-center gap-2">
                  <span
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: getPeriodColor(selectedSite.geologicalPeriod) }}
                  />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C5A059]">
                    {selectedSite.geologicalPeriod} • {selectedSite.epoch}
                  </span>
                </div>
                {selectedSite.isLagerstatte && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-amber-950/60 border border-amber-600/50 text-[#E2D19E]">
                    <Sparkles className="w-2.5 h-2.5 text-[#C5A059]" />
                    Lagerstätte
                  </span>
                )}
              </div>

              {/* Title & Locality */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F2E7D5] leading-tight">
                  {selectedSite.siteName}
                </h2>
                <div className="text-xs text-[#A19B8F] flex items-center gap-1.5 mt-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A059] flex-shrink-0" />
                  {selectedSite.locality}
                </div>
                <div className="text-[11px] font-mono text-[#A19B8F] mt-0.5 ml-5">
                  Coordinates: {selectedSite.coordinates[0].toFixed(2)}° N, {selectedSite.coordinates[1].toFixed(2)}° E
                </div>
              </div>

              {/* Geological Metrics Grid */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-[#1E1E24] p-3 rounded-xl border border-[#2A2A2E]">
                  <div className="text-[10px] font-semibold text-[#A19B8F] uppercase tracking-wider">
                    Geological Stage
                  </div>
                  <div className="font-bold text-[#F2E7D5] mt-0.5">
                    {selectedSite.geologicalStage}
                  </div>
                  <div className="text-[10px] text-[#C5A059] font-mono mt-0.5">
                    {selectedSite.ageRange} ({selectedSite.ageMa} Ma)
                  </div>
                </div>

                <div className="bg-[#1E1E24] p-3 rounded-xl border border-[#2A2A2E]">
                  <div className="text-[10px] font-semibold text-[#A19B8F] uppercase tracking-wider">
                    Paleo-Continent
                  </div>
                  <div className="font-bold text-[#F2E7D5] mt-0.5">
                    {selectedSite.paleoContinent}
                  </div>
                  <div className="text-[10px] text-[#A19B8F] mt-0.5">
                    {selectedSite.paleoLatitude}
                  </div>
                </div>
              </div>

              {/* Stratigraphic Formation & Rock Matrix */}
              <div className="bg-[#121417] p-3.5 rounded-xl border border-[#3F3F46] space-y-1.5 text-xs">
                <div className="font-bold text-[#F59E0B] flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
                  Formation: {selectedSite.formation}
                </div>
                <div className="text-[#E4E4E7] text-[11px] leading-relaxed">
                  <strong className="text-[#F59E0B]">Lithology:</strong> {selectedSite.rockType}
                </div>
                <div className="text-[#E4E4E7] text-[11px] leading-relaxed">
                  <strong className="text-[#F59E0B]">Taphonomy:</strong> {selectedSite.taphonomy}
                </div>
              </div>

              {/* Discovery History */}
              <div className="bg-[#121417] p-3.5 rounded-xl border border-[#3F3F46] space-y-1 text-xs">
                <div className="font-semibold text-[#F59E0B] flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  Excavated {selectedSite.discoveryYear} by {selectedSite.discoverer}
                </div>
                <div className="text-[#E4E4E7] text-[11px]">
                  {selectedSite.historicExpedition}
                </div>
                <div className="text-[11px] font-mono text-[#E4E4E7] mt-1 pt-1 border-t border-[#27272A]">
                  Holotype: {selectedSite.holotypeSpecimen}
                </div>
              </div>

              {/* Dinosaurs Unearthed */}
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                  Unearthed Dinosaur Taxa:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedSite.associatedSpecies.map((species, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-md text-[11px] bg-[#27272A] text-[#F4F4F5] border border-[#52525B] font-medium"
                    >
                      {species}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Buttons to View Profile */}
              {activePrimaryDinosaur && (
                <div className="pt-2 flex flex-col gap-2">
                  <button
                    onClick={() => onSelectDinosaur(activePrimaryDinosaur)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#C5A059] hover:bg-[#D4AF37] text-black font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" />
                    Open {activePrimaryDinosaur.name} Dossier
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-[#A19B8F] space-y-3">
              <Compass className="w-10 h-10 text-[#C5A059] mx-auto opacity-40 animate-spin" />
              <p className="text-sm">Select any fossil node on the map to inspect geological formations, excavation history, and holotype specimens.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
