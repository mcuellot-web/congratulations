export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  bpm: number;
  stepsPerBar: number;
  totalSteps: number;
  chords: { step: number; freqs: number[]; duration: number }[];
  melody: { step: number; freq: number; duration: number }[];
  bass: { step: number; freq: number; duration: number }[];
}

// Frequencies in Hz
const NOTE = {
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  G3: 196.0,
  Gs3: 207.65,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  Fs4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  G5: 783.99,
  Gs5: 830.61,
  A5: 880.0,
  B5: 987.77,
};

export const CELEBRATION_TRACKS: MusicTrack[] = [
  {
    id: 'marcha-graduacion',
    title: 'Marcha de Graduación',
    subtitle: 'Clásico ceremonial elegante · Re Mayor',
    bpm: 84,
    stepsPerBar: 4,
    totalSteps: 32,
    chords: [
      { step: 0, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5], duration: 3.8 },
      { step: 4, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4], duration: 1.8 },
      { step: 6, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.A4], duration: 1.8 },
      { step: 8, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4], duration: 3.8 },
      { step: 12, freqs: [NOTE.B3, NOTE.D4, NOTE.Fs4, NOTE.A4], duration: 1.8 },
      { step: 14, freqs: [NOTE.E3, NOTE.G3, NOTE.B3, NOTE.E4], duration: 1.8 },
      { step: 16, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.G4], duration: 3.8 },
      { step: 20, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.Fs4], duration: 1.8 },
      { step: 22, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.A4], duration: 1.8 },
      { step: 24, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5], duration: 3.8 },
      { step: 28, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.G4], duration: 1.8 },
      { step: 30, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.A4], duration: 1.8 },
    ],
    bass: [
      { step: 0, freq: NOTE.D3, duration: 3.6 },
      { step: 4, freq: NOTE.G3 / 2, duration: 1.7 },
      { step: 6, freq: NOTE.A3 / 2, duration: 1.7 },
      { step: 8, freq: NOTE.D3, duration: 3.6 },
      { step: 12, freq: NOTE.B3 / 2, duration: 1.7 },
      { step: 14, freq: NOTE.E3, duration: 1.7 },
      { step: 16, freq: NOTE.A3 / 2, duration: 3.6 },
      { step: 20, freq: NOTE.G3 / 2, duration: 1.7 },
      { step: 22, freq: NOTE.A3 / 2, duration: 1.7 },
      { step: 24, freq: NOTE.D3, duration: 3.6 },
      { step: 28, freq: NOTE.G3 / 2, duration: 1.7 },
      { step: 30, freq: NOTE.A3 / 2, duration: 1.7 },
    ],
    melody: [
      { step: 0, freq: NOTE.Fs5, duration: 1.8 },
      { step: 2, freq: NOTE.E5, duration: 0.9 },
      { step: 3, freq: NOTE.Fs5, duration: 0.9 },
      { step: 4, freq: NOTE.G5, duration: 1.9 },
      { step: 6, freq: NOTE.D5, duration: 1.9 },
      { step: 8, freq: NOTE.E5, duration: 1.8 },
      { step: 10, freq: NOTE.D5, duration: 0.9 },
      { step: 11, freq: NOTE.Cs5, duration: 0.9 },
      { step: 12, freq: NOTE.D5, duration: 1.9 },
      { step: 14, freq: NOTE.B4, duration: 1.9 },
      { step: 16, freq: NOTE.Cs5, duration: 1.8 },
      { step: 18, freq: NOTE.D5, duration: 0.9 },
      { step: 19, freq: NOTE.E5, duration: 0.9 },
      { step: 20, freq: NOTE.Fs5, duration: 1.8 },
      { step: 22, freq: NOTE.G5, duration: 0.9 },
      { step: 23, freq: NOTE.A5, duration: 0.9 },
      { step: 24, freq: NOTE.Fs5, duration: 2.6 },
      { step: 27, freq: NOTE.E5, duration: 0.9 },
      { step: 28, freq: NOTE.D5, duration: 1.9 },
      { step: 30, freq: NOTE.E5, duration: 1.9 },
    ],
  },
  {
    id: 'vals-academico',
    title: 'Vals de Gala',
    subtitle: 'Piano cálido y arpa ceremonial · Re Mayor',
    bpm: 96,
    stepsPerBar: 4,
    totalSteps: 16,
    chords: [
      { step: 0, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.Cs5], duration: 3.6 },
      { step: 4, freqs: [NOTE.B3, NOTE.D4, NOTE.Fs4, NOTE.A4], duration: 3.6 },
      { step: 8, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.Fs4], duration: 3.6 },
      { step: 12, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.G4], duration: 3.6 },
    ],
    bass: [
      { step: 0, freq: NOTE.D3, duration: 2.2 },
      { step: 4, freq: NOTE.B3 / 2, duration: 2.2 },
      { step: 8, freq: NOTE.G3, duration: 2.2 },
      { step: 12, freq: NOTE.A3, duration: 2.2 },
    ],
    melody: [
      { step: 0, freq: NOTE.Fs5, duration: 0.9 },
      { step: 1, freq: NOTE.A5, duration: 0.7 },
      { step: 2, freq: NOTE.D5, duration: 1.1 },
      { step: 3, freq: NOTE.E5, duration: 0.7 },
      { step: 4, freq: NOTE.Fs5, duration: 1.2 },
      { step: 6, freq: NOTE.D5, duration: 0.8 },
      { step: 7, freq: NOTE.Cs5, duration: 0.7 },
      { step: 8, freq: NOTE.B4, duration: 1.0 },
      { step: 9, freq: NOTE.D5, duration: 0.7 },
      { step: 10, freq: NOTE.G5, duration: 1.1 },
      { step: 11, freq: NOTE.Fs5, duration: 0.7 },
      { step: 12, freq: NOTE.E5, duration: 1.4 },
      { step: 14, freq: NOTE.Cs5, duration: 0.8 },
      { step: 15, freq: NOTE.E5, duration: 0.7 },
    ],
  },
  {
    id: 'brindis-honor',
    title: 'Brindis de Honor',
    subtitle: 'Armonía luminosa festiva · Sol Mayor',
    bpm: 104,
    stepsPerBar: 4,
    totalSteps: 16,
    chords: [
      { step: 0, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.Fs4], duration: 3.5 },
      { step: 4, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.Cs5], duration: 3.5 },
      { step: 8, freqs: [NOTE.E4, NOTE.G4, NOTE.B4, NOTE.D5], duration: 3.5 },
      { step: 12, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.G4], duration: 3.5 },
    ],
    bass: [
      { step: 0, freq: NOTE.G3, duration: 1.9 },
      { step: 4, freq: NOTE.D3, duration: 1.9 },
      { step: 8, freq: NOTE.E3, duration: 1.9 },
      { step: 12, freq: NOTE.A3, duration: 1.9 },
    ],
    melody: [
      { step: 0, freq: NOTE.G5, duration: 0.8 },
      { step: 1, freq: NOTE.Fs5, duration: 0.6 },
      { step: 2, freq: NOTE.D5, duration: 0.9 },
      { step: 4, freq: NOTE.A5, duration: 0.8 },
      { step: 5, freq: NOTE.Fs5, duration: 0.7 },
      { step: 6, freq: NOTE.D5, duration: 0.9 },
      { step: 8, freq: NOTE.E5, duration: 0.8 },
      { step: 9, freq: NOTE.G5, duration: 0.7 },
      { step: 10, freq: NOTE.B4, duration: 0.9 },
      { step: 12, freq: NOTE.Cs5, duration: 0.8 },
      { step: 13, freq: NOTE.E5, duration: 0.7 },
      { step: 14, freq: NOTE.A5, duration: 1.1 },
    ],
  },
  {
    id: 'nocturno-excelencia',
    title: 'Nocturno de Excelencia',
    subtitle: 'Arpegios cristalinos inspiradores · Do Mayor',
    bpm: 88,
    stepsPerBar: 4,
    totalSteps: 16,
    chords: [
      { step: 0, freqs: [NOTE.C4, NOTE.E4, NOTE.G4, NOTE.B4], duration: 3.8 },
      { step: 4, freqs: [NOTE.A3, NOTE.C4, NOTE.E4, NOTE.G4], duration: 3.8 },
      { step: 8, freqs: [NOTE.F3, NOTE.A3, NOTE.C4, NOTE.E4], duration: 3.8 },
      { step: 12, freqs: [NOTE.G3, NOTE.B3, NOTE.D4, NOTE.F4], duration: 3.8 },
    ],
    bass: [
      { step: 0, freq: NOTE.C3, duration: 3.4 },
      { step: 4, freq: NOTE.A3 / 2, duration: 3.4 },
      { step: 8, freq: NOTE.F3, duration: 3.4 },
      { step: 12, freq: NOTE.G3, duration: 3.4 },
    ],
    melody: [
      { step: 0, freq: NOTE.E5, duration: 1.1 },
      { step: 1, freq: NOTE.G5, duration: 0.8 },
      { step: 2, freq: NOTE.B5, duration: 1.3 },
      { step: 4, freq: NOTE.A5, duration: 1.2 },
      { step: 6, freq: NOTE.E5, duration: 0.9 },
      { step: 7, freq: NOTE.G5, duration: 0.7 },
      { step: 8, freq: NOTE.F5, duration: 1.1 },
      { step: 9, freq: NOTE.A5, duration: 0.8 },
      { step: 10, freq: NOTE.C5, duration: 1.0 },
      { step: 12, freq: NOTE.D5, duration: 1.4 },
      { step: 14, freq: NOTE.G5, duration: 1.2 },
    ],
  },
  {
    id: 'obertura-futuro',
    title: 'Obertura del Futuro',
    subtitle: 'Fanfarria triunfal moderna · La Mayor',
    bpm: 112,
    stepsPerBar: 4,
    totalSteps: 16,
    chords: [
      { step: 0, freqs: [NOTE.A3, NOTE.Cs4, NOTE.E4, NOTE.Gs4], duration: 3.6 },
      { step: 4, freqs: [NOTE.E3, NOTE.Gs3, NOTE.B3, NOTE.D4], duration: 3.6 },
      { step: 8, freqs: [NOTE.Fs3, NOTE.A3, NOTE.Cs4, NOTE.E4], duration: 3.6 },
      { step: 12, freqs: [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.Cs5], duration: 3.6 },
    ],
    bass: [
      { step: 0, freq: NOTE.A3 / 2, duration: 2.0 },
      { step: 2, freq: NOTE.E3, duration: 1.2 },
      { step: 4, freq: NOTE.E3, duration: 2.0 },
      { step: 8, freq: NOTE.Fs3, duration: 2.0 },
      { step: 12, freq: NOTE.D3, duration: 2.0 },
      { step: 14, freq: NOTE.E3, duration: 1.2 },
    ],
    melody: [
      { step: 0, freq: NOTE.A5, duration: 0.7 },
      { step: 1, freq: NOTE.E5, duration: 0.6 },
      { step: 2, freq: NOTE.Cs5, duration: 0.8 },
      { step: 3, freq: NOTE.E5, duration: 0.6 },
      { step: 4, freq: NOTE.Gs5, duration: 1.0 },
      { step: 6, freq: NOTE.E5, duration: 0.7 },
      { step: 8, freq: NOTE.Fs5, duration: 0.9 },
      { step: 9, freq: NOTE.A5, duration: 0.7 },
      { step: 10, freq: NOTE.Cs5, duration: 0.8 },
      { step: 12, freq: NOTE.D5, duration: 0.9 },
      { step: 13, freq: NOTE.Fs5, duration: 0.7 },
      { step: 14, freq: NOTE.A5, duration: 1.2 },
    ],
  },
];

class CelebrationMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private analyser: AnalyserNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private timerId: number | null = null;
  private isPlaying = false;
  private manuallyPaused = false;
  private currentTrackIndex = 0;
  private currentStep = 0;
  private volume = 0.55;
  private isMuted = false;
  private stateListeners = new Set<(playing: boolean, contextRunning: boolean) => void>();

  public subscribe(listener: (playing: boolean, contextRunning: boolean) => void): () => void {
    this.stateListeners.add(listener);
    return () => {
      this.stateListeners.delete(listener);
    };
  }

  private notifyListeners() {
    const running = this.ctx?.state === 'running';
    this.stateListeners.forEach((cb) => cb(this.isPlaying && running, running));
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : this.volume;

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 64;
      this.analyser.smoothingTimeConstant = 0.82;

      this.reverbNode = this.createSoftReverb(this.ctx);

      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);
      if (this.reverbNode) {
        const wetGain = this.ctx.createGain();
        wetGain.gain.value = 0.28;
        this.masterGain.connect(this.reverbNode);
        this.reverbNode.connect(wetGain);
        wetGain.connect(this.analyser);
      }

      this.ctx.onstatechange = () => {
        if (this.ctx?.state === 'running' && !this.manuallyPaused) {
          if (!this.isPlaying) {
            this.start();
          } else {
            this.scheduleStep();
            this.notifyListeners();
          }
        } else {
          this.notifyListeners();
        }
      };
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private createSoftReverb(ctx: AudioContext): ConvolverNode | null {
    try {
      const rate = ctx.sampleRate;
      const length = Math.floor(rate * 1.8);
      const impulse = ctx.createBuffer(2, length, rate);
      for (let channel = 0; channel < 2; channel++) {
        const data = impulse.getChannelData(channel);
        for (let i = 0; i < length; i++) {
          const decay = Math.pow(1 - i / length, 2.4);
          data[i] = (Math.random() * 2 - 1) * decay * 0.5;
        }
      }
      const convolver = ctx.createConvolver();
      convolver.buffer = impulse;
      return convolver;
    } catch {
      return null;
    }
  }

  private playWarmVoice(
    freq: number,
    durationSec: number,
    gainLevel: number,
    type: OscillatorType,
    startTime: number,
    cutoff = 2400,
    attack = 0.03
  ) {
    if (!this.ctx || !this.masterGain) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const env = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(380, cutoff * 0.45),
      startTime + durationSec
    );

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.linearRampToValueAtTime(gainLevel, startTime + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.masterGain);

    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.04);
  }

  private scheduleStep() {
    if (!this.isPlaying || !this.ctx || this.ctx.state !== 'running') return;
    const track = CELEBRATION_TRACKS[this.currentTrackIndex];
    const stepDuration = 60 / track.bpm / 2;
    const now = this.ctx.currentTime + 0.03;

    const matchingChords = track.chords.filter((c) => c.step === this.currentStep);
    matchingChords.forEach((chord) => {
      chord.freqs.forEach((freq, idx) => {
        this.playWarmVoice(
          freq,
          chord.duration * stepDuration,
          0.048,
          'triangle',
          now + idx * 0.025,
          1650,
          0.06
        );
      });
    });

    const bassNotes = track.bass.filter((b) => b.step === this.currentStep);
    bassNotes.forEach((b) => {
      this.playWarmVoice(b.freq, b.duration * stepDuration, 0.11, 'sine', now, 620, 0.04);
    });

    const melodyNotes = track.melody.filter((m) => m.step === this.currentStep);
    melodyNotes.forEach((m) => {
      this.playWarmVoice(m.freq, m.duration * stepDuration * 1.4, 0.085, 'sine', now, 3400, 0.025);
      this.playWarmVoice(
        m.freq * 2,
        m.duration * stepDuration * 0.65,
        0.014,
        'triangle',
        now,
        4000,
        0.02
      );
    });

    this.currentStep = (this.currentStep + 1) % track.totalSteps;
  }

  public tryAutoStart(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    this.manuallyPaused = false;
    if (ctx.state === 'running') {
      this.start();
      return true;
    }
    this.notifyListeners();
    return false;
  }

  public unlockSynchronously(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      // Synchronous resume + silent 1-sample buffer unlock for iOS Safari / WebKit
      void ctx.resume().catch(() => {});
      try {
        const buffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch {
        // Ignore if context is not ready
      }
    }
    if (!this.manuallyPaused && ctx.state === 'running') {
      this.start();
      return true;
    }
    return false;
  }

  public start() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    this.manuallyPaused = false;
    if (this.isPlaying) {
      this.notifyListeners();
      return;
    }
    this.isPlaying = true;
    const track = CELEBRATION_TRACKS[this.currentTrackIndex];
    const intervalMs = ((60 / track.bpm) / 2) * 1000;
    if (ctx.state === 'running') {
      this.scheduleStep();
    }
    this.timerId = window.setInterval(() => {
      this.scheduleStep();
    }, intervalMs);
    this.notifyListeners();
  }

  public pause(manual = true) {
    if (manual) {
      this.manuallyPaused = true;
    }
    this.isPlaying = false;
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
    this.notifyListeners();
  }

  public toggle(): boolean {
    if (this.isPlaying && this.ctx?.state === 'running') {
      this.pause(true);
      return false;
    } else {
      this.manuallyPaused = false;
      this.unlockSynchronously();
      this.start();
      return true;
    }
  }

  public selectTrack(index: number, autoPlay = true) {
    const wasPlaying = this.isPlaying;
    this.pause(false);
    this.currentTrackIndex = (index + CELEBRATION_TRACKS.length) % CELEBRATION_TRACKS.length;
    this.currentStep = 0;
    if (autoPlay || wasPlaying) {
      this.manuallyPaused = false;
      this.unlockSynchronously();
      this.start();
    }
  }

  public setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain && this.ctx && !this.isMuted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.05);
    }
  }

  public getTrackIndex(): number {
    return this.currentTrackIndex;
  }

  public getPlaying(): boolean {
    return this.isPlaying && this.ctx?.state === 'running';
  }

  public getFrequencyBars(count = 6): number[] {
    if (!this.analyser || !this.isPlaying || this.ctx?.state !== 'running') {
      return Array.from({ length: count }, () => 0.15);
    }
    const data = new Uint8Array(this.analyser.frequencyBinCount);
    this.analyser.getByteFrequencyData(data);
    const bars: number[] = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.min(data.length - 1, Math.floor((i * data.length) / (count * 1.6)));
      bars.push(Math.max(0.18, data[idx] / 255));
    }
    return bars;
  }

  public playCelebrationChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime + 0.01;
    const notes = [NOTE.D5, NOTE.Fs5, NOTE.A5, NOTE.D5 * 2];
    notes.forEach((freq, i) => {
      this.playWarmVoice(freq, 0.9, 0.07, 'sine', now + i * 0.08, 4600, 0.02);
    });
  }

  public playFireworkSparkle() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime + 0.01;
    const notes = [NOTE.D5, NOTE.A5, NOTE.Fs5 * 2, NOTE.A5 * 1.5, NOTE.D5 * 2];
    notes.forEach((freq, i) => {
      this.playWarmVoice(freq, 0.75, 0.045, 'triangle', now + i * 0.065, 5200, 0.015);
    });
  }

  public playGrandFinaleFanfare() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime + 0.01;
    const chord = [NOTE.D4, NOTE.Fs4, NOTE.A4, NOTE.D5, NOTE.Fs5, NOTE.A5];
    chord.forEach((freq, i) => {
      this.playWarmVoice(freq, 1.6, 0.05, 'triangle', now + i * 0.05, 5000, 0.02);
    });
  }

  public playGentleChime() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || this.isMuted) return;
    const now = ctx.currentTime + 0.01;
    this.playWarmVoice(NOTE.A5, 0.45, 0.035, 'sine', now, 4200, 0.015);
    this.playWarmVoice(NOTE.D5 * 2, 0.55, 0.028, 'sine', now + 0.06, 4800, 0.015);
  }
}

export const musicEngine = new CelebrationMusicEngine();
