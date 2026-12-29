import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  SkipForward, 
  SkipBack, 
  Volume2, 
  VolumeX, 
  ChevronDown, 
  ChevronUp,
  Radio,
  Clock,
  RotateCw
} from 'lucide-react';
import { audioEngine, SOUNDTRACK_TRACKS } from '../utils/prehistoricAudioEngine';

export const AudioPlayerWidget: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(audioEngine.getState().isPlaying);
  const [currentTrackId, setCurrentTrackId] = useState(audioEngine.getState().currentTrackId);
  const [volume, setVolume] = useState(audioEngine.getState().volume);
  const [isMuted, setIsMuted] = useState(audioEngine.getState().isMuted);
  const [isExpanded, setIsExpanded] = useState(false);
  const [autoRotate, setAutoRotate] = useState(audioEngine.getState().autoRotateEnabled);
  const [remainingSecs, setRemainingSecs] = useState(audioEngine.getState().remainingSecs);
  const [visData, setVisData] = useState<number[]>([0.1, 0.2, 0.15, 0.3, 0.25, 0.2, 0.1, 0.05]);

  const animRef = useRef<number | null>(null);

  useEffect(() => {
    // Subscribe to audio engine state changes
    const unsubscribe = audioEngine.subscribe(() => {
      const state = audioEngine.getState();
      setIsPlaying(state.isPlaying);
      setCurrentTrackId(state.currentTrackId);
      setVolume(state.volume);
      setIsMuted(state.isMuted);
      setAutoRotate(state.autoRotateEnabled);
      setRemainingSecs(state.remainingSecs);
    });

    // Frequency visualizer frame loop & periodic countdown update
    const updateVisualizer = () => {
      const state = audioEngine.getState();
      if (state.isPlaying) {
        setVisData(audioEngine.getVisualizerData());
        setRemainingSecs(state.remainingSecs);
      } else {
        // Flat bars when idle
        setVisData([0.05, 0.08, 0.05, 0.07, 0.05, 0.06, 0.04, 0.03]);
      }
      animRef.current = requestAnimationFrame(updateVisualizer);
    };
    updateVisualizer();

    return () => {
      unsubscribe();
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, []);

  const currentTrack = SOUNDTRACK_TRACKS.find((t) => t.id === currentTrackId) || SOUNDTRACK_TRACKS[0];

  const formatRemainingTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleTogglePlay = () => {
    audioEngine.togglePlay();
  };

  const handleNextTrack = () => {
    audioEngine.nextTrack();
  };

  const handlePrevTrack = () => {
    audioEngine.prevTrack();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    audioEngine.setVolume(val);
  };

  const handleToggleMute = () => {
    audioEngine.toggleMute();
  };

  const handleToggleAutoRotate = () => {
    audioEngine.toggleAutoRotate();
  };

  const handleSelectTrack = (trackId: string) => {
    audioEngine.setTrack(trackId);
    if (!isPlaying) {
      audioEngine.play().catch(console.error);
    }
  };

  return (
    <div className="relative">
      {/* Mini Player Bar in Header or Floating Dock */}
      <div className="flex items-center gap-2 sm:gap-2.5 bg-[#151518]/90 border border-[#2A2A2E] hover:border-[#C5A059]/60 backdrop-blur-md px-2.5 sm:px-3 py-1.5 rounded-full shadow-lg transition-all">
        {/* Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className={`w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer shadow-md ${
            isPlaying
              ? 'bg-[#C5A059] text-black font-bold'
              : 'bg-[#222228] hover:bg-[#C5A059]/20 text-[#DFBE7B] border border-[#C5A059]/40'
          }`}
          title={isPlaying ? 'Pause Prehistoric Soundtrack' : 'Play Prehistoric & Jurassic Soundtrack'}
        >
          {isPlaying ? (
            <Pause className="w-3.5 h-3.5 fill-current" />
          ) : (
            <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
          )}
        </button>

        {/* Animated EQ Bars - Hidden on mobile screens to prevent overflow */}
        <div 
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden sm:flex items-end gap-0.5 h-4.5 cursor-pointer px-1 py-0.5" 
          title="Click to expand Mesozoic soundtrack studio"
        >
          {visData.map((val, i) => (
            <span
              key={i}
              className={`w-1 rounded-t transition-all duration-75 ${
                isPlaying ? 'bg-gradient-to-t from-[#C5A059] to-[#F2E7D5]' : 'bg-[#3A3A42]'
              }`}
              style={{
                height: `${Math.max(15, Math.min(100, val * 100))}%`,
              }}
            />
          ))}
        </div>

        {/* Track Title Snippet & 5m rotation tag - Hidden on mobile, full on tablet+ */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="hidden sm:flex text-left items-center gap-1.5 cursor-pointer max-w-[125px] sm:max-w-[170px]"
          title="Open Jurassic Soundtrack Suite"
        >
          <div className="truncate">
            <div className="text-[11px] font-serif font-bold text-[#F2E7D5] truncate leading-tight">
              {currentTrack.title}
            </div>
            <div className="text-[9px] font-mono text-[#A19B8F] truncate uppercase tracking-wider flex items-center gap-1">
              <span>{isPlaying ? '5m Auto-Cycle' : 'Soundtrack'}</span>
              {isPlaying && autoRotate && (
                <span className="text-[#C5A059]">({formatRemainingTime(remainingSecs)})</span>
              )}
            </div>
          </div>
          {isExpanded ? (
            <ChevronUp className="w-3.5 h-3.5 text-[#A19B8F] flex-shrink-0" />
          ) : (
            <ChevronDown className="w-3.5 h-3.5 text-[#A19B8F] flex-shrink-0" />
          )}
        </button>

        {/* Quick Mute Toggle */}
        <button
          onClick={handleToggleMute}
          className="hidden md:block text-[#A19B8F] hover:text-[#F2E7D5] p-1 cursor-pointer transition-colors"
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted || volume === 0 ? (
            <VolumeX className="w-3.5 h-3.5 text-red-400" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Expanded Track Panel Dropdown */}
      {isExpanded && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 rounded-2xl bg-[#121216]/98 border border-[#2A2A2E] shadow-2xl backdrop-blur-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#2A2A2E]/60 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-[#C5A059]/15 border border-[#C5A059]/40 flex items-center justify-center text-[#C5A059]">
                <Radio className="w-3.5 h-3.5" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059]">
                  PREHISTORIC SYMPHONIC SUITE
                </span>
                <div className="text-xs font-serif font-bold text-[#F2E7D5]">
                  Jurassic World & Mesozoic Audio Blends
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsExpanded(false)}
              className="text-xs text-[#A19B8F] hover:text-[#F2E7D5] p-1 cursor-pointer"
            >
              ✕
            </button>
          </div>

          {/* Currently Playing Card */}
          <div className="p-3 rounded-xl bg-[#1A1A22] border border-[#C5A059]/30 mb-3 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-[#C5A059]/20 text-[#DFBE7B] font-bold">
                {currentTrack.composerStyle}
              </span>
              <span className="text-[10px] font-mono text-[#A19B8F]">
                {currentTrack.tempo} BPM
              </span>
            </div>
            <div className="font-serif font-bold text-sm text-[#F2E7D5]">
              {currentTrack.title}
            </div>
            <p className="text-[11px] text-[#A19B8F] leading-relaxed">
              {currentTrack.description}
            </p>
          </div>

          {/* 5-minute Auto-Rotation Status & Toggle */}
          <div className="flex items-center justify-between bg-[#16161D] px-3 py-2 rounded-xl border border-[#2A2A2E] mb-3 text-xs">
            <div className="flex items-center gap-2 text-[#A19B8F]">
              <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
              <span className="text-[11px]">Next track change:</span>
              <span className="font-mono font-bold text-[#F2E7D5]">
                {autoRotate ? formatRemainingTime(remainingSecs) : 'Paused'}
              </span>
            </div>
            <button
              onClick={handleToggleAutoRotate}
              className={`text-[10px] font-mono px-2 py-0.5 rounded border transition-colors cursor-pointer ${
                autoRotate
                  ? 'bg-[#C5A059]/20 text-[#DFBE7B] border-[#C5A059]/40'
                  : 'bg-[#22222A] text-[#A19B8F] border-[#2A2A2E]'
              }`}
            >
              {autoRotate ? 'Every 5 min (On)' : 'Cycle Disabled'}
            </button>
          </div>

          {/* Playback Controls (Previous, Play/Pause, Next) */}
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevTrack}
                className="p-2 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A32] text-[#F2E7D5] border border-[#2A2A2E] transition-colors cursor-pointer"
                title="Previous Track"
              >
                <SkipBack className="w-4 h-4" />
              </button>
              <button
                onClick={handleTogglePlay}
                className="px-4 py-2 rounded-lg bg-gradient-to-r from-[#C5A059] to-[#DFBE7B] hover:brightness-110 text-black font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    Pause Music
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Play Symphony
                  </>
                )}
              </button>
              <button
                onClick={handleNextTrack}
                className="p-2 rounded-lg bg-[#1E1E24] hover:bg-[#2A2A32] text-[#F2E7D5] border border-[#2A2A2E] transition-colors cursor-pointer"
                title="Next Track"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>

            {/* Volume control */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleMute}
                className="text-[#A19B8F] hover:text-[#F2E7D5] cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-18 accent-[#C5A059] cursor-pointer h-1.5 bg-[#2A2A2E] rounded-lg"
              />
            </div>
          </div>

          {/* Track List */}
          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-[#A19B8F] tracking-wider mb-1 flex items-center justify-between">
              <span>Select Soundtrack Theme:</span>
              <span className="text-[#C5A059] text-[9px] flex items-center gap-1">
                <RotateCw className="w-2.5 h-2.5" /> Rotates every 5 min
              </span>
            </div>
            {SOUNDTRACK_TRACKS.map((t) => {
              const isSelected = t.id === currentTrackId;
              return (
                <button
                  key={t.id}
                  onClick={() => handleSelectTrack(t.id)}
                  className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    isSelected
                      ? 'bg-[#1E1E26] border-[#C5A059] text-[#F2E7D5]'
                      : 'bg-[#15151A] hover:bg-[#1A1A20] border-[#2A2A2E] text-[#A19B8F] hover:text-[#F2E7D5]'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-serif font-bold flex items-center gap-1.5">
                      {isSelected && isPlaying && (
                        <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-pulse" />
                      )}
                      {t.title}
                    </div>
                    <div className="text-[10px] text-[#A19B8F]">
                      {t.theme}
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#C5A059]">
                    {t.tempo} BPM
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 pt-2.5 border-t border-[#2A2A2E]/60 text-[10px] text-[#A19B8F] text-center font-sans">
            Procedural Web Audio • Cycles every 5 minutes • Zero external network lag
          </div>
        </div>
      )}
    </div>
  );
};
