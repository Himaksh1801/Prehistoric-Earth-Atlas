// Complete Museum-Grade Prehistoric Audio Engine & Soundscape Synthesizer
// Features "Hunt in the Fern Forests" (Cinematic driving timpani pulses, staccato cellos,
// and brass stabs) along with "Isla Nublar: Jurassic Theme" and Mesozoic soundscapes.

export interface SoundtrackTrack {
  id: string;
  title: string;
  era: string;
  durationSecs: number;
  mood: string;
  description: string;
  bpm: number;
  baseFreq: number;
  composerStyle: string;
  tempo: string;
  theme: string;
}

export const SOUNDTRACK_TRACKS: SoundtrackTrack[] = [
  {
    id: 'the-hunt-in-fern',
    title: 'Hunt in the Fern Forests',
    era: 'Late Cretaceous (68 Ma)',
    durationSecs: 300,
    mood: 'Cinematic, Driving Action, Relentless Chase',
    description: 'Cinematic driving timpani pulses, aggressive staccato cellos, and brass stabs echoing through prehistoric fern forests.',
    bpm: 116,
    baseFreq: 73.42,
    composerStyle: 'Cinematic Action Orchestra & Percussion',
    tempo: '116 BPM (Allegro Marcato)',
    theme: 'Apex Predator Pursuit Through Cretaceous Fern Canopy',
  },
  {
    id: 'isla-nublar-theme',
    title: 'Isla Nublar: Jurassic Theme',
    era: 'Late Jurassic Sanctuary (152 Ma)',
    durationSecs: 300,
    mood: 'Majestic, Heroic, Wonder & Awe',
    description: 'The legendary soaring Jurassic fanfare with warm French horn lead, sweeping orchestral brass & string chords, and thunderous timpani swells.',
    bpm: 64,
    baseFreq: 58,
    composerStyle: 'Symphonic Jurassic Brass & Orchestral Fanfare',
    tempo: '64 BPM (Majestuoso)',
    theme: 'Arrival at Isla Nublar & Great Sauropod Reveal',
  },
  {
    id: 'jurassic-majesty',
    title: 'Jurassic Majesty & Great Floodplains',
    era: 'Late Jurassic (150 Ma)',
    durationSecs: 300,
    mood: 'Colossal, Reverent, Pastoral',
    description: 'Sweeping resonant string harmonies and pastoral high flutes depicting colossal Morrison sauropods grazing across fertile alluvial plains.',
    bpm: 52,
    baseFreq: 55,
    composerStyle: 'Pastoral Mesozoic Symphony',
    tempo: '52 BPM (Colossal Andante)',
    theme: 'Vast Alluvial Floodplain Migration',
  },
  {
    id: 'triassic-dawn',
    title: 'Dawn of Pangaea',
    era: 'Late Triassic (220 Ma)',
    durationSecs: 300,
    mood: 'Arid, Mysterious, Primordial',
    description: 'Dry desert wind murmurs, hollow bone percussions, frame drums, and early archosaur hunting calls across the supercontinent basin.',
    bpm: 74,
    baseFreq: 62,
    composerStyle: 'Arid Supercontinent Percussion & Reed Flute',
    tempo: '74 BPM (Primordial Moderato)',
    theme: 'Panthalassa Shorelines and Red Sandstone Basins',
  },
  {
    id: 'cretaceous-twilight',
    title: 'Maastrichtian Twilight',
    era: 'End Cretaceous (66 Ma)',
    durationSecs: 300,
    mood: 'Ethereal, Melancholic, Starry Twilight',
    description: 'Somber cello adagio and crystalline celestial chimes echoing over Deccan volcanic rumbles in the twilight of the non-avian dinosaurs.',
    bpm: 48,
    baseFreq: 50,
    composerStyle: 'Chamber Strings & Crystalline Chimes',
    tempo: '48 BPM (Largo Elegiaco)',
    theme: 'Twilight of the Non-Avian Dinosaurs and Cretaceous Horizon',
  },
];

export interface AudioEngineState {
  isPlaying: boolean;
  currentTrackId: string;
  volume: number;
  isMuted: boolean;
  autoRotateEnabled: boolean;
  remainingSecs: number;
  isDucked: boolean;
}

// Frequency table for standard chromatic pitches
const N: Record<string, number> = {
  // Octaves 1 & 2 (Bass, Celli, Timpani)
  A1: 55.00, Bb1: 58.27, B1: 61.74,
  C2: 65.41, Db2: 69.30, D2: 73.42, Eb2: 77.78, E2: 82.41, F2: 87.31, Fs2: 92.50, G2: 98.00, Ab2: 103.83, A2: 110.00, Bb2: 116.54, B2: 123.47,
  // Octave 3 (Mid-brass, Tenor strings)
  C3: 130.81, Db3: 138.59, D3: 146.83, Eb3: 155.56, E3: 164.81, F3: 174.61, Fs3: 185.00, G3: 196.00, Ab3: 207.65, A3: 220.00, Bb3: 233.08, B3: 246.94,
  // Octave 4 (French horns, Violins, Flutes)
  C4: 261.63, Db4: 277.18, D4: 293.66, Eb4: 311.13, E4: 329.63, F4: 349.23, Fs4: 369.99, G4: 392.00, Ab4: 415.30, A4: 440.00, Bb4: 466.16, B4: 493.88,
  // Octave 5 (High horns, Piccolo, Chimes)
  C5: 523.25, D5: 587.33, Eb5: 622.25, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, Bb5: 932.33, C6: 1046.50
};

class PrehistoricAudioEngine {
  private ctx: AudioContext | null = null;
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private masterVolume: number = 0.55;
  private isDucked: boolean = false;
  private autoRotateEnabled: boolean = true;
  private currentTrackIndex: number = 0;
  private remainingSecs: number = 300;

  private masterGain: GainNode | null = null;
  private duckGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;

  // Background atmosphere (fern forest breeze / canopy rustle)
  private ambientNoiseNode: AudioBufferSourceNode | null = null;
  private ambientFilter: BiquadFilterNode | null = null;
  private ambientGain: GainNode | null = null;

  // Music sequencer state
  private schedulerTimer: number | null = null;
  private countdownTimer: number | null = null;
  private nextStepTime: number = 0;
  private currentStep: number = 0;
  private totalStepsInPattern: number = 32;

  private listeners: Set<() => void> = new Set();

  constructor() {
    this.currentTrackIndex = 0; // Default: 'the-hunt-in-fern' ("Hunt in the Fern Forests")
  }

  public subscribe(callback: () => void): () => void {
    this.listeners.add(callback);
    return () => this.listeners.delete(callback);
  }

  private notify() {
    this.listeners.forEach((cb) => {
      try { cb(); } catch (e) { console.error(e); }
    });
  }

  public getState(): AudioEngineState {
    return {
      isPlaying: this.isPlaying,
      currentTrackId: SOUNDTRACK_TRACKS[this.currentTrackIndex]?.id || 'the-hunt-in-fern',
      volume: this.masterVolume,
      isMuted: this.isMuted,
      autoRotateEnabled: this.autoRotateEnabled,
      remainingSecs: this.remainingSecs,
      isDucked: this.isDucked,
    };
  }

  public init() {
    if (this.ctx) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume, this.ctx.currentTime);

      // Duck Gain
      this.duckGain = this.ctx.createGain();
      this.duckGain.gain.setValueAtTime(this.isDucked ? 0.35 : 1.0, this.ctx.currentTime);

      // Analyser for real-time visualizer
      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.duckGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
    } catch (e) {
      console.warn('Web Audio API unavailable', e);
    }
  }

  public async play(): Promise<void> {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      await this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.startActiveTrack();
    this.startCountdown();
    this.notify();
  }

  public playTrack() {
    this.play().catch(console.warn);
  }

  public pause(): void {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.stopActiveTrack();
    if (this.countdownTimer) {
      clearInterval(this.countdownTimer);
      this.countdownTimer = null;
    }
    this.notify();
  }

  public pauseTrack() {
    this.pause();
  }

  public togglePlay(): void {
    if (this.isPlaying) {
      this.pause();
    } else {
      this.play().catch(console.warn);
    }
  }

  // ===========================================================================
  // AMBIENT PREHISTORIC CANOPY BACKGROUND (Fern rustling & wind)
  // ===========================================================================
  private startAmbientCanopy(trackId: string) {
    if (!this.ctx || !this.duckGain) return;
    const now = this.ctx.currentTime;

    const bufferSize = this.ctx.sampleRate * 3;
    const noiseBuffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.04;
      b6 = white * 0.115926;
    }

    this.ambientNoiseNode = this.ctx.createBufferSource();
    this.ambientNoiseNode.buffer = noiseBuffer;
    this.ambientNoiseNode.loop = true;

    this.ambientFilter = this.ctx.createBiquadFilter();
    this.ambientFilter.type = 'bandpass';
    this.ambientFilter.frequency.setValueAtTime(trackId === 'the-hunt-in-fern' ? 380 : 440, now);
    this.ambientFilter.Q.setValueAtTime(2.0, now);

    this.ambientGain = this.ctx.createGain();
    const targetGain = trackId === 'the-hunt-in-fern' ? 0.08 : 0.06;
    this.ambientGain.gain.setValueAtTime(0.001, now);
    this.ambientGain.gain.exponentialRampToValueAtTime(targetGain, now + 1.5);

    this.ambientNoiseNode.connect(this.ambientFilter);
    this.ambientFilter.connect(this.ambientGain);
    this.ambientGain.connect(this.duckGain);
    this.ambientNoiseNode.start(now);
  }

  // ===========================================================================
  // INSTRUMENT VOICES FOR "HUNT IN THE FERN FORESTS"
  // (Cinematic driving timpani pulses, staccato cellos, and brass stabs)
  // ===========================================================================

  // 1. DRIVING TIMPANI PULSES
  private playDrivingTimpani(startTime: number, isAccent: boolean = false, isGhost: boolean = false) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    // A. Pitched Kettle Drum Resonance (Sine pitch drop)
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const startFreq = isAccent ? 96 : 82;
    const endFreq = isAccent ? 44 : 48;
    osc.frequency.setValueAtTime(startFreq, startTime);
    osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + 0.14);

    const gain = ctx.createGain();
    const vel = isAccent ? 0.42 : isGhost ? 0.15 : 0.28;
    gain.gain.setValueAtTime(vel, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + (isAccent ? 0.38 : 0.22));

    osc.connect(gain);
    gain.connect(this.duckGain);
    osc.start(startTime);
    osc.stop(startTime + 0.4);

    // B. Mallet Impact Transient (Filtered noise punch)
    if (!isGhost) {
      const noise = ctx.createBufferSource();
      const buf = ctx.createBuffer(1, ctx.sampleRate * 0.05, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * 0.8;
      noise.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(isAccent ? 900 : 600, startTime);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(isAccent ? 0.25 : 0.12, startTime);
      nGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.04);

      noise.connect(filter);
      filter.connect(nGain);
      nGain.connect(this.duckGain);
      noise.start(startTime);
    }
  }

  // 2. STACCATO CELLOS (Aggressive low string ostinato with biting rosin attack)
  private playStaccatoCello(freq: number, startTime: number, velocity: number = 0.26) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    // Dual detuned saw/triangle for rich woody string body
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.004, startTime); // +7 cents thickness

    // Aggressive Rosin Bow Bite Filter Envelope (1800Hz -> 340Hz in 65ms)
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1800, startTime);
    filter.frequency.exponentialRampToValueAtTime(320, startTime + 0.07);
    filter.Q.setValueAtTime(3.2, startTime);

    // Snappy Spiccato/Staccato Volume Envelope (5ms attack, 85ms decay)
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.09);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(this.duckGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + 0.12);
    osc2.stop(startTime + 0.12);
  }

  // 3. CINEMATIC ORCHESTRAL BRASS STABS
  private playBrassStabs(notes: number[], startTime: number, duration: number = 0.18, velocity: number = 0.32) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    notes.forEach((freq) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, startTime);
      osc2.frequency.setValueAtTime(freq * 1.006, startTime); // +10 cents detune for brass horn punch

      // Dramatic Brass Formant Filter (2200Hz punch down to 700Hz)
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(2400, startTime);
      filter.frequency.exponentialRampToValueAtTime(650, startTime + duration);
      filter.Q.setValueAtTime(2.6, startTime);

      const gain = ctx.createGain();
      const perVoiceVel = velocity / (notes.length * 0.65);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(perVoiceVel, startTime + 0.015);
      gain.gain.setValueAtTime(perVoiceVel * 0.85, startTime + duration * 0.7);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.08);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(gain);
      gain.connect(this.duckGain!);

      osc1.start(startTime);
      osc2.start(startTime);
      osc1.stop(startTime + duration + 0.1);
      osc2.stop(startTime + duration + 0.1);
    });
  }

  // ===========================================================================
  // INSTRUMENT VOICES FOR "ISLA NUBLAR: JURASSIC THEME" & OTHER TRACKS
  // ===========================================================================

  // Soaring French Horn / Brass Section (for Isla Nublar Jurassic Theme)
  private playBrassVoice(freq: number, startTime: number, duration: number, velocity: number = 0.28) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'triangle';
    osc1.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.003, startTime);

    const vibrato = ctx.createOscillator();
    const vibratoGain = ctx.createGain();
    vibrato.frequency.setValueAtTime(5.2, startTime);
    vibratoGain.gain.setValueAtTime(0, startTime);
    vibratoGain.gain.setValueAtTime(0, startTime + 0.2);
    vibratoGain.gain.linearRampToValueAtTime(freq * 0.012, startTime + duration);
    vibrato.connect(vibratoGain);
    vibratoGain.connect(osc1.frequency);
    vibratoGain.connect(osc2.frequency);
    vibrato.start(startTime);
    vibrato.stop(startTime + duration + 0.35);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(500, startTime);
    filter.frequency.exponentialRampToValueAtTime(1400, startTime + 0.12);
    filter.frequency.exponentialRampToValueAtTime(900, startTime + duration);
    filter.Q.setValueAtTime(2.4, startTime);

    const voiceGain = ctx.createGain();
    const att = 0.08;
    const rel = 0.25;
    voiceGain.gain.setValueAtTime(0.0001, startTime);
    voiceGain.gain.linearRampToValueAtTime(velocity, startTime + att);
    voiceGain.gain.setValueAtTime(velocity * 0.85, startTime + duration - 0.05);
    voiceGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + rel);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(voiceGain);
    voiceGain.connect(this.duckGain);

    osc1.start(startTime);
    osc2.start(startTime);
    osc1.stop(startTime + duration + rel + 0.05);
    osc2.stop(startTime + duration + rel + 0.05);
  }

  // Symphonic Strings Chord
  private playStringChord(notes: number[], startTime: number, duration: number, velocity: number = 0.06) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(freq, startTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(750, startTime);

      const gain = ctx.createGain();
      const perVoiceVel = velocity / (notes.length * 0.7);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(perVoiceVel, startTime + 0.3 + idx * 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.4);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.duckGain!);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.45);
    });
  }

  // Timpani Swell
  private playTimpaniSwell(startTime: number, baseNote: number = N.Bb1) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseNote * 1.5, startTime);
    osc.frequency.exponentialRampToValueAtTime(baseNote, startTime + 0.45);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.001, startTime);
    gain.gain.linearRampToValueAtTime(0.32, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.8);

    osc.connect(gain);
    gain.connect(this.duckGain);
    osc.start(startTime);
    osc.stop(startTime + 0.85);
  }

  // Flute voice
  private playFluteVoice(freq: number, startTime: number, duration: number, velocity: number = 0.2) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.2);

    osc.connect(gain);
    gain.connect(this.duckGain);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.25);
  }

  // Bass notes
  private playBassNote(freq: number, startTime: number, duration: number, velocity: number = 0.24) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(220, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(velocity, startTime + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration + 0.15);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.duckGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.2);
  }

  // Celestial Chime
  private playChime(freq: number, startTime: number) {
    if (!this.ctx || !this.duckGain) return;
    const ctx = this.ctx;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.12, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + 1.2);

    osc.connect(gain);
    gain.connect(this.duckGain);
    osc.start(startTime);
    osc.stop(startTime + 1.25);
  }

  // ===========================================================================
  // STEP SEQUENCER SCHEDULER (Sample-Accurate Lookahead)
  // ===========================================================================
  private startActiveTrack() {
    this.stopActiveTrack();
    if (!this.ctx) return;

    const track = SOUNDTRACK_TRACKS[this.currentTrackIndex] || SOUNDTRACK_TRACKS[0];
    this.startAmbientCanopy(track.id);

    this.currentStep = 0;
    this.nextStepTime = this.ctx.currentTime + 0.08;
    this.totalStepsInPattern = track.id === 'isla-nublar-theme' ? 64 : 32;

    this.schedulerTimer = window.setInterval(() => {
      this.scheduleTick();
    }, 35);
  }

  private scheduleTick() {
    if (!this.ctx || !this.isPlaying) return;
    const track = SOUNDTRACK_TRACKS[this.currentTrackIndex] || SOUNDTRACK_TRACKS[0];
    const secondsPerBeat = 60.0 / track.bpm;
    const stepDuration = secondsPerBeat / 4.0; // 16th notes
    const lookAhead = 0.15;

    while (this.nextStepTime < this.ctx.currentTime + lookAhead) {
      this.dispatchStep(track.id, this.currentStep, this.nextStepTime, stepDuration);
      this.nextStepTime += stepDuration;
      this.currentStep = (this.currentStep + 1) % this.totalStepsInPattern;
    }
  }

  private dispatchStep(trackId: string, step: number, time: number, stepDuration: number) {
    switch (trackId) {
      case 'the-hunt-in-fern':
        this.stepHuntInFernForests(step, time, stepDuration);
        break;
      case 'isla-nublar-theme':
        this.stepIslaNublarTheme(step, time, stepDuration);
        break;
      case 'jurassic-majesty':
        this.stepJurassicMajesty(step, time, stepDuration);
        break;
      case 'triassic-dawn':
        this.stepTriassicDawn(step, time, stepDuration);
        break;
      case 'cretaceous-twilight':
        this.stepCretaceousTwilight(step, time, stepDuration);
        break;
      default:
        this.stepHuntInFernForests(step, time, stepDuration);
    }
  }

  // ---------------------------------------------------------------------------
  // TRACK 1: "HUNT IN THE FERN FORESTS"
  // (Cinematic driving timpani pulses, staccato cellos, and brass stabs)
  // ---------------------------------------------------------------------------
  private stepHuntInFernForests(step: number, time: number, _stepDur: number) {
    // 32-step loop at 116 BPM (Two 4/4 bars of 16th-note driving chase)

    // 1. CINEMATIC DRIVING TIMPANI PULSES
    // Downbeat accents, driving syncopations, and double-roll transitions
    if (step === 0) {
      this.playDrivingTimpani(time, true, false); // Heavy Bar 1 Accent
    } else if (step === 3) {
      this.playDrivingTimpani(time, false, true); // Ghost gallop
    } else if (step === 6) {
      this.playDrivingTimpani(time, true, false); // Heavy syncopation
    } else if (step === 8) {
      this.playDrivingTimpani(time, false, false); // Beat 3 strike
    } else if (step === 10) {
      this.playDrivingTimpani(time, false, false);
    } else if (step === 12) {
      this.playDrivingTimpani(time, true, false);
    } else if (step === 14 || step === 15) {
      this.playDrivingTimpani(time, false, true); // Double roll into Bar 2
    } else if (step === 16) {
      this.playDrivingTimpani(time, true, false); // Heavy Bar 2 Accent
    } else if (step === 19) {
      this.playDrivingTimpani(time, false, true);
    } else if (step === 22) {
      this.playDrivingTimpani(time, true, false);
    } else if (step === 24) {
      this.playDrivingTimpani(time, false, false);
    } else if (step === 28) {
      this.playDrivingTimpani(time, true, false);
    } else if (step === 30 || step === 31) {
      this.playDrivingTimpani(time, true, false); // Climax double crash!
    }

    // 2. STACCATO CELLOS (Aggressive driving 16th-note ostinato in D Minor)
    const celloNotes: Record<number, number> = {
      // Bar 1: Driving predator chase
      0:  N.D2,
      1:  N.D2,
      2:  N.D2,
      3:  N.F2,
      4:  N.D2,
      5:  N.D2,
      6:  N.G2,
      7:  N.F2,
      8:  N.D2,
      9:  N.D2,
      10: N.D2,
      11: N.A2,
      12: N.G2,
      13: N.F2,
      14: N.E2,
      15: N.D2,
      // Bar 2: Harmonic escalation and tritone tension
      16: N.D2,
      17: N.D2,
      18: N.D2,
      19: N.Bb2,
      20: N.A2,
      21: N.G2,
      22: N.F2,
      23: N.G2,
      24: N.Ab2, // Menacing tritone tension
      25: N.G2,
      26: N.F2,
      27: N.Eb2,
      28: N.D2,
      29: N.Db2,
      30: N.D2,
      31: N.E2,
    };

    if (celloNotes[step] !== undefined) {
      const isAccentedCello = step === 0 || step === 6 || step === 16 || step === 22 || step === 24;
      this.playStaccatoCello(celloNotes[step], time, isAccentedCello ? 0.32 : 0.22);
    }

    // 3. CINEMATIC ORCHESTRAL BRASS STABS
    // Dramatic, biting chordal stabs piercing through the cello ostinato
    if (step === 0) {
      // Dm Power Stab
      this.playBrassStabs([N.D3, N.F3, N.A3, N.D4], time, 0.22, 0.36);
    } else if (step === 6) {
      // Syncopated Dm Stab
      this.playBrassStabs([N.D3, N.F3, N.A3], time, 0.16, 0.32);
    } else if (step === 10) {
      // F Major Stab
      this.playBrassStabs([N.F3, N.A3, N.C4], time, 0.16, 0.30);
    } else if (step === 14) {
      // A7aug Tension Stab
      this.playBrassStabs([N.A3, N.Db4, N.E4, N.G4], time, 0.20, 0.35);
    } else if (step === 16) {
      // Bar 2 Crash: Low Dm Stab
      this.playBrassStabs([N.D2, N.A2, N.D3, N.F3], time, 0.24, 0.38);
    } else if (step === 22) {
      // Bb Major Brass Stab
      this.playBrassStabs([N.Bb2, N.D3, N.F3, N.Bb3], time, 0.18, 0.34);
    } else if (step === 26) {
      // Gm Brass Stab
      this.playBrassStabs([N.G2, N.Bb2, N.D3, N.G3], time, 0.18, 0.34);
    } else if (step === 30) {
      // Explosive Diminished Eb/C# Stabbing Climax
      this.playBrassStabs([N.Eb3, N.G3, N.Db4, N.Eb4], time, 0.25, 0.40);
    }
  }

  // ---------------------------------------------------------------------------
  // TRACK 2: "ISLA NUBLAR: JURASSIC THEME"
  // ---------------------------------------------------------------------------
  private stepIslaNublarTheme(step: number, time: number, stepDur: number) {
    if (step === 0 || step === 32) {
      this.playTimpaniSwell(time, N.Bb1);
    }
    if (step === 16 || step === 48) {
      this.playTimpaniSwell(time, N.F2);
    }

    // Orchestral String Choir Harmonies
    if (step === 0) {
      this.playStringChord([N.Bb2, N.D3, N.F3, N.Bb3], time, 8 * stepDur, 0.08);
    }
    if (step === 8) {
      this.playStringChord([N.A2, N.C3, N.F3, N.A3], time, 8 * stepDur, 0.08);
    }
    if (step === 16) {
      this.playStringChord([N.G2, N.Bb2, N.D3, N.G3], time, 8 * stepDur, 0.08);
    }
    if (step === 24) {
      this.playStringChord([N.Eb2, N.G3, N.Bb3, N.Eb4], time, 8 * stepDur, 0.08);
    }
    if (step === 32) {
      this.playStringChord([N.Bb2, N.F3, N.Bb3, N.D4], time, 8 * stepDur, 0.09);
    }
    if (step === 40) {
      this.playStringChord([N.A2, N.F3, N.C4, N.F4], time, 8 * stepDur, 0.09);
    }
    if (step === 48) {
      this.playStringChord([N.Eb2, N.G3, N.Bb3, N.Eb4], time, 8 * stepDur, 0.09);
    }
    if (step === 56) {
      this.playStringChord([N.F2, N.C3, N.F3, N.A3], time, 8 * stepDur, 0.09);
    }

    // French Horn & Brass Fanfare Melody
    const hornMap: Record<number, { freq: number; durSteps: number; vel?: number }> = {
      0:  { freq: N.Bb3, durSteps: 4, vel: 0.30 },
      4:  { freq: N.A3,  durSteps: 2, vel: 0.26 },
      6:  { freq: N.Bb3, durSteps: 4, vel: 0.30 },
      10: { freq: N.C4,  durSteps: 4, vel: 0.32 },
      16: { freq: N.D4,  durSteps: 4, vel: 0.34 },
      20: { freq: N.Eb4, durSteps: 4, vel: 0.34 },
      24: { freq: N.D4,  durSteps: 7, vel: 0.32 },
      32: { freq: N.Bb4, durSteps: 4, vel: 0.35 },
      36: { freq: N.A4,  durSteps: 2, vel: 0.28 },
      38: { freq: N.Bb4, durSteps: 4, vel: 0.35 },
      42: { freq: N.C5,  durSteps: 4, vel: 0.36 },
      48: { freq: N.D5,  durSteps: 4, vel: 0.38 },
      52: { freq: N.Eb5, durSteps: 4, vel: 0.38 },
      56: { freq: N.D5,  durSteps: 4, vel: 0.34 },
      60: { freq: N.Bb4, durSteps: 4, vel: 0.32 },
    };

    if (hornMap[step]) {
      const note = hornMap[step];
      this.playBrassVoice(note.freq, time, note.durSteps * stepDur, note.vel || 0.30);
    }
  }

  // ---------------------------------------------------------------------------
  // TRACK 3: JURASSIC MAJESTY
  // ---------------------------------------------------------------------------
  private stepJurassicMajesty(step: number, time: number, stepDur: number) {
    if (step === 0) {
      this.playStringChord([N.C2, N.G2, N.E3, N.G3], time, 16 * stepDur, 0.08);
    }
    if (step === 16) {
      this.playStringChord([N.F2, N.A2, N.C3, N.E4], time, 16 * stepDur, 0.08);
    }

    const fluteMap: Record<number, { freq: number; durSteps: number }> = {
      0:  { freq: N.E4, durSteps: 4 },
      4:  { freq: N.G4, durSteps: 4 },
      8:  { freq: N.C5, durSteps: 6 },
      14: { freq: N.B4, durSteps: 2 },
      16: { freq: N.A4, durSteps: 4 },
      20: { freq: N.G4, durSteps: 4 },
      24: { freq: N.E4, durSteps: 8 },
    };

    if (fluteMap[step]) {
      this.playFluteVoice(fluteMap[step].freq, time, fluteMap[step].durSteps * stepDur, 0.18);
    }
  }

  // ---------------------------------------------------------------------------
  // TRACK 4: DAWN OF PANGAEA
  // ---------------------------------------------------------------------------
  private stepTriassicDawn(step: number, time: number, stepDur: number) {
    if (step === 0) {
      this.playBassNote(N.E2, time, 14 * stepDur, 0.22);
    }
    if (step === 16) {
      this.playBassNote(N.G2, time, 14 * stepDur, 0.22);
    }

    const reedMap: Record<number, { freq: number; durSteps: number }> = {
      0:  { freq: N.E4, durSteps: 4 },
      4:  { freq: N.F4, durSteps: 4 },
      8:  { freq: N.G4, durSteps: 4 },
      12: { freq: N.B4, durSteps: 4 },
      16: { freq: N.A4, durSteps: 4 },
      20: { freq: N.F4, durSteps: 4 },
      24: { freq: N.E4, durSteps: 8 },
    };

    if (reedMap[step]) {
      this.playFluteVoice(reedMap[step].freq, time, reedMap[step].durSteps * stepDur, 0.2);
    }
  }

  // ---------------------------------------------------------------------------
  // TRACK 5: MAASTRICHTIAN TWILIGHT
  // ---------------------------------------------------------------------------
  private stepCretaceousTwilight(step: number, time: number, stepDur: number) {
    if (step === 0) {
      this.playStringChord([N.G2, N.D3, N.Bb3, N.D4], time, 16 * stepDur, 0.08);
      this.playChime(N.D5, time);
    }
    if (step === 16) {
      this.playStringChord([N.Eb2, N.Bb2, N.Eb3, N.G3], time, 16 * stepDur, 0.08);
      this.playChime(N.Bb4, time);
    }

    const celloMap: Record<number, { freq: number; durSteps: number }> = {
      0:  { freq: N.G3,  durSteps: 6 },
      6:  { freq: N.F3,  durSteps: 4 },
      10: { freq: N.Eb3, durSteps: 6 },
      16: { freq: N.D3,  durSteps: 6 },
      22: { freq: N.C3,  durSteps: 4 },
      26: { freq: N.Bb2, durSteps: 6 },
    };

    if (celloMap[step]) {
      this.playBassNote(celloMap[step].freq, time, celloMap[step].durSteps * stepDur, 0.22);
    }
  }

  private stopActiveTrack() {
    if (this.schedulerTimer) {
      clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    const now = this.ctx ? this.ctx.currentTime : 0;
    if (this.ambientNoiseNode) {
      try { this.ambientNoiseNode.stop(now); } catch (_) {}
      this.ambientNoiseNode = null;
    }
  }

  private startCountdown() {
    if (this.countdownTimer) clearInterval(this.countdownTimer);
    this.countdownTimer = window.setInterval(() => {
      this.remainingSecs -= 1;
      if (this.remainingSecs <= 0) {
        if (this.autoRotateEnabled) {
          this.nextTrack();
        } else {
          this.remainingSecs = SOUNDTRACK_TRACKS[this.currentTrackIndex]?.durationSecs || 300;
        }
      }
      this.notify();
    }, 1000);
  }

  public nextTrack() {
    this.currentTrackIndex = (this.currentTrackIndex + 1) % SOUNDTRACK_TRACKS.length;
    this.remainingSecs = SOUNDTRACK_TRACKS[this.currentTrackIndex]?.durationSecs || 300;
    if (this.isPlaying) {
      this.startActiveTrack();
    }
    this.notify();
  }

  public prevTrack() {
    this.currentTrackIndex = (this.currentTrackIndex - 1 + SOUNDTRACK_TRACKS.length) % SOUNDTRACK_TRACKS.length;
    this.remainingSecs = SOUNDTRACK_TRACKS[this.currentTrackIndex]?.durationSecs || 300;
    if (this.isPlaying) {
      this.startActiveTrack();
    }
    this.notify();
  }

  public setTrack(trackId: string) {
    const idx = SOUNDTRACK_TRACKS.findIndex((t) => t.id === trackId);
    if (idx !== -1) {
      this.currentTrackIndex = idx;
      this.remainingSecs = SOUNDTRACK_TRACKS[idx].durationSecs;
      if (this.isPlaying) {
        this.startActiveTrack();
      }
      this.notify();
    }
  }

  public setVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.masterVolume, this.ctx.currentTime, 0.05);
    }
    this.notify();
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    if (this.masterGain && this.ctx) {
      const target = this.isMuted ? 0 : this.masterVolume;
      this.masterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.05);
    }
    this.notify();
    return this.isMuted;
  }

  public toggleAutoRotate(): boolean {
    this.autoRotateEnabled = !this.autoRotateEnabled;
    this.notify();
    return this.autoRotateEnabled;
  }

  public setDucked(ducked: boolean) {
    this.isDucked = ducked;
    if (this.duckGain && this.ctx) {
      const targetGain = ducked ? 0.35 : 1.0;
      this.duckGain.gain.setTargetAtTime(targetGain, this.ctx.currentTime, 0.25);
    }
    this.notify();
  }

  public getVisualizerData(): number[] {
    if (!this.analyser || !this.isPlaying) {
      return [0.05, 0.08, 0.05, 0.07, 0.05, 0.06, 0.04, 0.03];
    }
    const dataArray = new Uint8Array(8);
    this.analyser.getByteFrequencyData(dataArray);
    return Array.from(dataArray).map((val) => Math.max(0.04, val / 255));
  }

  public setupAutoplay() {
    const handleFirstClick = () => {
      this.play().catch(() => {});
      window.removeEventListener('click', handleFirstClick);
    };
    window.addEventListener('click', handleFirstClick, { once: true });
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getVolume(): number {
    return this.masterVolume;
  }
}

export const audioEngine = new PrehistoricAudioEngine();
export const prehistoricAudio = audioEngine;
