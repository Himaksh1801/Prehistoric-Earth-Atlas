import React, { useEffect, useRef, useState, useMemo, useCallback } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { 
  PALEO_EPOCHS, 
  PaleoEpoch 
} from '../data/paleoGeographyData';
import { 
  DINOSAURS_50_DATA, 
  Dinosaur50Entry 
} from '../data/dinosaurs50';
import { Dinosaur } from '../types';
import { DINOSAURS_DATA } from '../data/dinosaurs';
import { PORTRAIT_MAP } from '../data/all50Dinosaurs';
import { 
  renderPaleoTextureToCanvas, 
  getInterpolatedEpoch, 
  latLngToCanvasXY 
} from '../utils/paleoCanvasRenderer';
import { prehistoricAudio, SOUNDTRACK_TRACKS } from '../utils/prehistoricAudioEngine';
import { useTheme } from '../context/ThemeContext';
import { 
  Globe2, 
  Play, 
  Pause, 
  RotateCcw, 
  RotateCw, 
  ZoomIn, 
  ZoomOut, 
  Layers, 
  Sparkles, 
  Clock, 
  Compass, 
  Search, 
  Filter, 
  Info, 
  Maximize2, 
  Minimize2, 
  ExternalLink, 
  ChevronRight, 
  ChevronLeft,
  X,
  Thermometer,
  Wind,
  Waves,
  Eye,
  Sliders,
  Flame,
  Check,
  Volume2,
  VolumeX,
  MapPin,
  BookOpen
} from 'lucide-react';

interface PaleoDriftMapProps {
  onSelectDinosaur?: (dino: Dinosaur) => void;
}

type ViewMode = '3d-globe' | '2d-panorama';

export const PaleoDriftMap: React.FC<PaleoDriftMapProps> = ({ onSelectDinosaur }) => {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  // Target & GSAP-Interpolated Age (Million Years Ago)
  const [targetMa, setTargetMa] = useState<number>(150);
  const [renderedMa, setRenderedMa] = useState<number>(150);
  const tweenAgeRef = useRef<{ age: number }>({ age: 150 });

  // Playback & Temporal Animation
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);
  const [timeWindowTolerance, setTimeWindowTolerance] = useState<number>(12); // +/- Ma window for pin visibility

  // View Mode & Fullscreen
  const [viewMode, setViewMode] = useState<ViewMode>('3d-globe');
  const [autoRotateGlobe, setAutoRotateGlobe] = useState<boolean>(false);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  // Audio State ("The Hunt in Fern" & Jurassic Themes)
  const [audioPlaying, setAudioPlaying] = useState<boolean>(prehistoricAudio.getState().isPlaying);
  const [audioVolume, setAudioVolume] = useState<number>(prehistoricAudio.getState().volume);
  const [audioMuted, setAudioMuted] = useState<boolean>(prehistoricAudio.getState().isMuted);
  const [currentAudioTrackId, setCurrentAudioTrackId] = useState<string>(prehistoricAudio.getState().currentTrackId);

  // Filtering States for 50-Species Dataset
  const [selectedClade, setSelectedClade] = useState<string>('All');
  const [selectedDiet, setSelectedDiet] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [strictTemporalWindow, setStrictTemporalWindow] = useState<boolean>(true);

  // Layer Overlays
  const [showPlateLabels, setShowPlateLabels] = useState<boolean>(true);
  const [showModernGhost, setShowModernGhost] = useState<boolean>(true);
  const [showGraticules, setShowGraticules] = useState<boolean>(true);
  const [showSeaways, setShowSeaways] = useState<boolean>(true);
  const [showClimateTelemetry, setShowClimateTelemetry] = useState<boolean>(true);

  // Selected Dinosaur Entry & Detail Sidebar/Modal
  const [selectedDino, setSelectedDino] = useState<Dinosaur50Entry | null>(
    DINOSAURS_50_DATA.find((d) => d.id === 'tyrannosaurus-rex') || DINOSAURS_50_DATA[0]
  );
  const [hoveredDino, setHoveredDino] = useState<Dinosaur50Entry | null>(null);

  // DOM & Three.js Refs
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const threeContainerRef = useRef<HTMLDivElement | null>(null);
  const panoramaCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const offscreenCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const textureRef = useRef<THREE.CanvasTexture | null>(null);
  const globeMeshRef = useRef<THREE.Mesh | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationFrameRef = useRef<number | null>(null);

  // Interactive Globe Drag & Momentum
  const isDraggingRef = useRef<boolean>(false);
  const previousMousePositionRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const globeRotationRef = useRef<{ x: number; y: number }>({ x: 0.15, y: -0.6 });
  const globeVelocityRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const globeDistanceRef = useRef<number>(5.5);

  // Projected 3D Pins
  const [projectedPins, setProjectedPins] = useState<
    Array<{ record: Dinosaur50Entry; screenX: number; screenY: number; isVisible: boolean; scale: number }>
  >([]);

  // 2D Pan / Zoom State for Panorama
  const [panZoom2D, setPanZoom2D] = useState<{ x: number; y: number; zoom: number }>({
    x: 0,
    y: 0,
    zoom: 1,
  });
  const is2DDraggingRef = useRef<boolean>(false);
  const prev2DMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // ---------------------------------------------------------------------------
  // GSAP FLUID CONTINENTAL DRIFT MORPHING
  // ---------------------------------------------------------------------------
  const applyAgeWithGSAP = useCallback((newAge: number, duration = 1.0) => {
    setTargetMa(newAge);
    gsap.killTweensOf(tweenAgeRef.current);

    gsap.to(tweenAgeRef.current, {
      age: newAge,
      duration: isPlaying ? 0.08 : duration,
      ease: isPlaying ? 'none' : 'power2.out',
      onUpdate: () => {
        setRenderedMa(tweenAgeRef.current.age);
      },
    });
  }, [isPlaying]);

  // Interpolated Geology & Paleoclimate
  const { prevEpoch, nextEpoch, t } = useMemo(() => {
    return getInterpolatedEpoch(renderedMa);
  }, [renderedMa]);

  const interpolatedClimate = useMemo(() => {
    const cPrev = prevEpoch.paleoClimate;
    const cNext = nextEpoch.paleoClimate;
    return {
      meanTempC: Math.round(cPrev.meanTempC + (cNext.meanTempC - cPrev.meanTempC) * t),
      oxygenPercent: Math.round(cPrev.oxygenPercent + (cNext.oxygenPercent - cPrev.oxygenPercent) * t),
      co2Ppm: Math.round(cPrev.co2Ppm + (cNext.co2Ppm - cPrev.co2Ppm) * t),
      seaLevelRelativeM: Math.round(cPrev.seaLevelRelativeM + (cNext.seaLevelRelativeM - cPrev.seaLevelRelativeM) * t),
      climateZone: t < 0.5 ? cPrev.climateZone : cNext.climateZone,
    };
  }, [prevEpoch, nextEpoch, t]);

  const activeEpochName = useMemo(() => {
    return t < 0.5 ? prevEpoch.name : nextEpoch.name;
  }, [prevEpoch, nextEpoch, t]);

  const activePeriod = useMemo(() => {
    if (renderedMa >= 201) return 'Triassic';
    if (renderedMa >= 145) return 'Jurassic';
    return 'Cretaceous';
  }, [renderedMa]);

  // ---------------------------------------------------------------------------
  // FILTERING THE 50 DINOSAUR SPECIES
  // ---------------------------------------------------------------------------
  const visibleDinosaurs = useMemo(() => {
    return DINOSAURS_50_DATA.filter((dino) => {
      // Temporal Filter
      if (strictTemporalWindow) {
        const effectiveMin = dino.minAgeMa - timeWindowTolerance;
        const effectiveMax = dino.maxAgeMa + timeWindowTolerance;
        if (renderedMa < effectiveMin || renderedMa > effectiveMax) {
          return false;
        }
      } else {
        if (dino.period !== activePeriod) {
          return false;
        }
      }

      // Clade / Classification Filter
      if (selectedClade !== 'All') {
        if (!dino.classification.toLowerCase().includes(selectedClade.toLowerCase())) {
          return false;
        }
      }

      // Diet Filter
      if (selectedDiet !== 'All' && dino.diet !== selectedDiet) {
        return false;
      }

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = dino.name.toLowerCase().includes(q) || dino.commonName.toLowerCase().includes(q);
        const matchesFormation = dino.fossilLocation.formation.toLowerCase().includes(q);
        const matchesCountry = dino.fossilLocation.country.toLowerCase().includes(q);
        const matchesDesc = dino.briefExplanation.toLowerCase().includes(q);
        if (!matchesName && !matchesFormation && !matchesCountry && !matchesDesc) {
          return false;
        }
      }

      return true;
    });
  }, [renderedMa, strictTemporalWindow, timeWindowTolerance, activePeriod, selectedClade, selectedDiet, searchQuery]);

  // ---------------------------------------------------------------------------
  // TEXTURE RENDERING FOR CONTINENTAL DRIFT
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!offscreenCanvasRef.current) {
      const offscreen = document.createElement('canvas');
      offscreen.width = 2048;
      offscreen.height = 1024;
      offscreenCanvasRef.current = offscreen;
    }
  }, []);

  const updateMapTextures = useCallback(() => {
    if (!offscreenCanvasRef.current) return;
    const offscreen = offscreenCanvasRef.current;

    renderPaleoTextureToCanvas(offscreen, renderedMa, {
      showPlateLabels,
      showModernGhost,
      showGraticules,
      showSeaways,
      showShelfSeas: true,
      theme,
    });

    if (textureRef.current) {
      textureRef.current.needsUpdate = true;
    }

    if (panoramaCanvasRef.current) {
      const pCanvas = panoramaCanvasRef.current;
      const ctx = pCanvas.getContext('2d');
      if (ctx) {
        ctx.clearRect(0, 0, pCanvas.width, pCanvas.height);
        ctx.drawImage(offscreen, 0, 0, pCanvas.width, pCanvas.height);
      }
    }
  }, [renderedMa, showPlateLabels, showModernGhost, showGraticules, showSeaways, theme]);

  useEffect(() => {
    updateMapTextures();
  }, [updateMapTextures]);

  // ---------------------------------------------------------------------------
  // TIMELINE PLAYBACK LOOP (Auto-Drift Across Eras)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setTargetMa((prev) => {
        const next = prev - 1 * playbackSpeed;
        if (next <= 66) {
          applyAgeWithGSAP(250, 0.5);
          return 250;
        }
        applyAgeWithGSAP(next, 0.08);
        return next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [isPlaying, playbackSpeed, applyAgeWithGSAP]);

  // ---------------------------------------------------------------------------
  // THREE.JS 3D PALEOGLOBE SETUP
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (viewMode !== '3d-globe') return;
    const container = threeContainerRef.current;
    if (!container) return;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, globeDistanceRef.current);
    cameraRef.current = camera;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    const ambientLight = new THREE.AmbientLight(0xffffff, isLight ? 2.0 : 1.25);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff3db, isLight ? 2.8 : 2.4);
    sunLight.position.set(6, 4, 8);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(isLight ? 0x38bdf8 : 0x76b5c5, isLight ? 1.4 : 1.0);
    rimLight.position.set(-6, -2, -6);
    scene.add(rimLight);

    if (!offscreenCanvasRef.current) {
      const offscreen = document.createElement('canvas');
      offscreen.width = 2048;
      offscreen.height = 1024;
      offscreenCanvasRef.current = offscreen;
      renderPaleoTextureToCanvas(offscreen, renderedMa, {
        showPlateLabels,
        showModernGhost,
        showGraticules,
        showSeaways,
        theme,
      });
    }

    const texture = new THREE.CanvasTexture(offscreenCanvasRef.current);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.generateMipmaps = true;
    texture.minFilter = THREE.LinearMipmapLinearFilter;
    textureRef.current = texture;

    const globeGeo = new THREE.SphereGeometry(2, 64, 64);
    const globeMat = new THREE.MeshStandardMaterial({
      map: texture,
      roughness: 0.65,
      metalness: 0.1,
      bumpScale: 0.05,
    });
    const globeMesh = new THREE.Mesh(globeGeo, globeMat);
    globeMesh.rotation.x = globeRotationRef.current.x;
    globeMesh.rotation.y = globeRotationRef.current.y;
    scene.add(globeMesh);
    globeMeshRef.current = globeMesh;

    // Atmospheric Glow Layer
    const atmosphereGeo = new THREE.SphereGeometry(2.045, 64, 64);
    const atmosphereMat = new THREE.MeshBasicMaterial({
      color: 0x4cc9f0,
      transparent: true,
      opacity: 0.14,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    const atmosphereMesh = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphereMesh);

    // Outer Rim
    const rimGeo = new THREE.SphereGeometry(2.1, 48, 48);
    const rimMat = new THREE.MeshBasicMaterial({
      color: 0xc5a059,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Mesh(rimGeo, rimMat));

    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const animate = () => {
      animationFrameRef.current = requestAnimationFrame(animate);

      if (globeMeshRef.current) {
        if (autoRotateGlobe && !isDraggingRef.current) {
          globeRotationRef.current.y += 0.003;
        }

        if (!isDraggingRef.current) {
          globeRotationRef.current.x += globeVelocityRef.current.x;
          globeRotationRef.current.y += globeVelocityRef.current.y;
          globeVelocityRef.current.x *= 0.92;
          globeVelocityRef.current.y *= 0.92;
        }

        globeRotationRef.current.x = Math.max(-Math.PI * 0.45, Math.min(Math.PI * 0.45, globeRotationRef.current.x));
        globeMeshRef.current.rotation.x = globeRotationRef.current.x;
        globeMeshRef.current.rotation.y = globeRotationRef.current.y;

        atmosphereMesh.rotation.x = globeMeshRef.current.rotation.x;
        atmosphereMesh.rotation.y = globeMeshRef.current.rotation.y;
      }

      if (cameraRef.current) {
        cameraRef.current.position.z = globeDistanceRef.current;
      }

      renderer.render(scene, camera);

      // Project 3D Pins to 2D Screen
      if (container && cameraRef.current && globeMeshRef.current) {
        const contW = container.clientWidth;
        const contH = container.clientHeight;
        const radius = 2.02;

        const updatedPins = visibleDinosaurs.map((dino) => {
          const lat = dino.paleoCoords[0];
          const lng = dino.paleoCoords[1];

          const phi = (90 - lat) * (Math.PI / 180);
          const theta = (lng + 180) * (Math.PI / 180);
          const x = -(radius * Math.sin(phi) * Math.cos(theta));
          const z = radius * Math.sin(phi) * Math.sin(theta);
          const y = radius * Math.cos(phi);

          const pos = new THREE.Vector3(x, y, z);
          pos.applyEuler(globeMeshRef.current!.rotation);

          const facing = pos.z > -0.2;
          pos.project(cameraRef.current!);

          const screenX = (pos.x * 0.5 + 0.5) * contW;
          const screenY = (-pos.y * 0.5 + 0.5) * contH;
          const scale = Math.max(0.7, (pos.z + 2) / 3);

          return {
            record: dino,
            screenX,
            screenY,
            isVisible: facing && screenX > 0 && screenX < contW && screenY > 0 && screenY < contH,
            scale,
          };
        });

        setProjectedPins(updatedPins);
      }
    };

    animate();

    return () => {
      resizeObserver.disconnect();
      if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      if (renderer.domElement && renderer.domElement.parentNode) {
        renderer.domElement.parentNode.removeChild(renderer.domElement);
      }
      renderer.dispose();
      globeGeo.dispose();
      globeMat.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      if (textureRef.current) textureRef.current.dispose();
    };
  }, [viewMode, autoRotateGlobe, visibleDinosaurs]);

  // ---------------------------------------------------------------------------
  // GSAP CAMERA FLIGHT TO DINOSAUR DISCOVERY LOCATION
  // ---------------------------------------------------------------------------
  const flyCameraToDinosaur = useCallback((dino: Dinosaur50Entry) => {
    setSelectedDino(dino);

    // Auto-adjust timeline to match dinosaur active era smoothly with GSAP
    applyAgeWithGSAP(dino.peakAgeMa, 1.4);

    if (viewMode === '3d-globe') {
      const latRad = (dino.paleoCoords[0] * Math.PI) / 180;
      const lngRad = (dino.paleoCoords[1] * Math.PI) / 180;

      const targetRotX = latRad * 0.6;
      const targetRotY = -lngRad - Math.PI * 0.5;

      gsap.killTweensOf(globeRotationRef.current);
      gsap.to(globeRotationRef.current, {
        x: targetRotX,
        y: targetRotY,
        duration: 1.6,
        ease: 'power3.inOut',
      });

      gsap.to(globeDistanceRef, {
        current: 4.2,
        duration: 1.6,
        ease: 'power2.inOut',
      });
    }
  }, [viewMode, applyAgeWithGSAP]);

  // ---------------------------------------------------------------------------
  // FULLSCREEN TOGGLE & KEYBOARD SHORTCUTS ('F' / 'Esc')
  // ---------------------------------------------------------------------------
  const toggleFullscreen = () => {
    if (!wrapperRef.current) return;
    if (!document.fullscreenElement) {
      wrapperRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(console.warn);
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(console.warn);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };

    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('fullscreenchange', handleFsChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('fullscreenchange', handleFsChange);
    };
  }, [isFullscreen]);

  // ---------------------------------------------------------------------------
  // AUDIO CONTROLLER & TRACK SELECTION ("The Hunt in Fern", Isla Nublar Theme)
  // ---------------------------------------------------------------------------
  useEffect(() => {
    const unsub = prehistoricAudio.subscribe(() => {
      const state = prehistoricAudio.getState();
      setAudioPlaying(state.isPlaying);
      setAudioVolume(state.volume);
      setAudioMuted(state.isMuted);
      setCurrentAudioTrackId(state.currentTrackId);
    });
    return unsub;
  }, []);

  const toggleAudio = () => {
    prehistoricAudio.togglePlay();
  };

  const handleSelectTrack = (trackId: string) => {
    prehistoricAudio.setTrack(trackId);
    if (!audioPlaying) {
      prehistoricAudio.playTrack();
    }
  };

  const handleVolumeChange = (vol: number) => {
    setAudioVolume(vol);
    prehistoricAudio.setVolume(vol);
    if (audioMuted && vol > 0) {
      setAudioMuted(false);
    }
  };

  const toggleMute = () => {
    const muted = prehistoricAudio.toggleMute();
    setAudioMuted(muted);
  };

  // Pointer & Drag Handlers
  const handleGlobePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    globeVelocityRef.current = { x: 0, y: 0 };
  };

  const handleGlobePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - previousMousePositionRef.current.x;
    const deltaY = e.clientY - previousMousePositionRef.current.y;
    const rotSpeed = 0.005;

    globeRotationRef.current.y += deltaX * rotSpeed;
    globeRotationRef.current.x += deltaY * rotSpeed;

    globeVelocityRef.current = {
      x: deltaY * rotSpeed * 0.5,
      y: deltaX * rotSpeed * 0.5,
    };
    previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleGlobePointerUp = () => {
    isDraggingRef.current = false;
  };

  const handleGlobeWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const zoomDelta = e.deltaY * 0.003;
    globeDistanceRef.current = Math.max(3.2, Math.min(8.5, globeDistanceRef.current + zoomDelta));
  };

  const getDietColor = (diet: string) => {
    switch (diet) {
      case 'Carnivore': return '#EF4444';
      case 'Herbivore': return '#10B981';
      case 'Omnivore': return '#F59E0B';
      case 'Piscivore': return '#06B6D4';
      default: return '#C5A059';
    }
  };

  return (
    <div
      ref={wrapperRef}
      className={`always-dark-surface relative bg-[#07080A] text-[#FFFFFF] select-none overflow-hidden flex flex-col ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen w-screen' : 'min-h-screen'
      }`}
    >
      {/* =========================================================================
          TOP FLOATING CONTROL MENU: Era, 50-Dinosaur Dropdown, Audio, Fullscreen
         ========================================================================= */}
      <div className="bg-[#0D0E14] border-b border-[#232430] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 z-30">
        {/* Brand & Heading */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C5A059]/20 to-[#121318] border border-[#C5A059]/50 flex items-center justify-center text-[#C5A059] shadow-md">
            <Globe2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono font-bold tracking-wider text-[#C5A059] uppercase">
                50-Species Paleogeographic Explorer
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#1C1D26] text-[#A19B8F] border border-[#2D2E3C]">
                GSAP Continental Drift
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-display font-bold text-[#F2E7D5]">
              Mesozoic Continental Drift & 50-Species Fossil Map
            </h1>
          </div>
        </div>

        {/* Center: Geological Era Selector & 50-Dinosaur Dropdown */}
        <div className="flex flex-wrap items-center bg-[#13141E] p-1.5 rounded-xl border border-[#262838] gap-2">
          {/* Era Selector */}
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
            <select
              value={activePeriod}
              onChange={(e) => {
                const period = e.target.value;
                if (period === 'Triassic') applyAgeWithGSAP(220, 1.4);
                else if (period === 'Jurassic') applyAgeWithGSAP(150, 1.4);
                else if (period === 'Cretaceous') applyAgeWithGSAP(75, 1.4);
                else applyAgeWithGSAP(66, 1.4);
              }}
              className="bg-[#1A1C29] border border-[#2E3144] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#F2E7D5] focus:outline-none focus:border-[#C5A059] cursor-pointer"
            >
              <option value="Triassic">Triassic Era (~250–201 Ma)</option>
              <option value="Jurassic">Jurassic Era (~201–145 Ma)</option>
              <option value="Cretaceous">Cretaceous Era (~145–66 Ma)</option>
            </select>
          </div>

          <div className="h-4 w-px bg-[#262838]" />

          {/* 50-Dinosaur Species Dropdown */}
          <div className="flex items-center gap-1.5">
            <Compass className="w-3.5 h-3.5 text-[#C5A059]" />
            <select
              value={selectedDino?.id || ''}
              onChange={(e) => {
                const found = DINOSAURS_50_DATA.find((d) => d.id === e.target.value);
                if (found) flyCameraToDinosaur(found);
              }}
              className="bg-[#1A1C29] border border-[#2E3144] rounded-lg px-2.5 py-1 text-xs font-semibold text-[#DFBE7B] focus:outline-none focus:border-[#C5A059] cursor-pointer max-w-[210px] sm:max-w-[260px]"
            >
              <option value="" disabled>Select Dinosaur (50 Species)...</option>
              <optgroup label="Triassic Species (~252–201 Ma)">
                {DINOSAURS_50_DATA.filter(d => d.period === 'Triassic').map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.commonName})</option>
                ))}
              </optgroup>
              <optgroup label="Jurassic Species (~201–145 Ma)">
                {DINOSAURS_50_DATA.filter(d => d.period === 'Jurassic').map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.commonName})</option>
                ))}
              </optgroup>
              <optgroup label="Cretaceous Species (~145–66 Ma)">
                {DINOSAURS_50_DATA.filter(d => d.period === 'Cretaceous').map(d => (
                  <option key={d.id} value={d.id}>{d.name} ({d.commonName})</option>
                ))}
              </optgroup>
            </select>
          </div>
        </div>

        {/* Right: Audio Controller, Fullscreen, and View Mode */}
        <div className="flex items-center gap-2">
          {/* Audio Player ("The Hunt in Fern", "Isla Nublar Theme", etc.) */}
          <div className="flex items-center bg-[#13141E] p-1 rounded-xl border border-[#262838] gap-1.5 shadow-inner">
            <button
              onClick={toggleAudio}
              className={`p-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1 cursor-pointer ${
                audioPlaying
                  ? 'bg-[#C5A059] text-black font-bold shadow'
                  : 'text-[#A19B8F] hover:text-[#F2E7D5] hover:bg-[#1E1E28]'
              }`}
              title={audioPlaying ? 'Pause Prehistoric Soundtrack' : 'Play Prehistoric Soundtrack'}
            >
              {audioPlaying ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            </button>

            {/* Track Selector Dropdown */}
            <select
              value={currentAudioTrackId}
              onChange={(e) => handleSelectTrack(e.target.value)}
              className="bg-[#1A1A24] border border-[#2A2A38] text-[#F2E7D5] text-[11px] rounded-lg px-2 py-1 focus:outline-none focus:border-[#C5A059] max-w-[130px] sm:max-w-[175px] truncate cursor-pointer font-serif"
              title="Select Prehistoric or Jurassic Theme Track"
            >
              {SOUNDTRACK_TRACKS.map((t) => (
                <option key={t.id} value={t.id} className="bg-[#121216] text-[#F2E7D5]">
                  {t.title}
                </option>
              ))}
            </select>

            <button
              onClick={toggleMute}
              className="p-1.5 rounded-lg text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
              title={audioMuted ? 'Unmute' : 'Mute'}
            >
              {audioMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>

            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={audioMuted ? 0 : audioVolume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-12 sm:w-16 h-1 bg-[#222432] rounded appearance-none cursor-pointer accent-[#C5A059] hidden sm:block"
              title="Volume Slider"
            />
          </div>

          {/* Fullscreen Button */}
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-[#13141E] border border-[#262838] text-[#A19B8F] hover:text-[#F2E7D5] hover:border-[#C5A059] transition-all cursor-pointer"
            title="Toggle Fullscreen (F)"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* View Mode Toggle: 3D Globe / 2D Panorama */}
          <div className="flex items-center bg-[#13141E] p-1 rounded-xl border border-[#262838]">
            <button
              onClick={() => setViewMode('3d-globe')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === '3d-globe'
                  ? 'bg-[#C5A059] text-black font-bold shadow-md'
                  : 'text-[#A19B8F] hover:text-[#F2E7D5]'
              }`}
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>3D Globe</span>
            </button>
            <button
              onClick={() => setViewMode('2d-panorama')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                viewMode === '2d-panorama'
                  ? 'bg-[#C5A059] text-black font-bold shadow-md'
                  : 'text-[#A19B8F] hover:text-[#F2E7D5]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>2D Map</span>
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MAIN INTERACTIVE STAGE (3D Paleoglobe or 2D Panoramic Paleomap)
         ========================================================================= */}
      <div className="relative flex-1 w-full min-h-[580px] lg:min-h-[660px] overflow-hidden bg-radial from-[#0C1524] via-[#070A10] to-[#040507]">
        {viewMode === '3d-globe' ? (
          <div
            ref={threeContainerRef}
            className="w-full h-full cursor-grab active:cursor-grabbing relative"
            onPointerDown={handleGlobePointerDown}
            onPointerMove={handleGlobePointerMove}
            onPointerUp={handleGlobePointerUp}
            onPointerLeave={handleGlobePointerUp}
            onWheel={handleGlobeWheel}
          >
            {/* HTML Overlay 3D Dinosaur Pins */}
            {projectedPins.map(({ record, screenX, screenY, isVisible, scale }) => {
              if (!isVisible) return null;
              const isSelected = selectedDino?.id === record.id;
              const isHovered = hoveredDino?.id === record.id;
              const pinColor = getDietColor(record.diet);

              return (
                <div
                  key={record.id}
                  className="absolute z-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-transform duration-150"
                  style={{
                    left: `${screenX}px`,
                    top: `${screenY}px`,
                    transform: `translate(-50%, -50%) scale(${isSelected || isHovered ? scale * 1.35 : scale})`,
                  }}
                  onClick={(e) => {
                    e.stopPropagation();
                    flyCameraToDinosaur(record);
                  }}
                  onMouseEnter={() => setHoveredDino(record)}
                  onMouseLeave={() => setHoveredDino(null)}
                >
                  <span
                    className="absolute inset-0 rounded-full animate-ping opacity-60"
                    style={{ backgroundColor: pinColor }}
                  />
                  <div
                    className={`relative w-7 h-7 rounded-full flex items-center justify-center border-2 shadow-2xl transition-all ${
                      isSelected
                        ? 'border-white scale-125 ring-4 ring-[#C5A059]/70 shadow-[0_0_20px_rgba(197,160,89,0.8)]'
                        : 'border-[#121316] hover:border-white'
                    }`}
                    style={{ backgroundColor: pinColor }}
                  >
                    <span className="text-[10px] font-black text-white font-sans">
                      {record.commonName.charAt(0)}
                    </span>
                  </div>

                  <div
                    className={`absolute left-1/2 -translate-x-1/2 top-8 px-2 py-0.5 rounded text-[10px] font-mono whitespace-nowrap pointer-events-none transition-opacity ${
                      isSelected || isHovered
                        ? 'bg-black/95 text-[#F2E7D5] border border-[#C5A059] opacity-100 shadow-xl'
                        : 'bg-black/60 text-[#A19B8F] border border-white/10 opacity-70'
                    }`}
                  >
                    {record.commonName}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div
            className="w-full h-full relative overflow-hidden cursor-grab active:cursor-grabbing"
            onPointerDown={(e) => {
              is2DDraggingRef.current = true;
              prev2DMouseRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerMove={(e) => {
              if (!is2DDraggingRef.current) return;
              const dx = e.clientX - prev2DMouseRef.current.x;
              const dy = e.clientY - prev2DMouseRef.current.y;
              setPanZoom2D((prev) => ({
                ...prev,
                x: prev.x + dx,
                y: prev.y + dy,
              }));
              prev2DMouseRef.current = { x: e.clientX, y: e.clientY };
            }}
            onPointerUp={() => { is2DDraggingRef.current = false; }}
            onPointerLeave={() => { is2DDraggingRef.current = false; }}
          >
            <div
              className="absolute inset-0 flex items-center justify-center"
              style={{
                transform: `translate(${panZoom2D.x}px, ${panZoom2D.y}px) scale(${panZoom2D.zoom})`,
                transformOrigin: 'center center',
              }}
            >
              <canvas
                ref={panoramaCanvasRef}
                width={1600}
                height={800}
                className="max-w-none rounded-2xl shadow-2xl border border-[#222430]"
              />

              {visibleDinosaurs.map((dino) => {
                const canvasW = 1600;
                const canvasH = 800;
                const [cx, cy] = latLngToCanvasXY(dino.paleoCoords[0], dino.paleoCoords[1], canvasW, canvasH);
                const isSelected = selectedDino?.id === dino.id;
                const pinColor = getDietColor(dino.diet);

                const left = cx - canvasW / 2;
                const top = cy - canvasH / 2;

                return (
                  <div
                    key={dino.id}
                    className="absolute cursor-pointer -translate-x-1/2 -translate-y-1/2 z-20"
                    style={{
                      left: `calc(50% + ${left}px)`,
                      top: `calc(50% + ${top}px)`,
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      flyCameraToDinosaur(dino);
                    }}
                  >
                    <span
                      className="absolute inset-0 rounded-full animate-ping opacity-60"
                      style={{ backgroundColor: pinColor }}
                    />
                    <div
                      className={`relative w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-lg transition-transform ${
                        isSelected
                          ? 'border-white scale-125 ring-2 ring-[#C5A059]'
                          : 'border-[#121316] hover:scale-110'
                      }`}
                      style={{ backgroundColor: pinColor }}
                    >
                      <span className="text-[9px] font-black text-white">{dino.commonName.charAt(0)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Floating Epoch Summary (Top-Left) */}
        <div className="absolute top-4 left-4 max-w-sm sm:max-w-md bg-[#121417]/95 backdrop-blur-md border border-[#3F3F46] rounded-2xl p-4 shadow-2xl z-20 pointer-events-auto">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="text-[10px] font-mono font-bold tracking-widest text-[#F59E0B] uppercase">
              {activePeriod.toUpperCase()} PERIOD • {Math.round(renderedMa)} MA
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-[#27272A] text-[#FDE68A] border border-[#52525B]">
              {prevEpoch.stageName}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-display font-bold text-[#FFFFFF]">
            {activeEpochName}
          </h2>
          <p className="text-xs text-[#F59E0B] font-serif italic mt-0.5">
            "{prevEpoch.tagline}"
          </p>

          <p className="text-[11px] text-[#E4E4E7] mt-2 line-clamp-3 leading-relaxed">
            {prevEpoch.tectonicSummary}
          </p>

          <div className="flex flex-wrap items-center gap-1.5 mt-2.5 pt-2 border-t border-[#27272A]">
            <span className="text-[10px] font-mono text-[#D1D5DB] uppercase">Supercontinents:</span>
            {prevEpoch.supercontinents.map((sc, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded text-[10px] bg-[#27272A] text-[#F4F4F5] border border-[#52525B]"
              >
                {sc}
              </span>
            ))}
          </div>
        </div>

        {/* Paleoclimate Telemetry HUD (Bottom-Left) */}
        {showClimateTelemetry && (
          <div className="hidden sm:block absolute bottom-24 left-4 bg-[#121417]/95 backdrop-blur-md border border-[#3F3F46] rounded-xl p-3 shadow-xl z-20 pointer-events-auto text-xs space-y-2">
            <div className="flex items-center gap-2 border-b border-[#27272A] pb-1.5">
              <Thermometer className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="text-[10px] font-mono uppercase font-bold text-[#F59E0B] tracking-wider">
                Paleoclimate Telemetry ({Math.round(renderedMa)} Ma)
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px]">
              <div>
                <span className="text-[#D1D5DB] text-[10px] block">Mean Global Temp:</span>
                <span className="font-bold text-[#FFFFFF]">{interpolatedClimate.meanTempC}°C</span>
                <span className="text-[9px] text-[#FBBF24] ml-1">
                  ({interpolatedClimate.meanTempC > 15 ? `+${interpolatedClimate.meanTempC - 15}°C vs modern` : 'Cool'})
                </span>
              </div>

              <div>
                <span className="text-[#D1D5DB] text-[10px] block">Atmospheric O₂:</span>
                <span className="font-bold text-[#FFFFFF]">{interpolatedClimate.oxygenPercent}%</span>
                <span className="text-[9px] text-[#E4E4E7] ml-1">(Modern: 21%)</span>
              </div>

              <div>
                <span className="text-[#D1D5DB] text-[10px] block">Atmospheric CO₂:</span>
                <span className="font-bold text-[#FFFFFF]">{interpolatedClimate.co2Ppm} ppm</span>
                <span className="text-[9px] text-[#F87171] ml-1">(Greenhouse)</span>
              </div>

              <div>
                <span className="text-[#D1D5DB] text-[10px] block">Sea Level:</span>
                <span className="font-bold text-[#FFFFFF]">
                  {interpolatedClimate.seaLevelRelativeM > 0
                    ? `+${interpolatedClimate.seaLevelRelativeM}m`
                    : `${interpolatedClimate.seaLevelRelativeM}m`}
                </span>
                <span className="text-[9px] text-[#E4E4E7] ml-1">vs modern</span>
              </div>
            </div>
          </div>
        )}

        {/* =====================================================================
            SELECTED DINOSAUR ENCYCLOPEDIA SIDEBAR / CARD (50-Species Database)
           ===================================================================== */}
        {selectedDino && (
          <div className="absolute top-4 right-4 w-80 sm:w-96 max-h-[90%] overflow-y-auto bg-[#101117]/95 backdrop-blur-lg border border-[#C5A059]/40 rounded-2xl p-5 shadow-2xl z-30 transition-all space-y-4">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getDietColor(selectedDino.diet) }}
                />
                <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-[#C5A059]">
                  {selectedDino.classification} • {selectedDino.diet}
                </span>
              </div>
              <button
                onClick={() => setSelectedDino(null)}
                className="text-[#8E8B82] hover:text-[#F2E7D5] p-1 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Title, Binomial, Meaning */}
            <div className="flex gap-4 items-center">
              <img
                src={PORTRAIT_MAP[selectedDino.id] || selectedDino.thumbnail}
                alt={selectedDino.name}
                referrerPolicy="no-referrer"
                className="w-20 h-20 rounded-xl object-cover border border-[#C5A059]/40 shadow-md shrink-0 bg-black/40"
              />
              <div>
                <h3 className="text-lg font-sans font-bold text-[#F2E7D5] leading-tight">
                  {selectedDino.name}
                </h3>
                <div className="text-xs text-[#DFBE7B] font-sans italic mt-0.5">
                  "{selectedDino.commonName}" — Meaning: {selectedDino.meaning}
                </div>
                <div className="inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-mono bg-[#1E202B] text-[#C5A059] border border-[#2D2F3E]">
                  {selectedDino.epoch}
                </div>
              </div>
            </div>

            {/* Brief Educational Explanation & Key Traits */}
            <div className="bg-[#151620] p-3.5 rounded-xl border border-[#262836] space-y-1.5">
              <span className="text-[10px] font-mono uppercase font-bold text-[#C5A059] flex items-center gap-1.5">
                <BookOpen className="w-3 h-3" />
                Key Traits & Paleontological Significance:
              </span>
              <p className="text-xs text-[#F2E7D5] leading-relaxed">
                {selectedDino.briefExplanation}
              </p>
            </div>

            {/* Coordinates & Fossil Discovery Location */}
            <div className="bg-[#151620] p-3 rounded-xl border border-[#262836] space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#8E8B82] text-[10px] uppercase font-bold tracking-wider">
                  Ancient Paleolatitude:
                </span>
                <span className="font-mono text-[#F2E7D5] font-semibold">
                  {selectedDino.paleoCoords[0] > 0 ? `${selectedDino.paleoCoords[0]}°N` : `${Math.abs(selectedDino.paleoCoords[0])}°S`},{' '}
                  {selectedDino.paleoCoords[1] > 0 ? `${selectedDino.paleoCoords[1]}°E` : `${Math.abs(selectedDino.paleoCoords[1])}°W`}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E8B82] text-[10px] uppercase font-bold tracking-wider">
                  Paleocontinent:
                </span>
                <span className="text-[#DFBE7B] font-semibold text-right">
                  {selectedDino.paleoContinent}
                </span>
              </div>
              <div className="flex items-center justify-between pt-1 border-t border-[#222430]">
                <span className="text-[#8E8B82] text-[10px] uppercase font-bold tracking-wider flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-[#C5A059]" />
                  Fossil Discovery Site:
                </span>
                <span className="text-[#F2E7D5] text-right font-medium">
                  {selectedDino.fossilLocation.placeName} ({selectedDino.fossilLocation.country})
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E8B82] text-[10px] uppercase font-bold tracking-wider">
                  Discovery Coordinates:
                </span>
                <span className="text-[#C5A059] font-mono text-[11px] text-right">
                  {selectedDino.fossilLocation.lat.toFixed(2)}°, {selectedDino.fossilLocation.lng.toFixed(2)}°
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#8E8B82] text-[10px] uppercase font-bold tracking-wider">
                  Rock Formation:
                </span>
                <span className="text-[#DFBE7B] font-mono text-[11px] text-right">
                  {selectedDino.fossilLocation.formation}
                </span>
              </div>
            </div>

            {/* Physical Dimensions */}
            <div className="grid grid-cols-3 gap-2 text-xs">
              <div className="bg-[#151620] p-2 rounded-lg border border-[#262836]">
                <span className="text-[10px] text-[#8E8B82] block">Length</span>
                <span className="font-bold text-[#F2E7D5]">{selectedDino.lengthM}m</span>
              </div>
              <div className="bg-[#151620] p-2 rounded-lg border border-[#262836]">
                <span className="text-[10px] text-[#8E8B82] block">Height</span>
                <span className="font-bold text-[#F2E7D5]">{selectedDino.heightM}m</span>
              </div>
              <div className="bg-[#151620] p-2 rounded-lg border border-[#262836]">
                <span className="text-[10px] text-[#8E8B82] block">Mass</span>
                <span className="font-bold text-[#F2E7D5]">
                  {selectedDino.massKg >= 1000
                    ? `${(selectedDino.massKg / 1000).toFixed(1)}t`
                    : `${selectedDino.massKg}kg`}
                </span>
              </div>
            </div>

            {/* Orbit / Focus Button */}
            <button
              onClick={() => flyCameraToDinosaur(selectedDino)}
              className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#DFBE7B] text-black font-bold text-xs flex items-center justify-center gap-1.5 hover:opacity-95 shadow-md cursor-pointer transition-all"
            >
              <Compass className="w-3.5 h-3.5" />
              Fly Camera to Ancient Fossil Coordinates
            </button>

            {onSelectDinosaur && (
              <button
                onClick={() => {
                  const match = DINOSAURS_DATA.find(d => d.id === selectedDino.id || d.name.toLowerCase() === selectedDino.name.toLowerCase());
                  if (match) onSelectDinosaur(match);
                }}
                className="w-full py-2 px-3 rounded-xl bg-[#1A1B28] hover:bg-[#252636] border border-[#C5A059]/40 text-[#DFBE7B] font-bold text-xs flex items-center justify-center gap-1.5 shadow-md cursor-pointer transition-all"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" />
                Examine in 50-Species Encyclopedia
              </button>
            )}
          </div>
        )}
      </div>

      {/* =========================================================================
          BOTTOM CONTROL DECK: TIMELINE SCRUBBER & GSAP DRIFT
         ========================================================================= */}
      <div className="bg-[#0C0D12] border-t border-[#22232A] p-4 sm:p-5 z-20 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="px-4 py-2 rounded-xl bg-[#C5A059] hover:bg-[#DFBE7B] text-black font-bold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
              {isPlaying ? 'Pause Drift' : 'Play Drift Animation'}
            </button>

            <div className="flex items-center bg-[#15161E] rounded-xl border border-[#282936] p-1 text-xs">
              {[0.5, 1, 2, 4].map((spd) => (
                <button
                  key={spd}
                  onClick={() => setPlaybackSpeed(spd)}
                  className={`px-2.5 py-1 rounded-lg font-mono transition-all cursor-pointer ${
                    playbackSpeed === spd
                      ? 'bg-[#C5A059] text-black font-bold'
                      : 'text-[#8E8B82] hover:text-[#F2E7D5]'
                  }`}
                >
                  {spd}x
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setIsPlaying(false);
                applyAgeWithGSAP(250, 1.2);
              }}
              className="p-2 rounded-xl bg-[#15161E] border border-[#282936] text-[#A19B8F] hover:text-[#F2E7D5] hover:border-[#C5A059] transition-all cursor-pointer"
              title="Reset to 250 Ma (Early Triassic)"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Epoch Milestone Jump Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-[10px] font-mono uppercase text-[#8E8B82] mr-1 hidden sm:inline">
              Key Epochs (GSAP Drift):
            </span>
            {PALEO_EPOCHS.map((epoch) => {
              const isActive = Math.abs(renderedMa - epoch.ageMa) <= 6;
              return (
                <button
                  key={epoch.id}
                  onClick={() => {
                    setIsPlaying(false);
                    applyAgeWithGSAP(epoch.ageMa, 1.4);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#C5A059] text-black font-bold shadow-md ring-1 ring-white/50'
                      : 'bg-[#15161E] border border-[#262834] text-[#A19B8F] hover:text-[#F2E7D5] hover:border-[#3D3F50]'
                  }`}
                >
                  {epoch.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Timeline Slider with Smooth GSAP Interpolation */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="font-mono font-bold text-[#F2E7D5] text-sm">
                {Math.round(renderedMa)} Million Years Ago (Ma)
              </span>
              <span className="text-[#C5A059] font-mono text-xs">
                — {activePeriod} ({prevEpoch.stageName})
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-[#8E8B82]">
              <span className={activePeriod === 'Triassic' ? 'text-[#10B981] font-bold' : ''}>
                TRIASSIC (252–201 Ma)
              </span>
              <span>•</span>
              <span className={activePeriod === 'Jurassic' ? 'text-[#3B82F6] font-bold' : ''}>
                JURASSIC (201–145 Ma)
              </span>
              <span>•</span>
              <span className={activePeriod === 'Cretaceous' ? 'text-[#F59E0B] font-bold' : ''}>
                CRETACEOUS (145–66 Ma)
              </span>
            </div>
          </div>

          <div className="relative flex items-center">
            <input
              type="range"
              min="66"
              max="250"
              step="1"
              value={316 - targetMa}
              onChange={(e) => {
                const inverted = parseInt(e.target.value, 10);
                const newMa = 316 - inverted;
                applyAgeWithGSAP(newMa, 0.5);
              }}
              className="w-full h-2.5 bg-[#1B1D26] rounded-lg appearance-none cursor-pointer accent-[#C5A059] border border-[#2E3040]"
            />
          </div>

          <div className="flex justify-between text-[10px] font-mono text-[#CBD5E1] px-1">
            <span>250 Ma (Pangaea)</span>
            <span>220 Ma (Dino Dawn)</span>
            <span>190 Ma (Laurasia/Gondwana)</span>
            <span>150 Ma (Morrison Giants)</span>
            <span>120 Ma (Atlantic Opens)</span>
            <span>75 Ma (Western Interior Seaway)</span>
            <span>66 Ma (K-Pg Impact)</span>
          </div>
        </div>

        {/* Filter Controls Bar: Clade, Diet, Search */}
        <div className="pt-2 border-t border-[#22232A] flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 text-[#8E8B82] mr-1">
              <Filter className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-[10px] font-mono uppercase font-bold">50-Species Filter:</span>
            </div>

            <select
              value={selectedClade}
              onChange={(e) => setSelectedClade(e.target.value)}
              className="bg-[#15161E] border border-[#282936] rounded-lg px-2.5 py-1.5 text-[#F2E7D5] focus:outline-none focus:border-[#C5A059] cursor-pointer"
            >
              <option value="All">All Clades</option>
              <option value="Theropoda">Theropods (Carnivores)</option>
              <option value="Sauropoda">Sauropods (Long-Necks)</option>
              <option value="Thyreophora">Thyreophorans (Armored/Plates)</option>
              <option value="Marginocephalia">Marginocephalians (Ceratopsians/Domes)</option>
              <option value="Ornithopoda">Ornithopods (Duck-bills)</option>
              <option value="Titanosauria">Titanosaurs (Super-Giants)</option>
            </select>

            <select
              value={selectedDiet}
              onChange={(e) => setSelectedDiet(e.target.value)}
              className="bg-[#15161E] border border-[#282936] rounded-lg px-2.5 py-1.5 text-[#F2E7D5] focus:outline-none focus:border-[#C5A059] cursor-pointer"
            >
              <option value="All">All Diets</option>
              <option value="Carnivore">Carnivores</option>
              <option value="Herbivore">Herbivores</option>
              <option value="Omnivore">Omnivores</option>
              <option value="Piscivore">Piscivores</option>
            </select>

            <button
              onClick={() => setStrictTemporalWindow(!strictTemporalWindow)}
              className={`px-2.5 py-1.5 rounded-lg border flex items-center gap-1 transition-all cursor-pointer ${
                strictTemporalWindow
                  ? 'bg-[#C5A059]/20 border-[#C5A059] text-[#C5A059] font-semibold'
                  : 'bg-[#15161E] border-[#282936] text-[#8E8B82]'
              }`}
            >
              <Check className={`w-3 h-3 ${strictTemporalWindow ? 'opacity-100' : 'opacity-30'}`} />
              Strict Time Window (±12 Ma)
            </button>

            <span className="text-[11px] font-mono text-[#C5A059] px-2 py-1 bg-[#191A24] rounded-lg border border-[#2C2E3C]">
              {visibleDinosaurs.length} of 50 species active at {Math.round(renderedMa)} Ma
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-[#8E8B82] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search 50 dinosaurs, sites, formations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-[#15161E] border border-[#3F3F46] rounded-lg pl-8 pr-3 py-1.5 text-xs text-[#FFFFFF] placeholder-[#CBD5E1] focus:outline-none focus:border-[#F59E0B] w-64 sm:w-72"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
