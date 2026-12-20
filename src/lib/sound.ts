/**
 * Procedural Web Audio API Cinematic Luxury Exhibition Score.
 * Synthesizes an evolving concert-hall soundtrack:
 * - Warm stereo detuned string-pad chords (Dm9 -> Bbmaj7 -> Fmaj7 -> C6add9 -> Am9 -> Gm9)
 * - Soft cello bass pedal tones with slow breathing low-pass filter
 * - Stereo damped ping-pong hall reverb bus for glass-celesta & concert harp arpeggios
 * - Tactile chimes for ring touch, micro-zoom, box reveal, and scene transitions
 * Zero external MP3s, zero 404s, respects browser autoplay rules (starts muted).
 */

const CHORD_PROGRESSION = [
  // Dm9
  [73.42, 146.83, 220.0, 261.63, 329.63, 349.23],
  // Bbmaj7
  [58.27, 116.54, 174.61, 220.0, 261.63, 293.66],
  // Fmaj7
  [87.31, 174.61, 220.0, 261.63, 329.63, 392.0],
  // C6add9
  [65.41, 130.81, 196.0, 220.0, 293.66, 329.63],
  // Am9
  [55.0, 110.0, 164.81, 196.0, 246.94, 261.63],
  // Gm9
  [49.0, 98.0, 146.83, 174.61, 220.0, 233.08],
];

const HARP_ARPEGGIOS = [
  [293.66, 349.23, 440.0, 523.25, 659.25, 880.0],
  [233.08, 293.66, 349.23, 440.0, 587.33, 698.46],
  [261.63, 329.63, 392.0, 440.0, 523.25, 659.25],
  [261.63, 293.66, 392.0, 440.0, 523.25, 783.99],
  [220.0, 261.63, 329.63, 392.0, 493.88, 659.25],
  [196.0, 233.08, 293.66, 349.23, 440.0, 587.33],
];

class ExhibitionSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padGain: GainNode | null = null;
  private padFilter: BiquadFilterNode | null = null;
  private reverbInput: GainNode | null = null;
  private chordTimer: number | null = null;
  private arpTimer: number | null = null;
  private chordIndex = 0;
  private arpStep = 0;
  private activePadNodes: OscillatorNode[] = [];
  private enabled = false;
  private lastTouchChime = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    return this.ctx;
  }

  private buildAudioGraph(ctx: AudioContext): void {
    if (this.masterGain) return;

    this.masterGain = ctx.createGain();
    this.masterGain.gain.value = 0.0001;
    this.masterGain.connect(ctx.destination);

    // Warm breathing low-pass filter for string pad & bass
    this.padFilter = ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.value = 780;
    this.padFilter.Q.value = 0.7;

    // Gentle LFO breathing across the filter cutoff for living warmth
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.08;
    lfoGain.gain.value = 210;
    lfo.connect(lfoGain);
    lfoGain.connect(this.padFilter.frequency);
    lfo.start();

    this.padGain = ctx.createGain();
    this.padGain.gain.value = 0.68;
    this.padFilter.connect(this.padGain);
    this.padGain.connect(this.masterGain);

    // Stereo damped atrium delay/reverb shimmer bus
    this.reverbInput = ctx.createGain();
    this.reverbInput.gain.value = 0.55;

    const delayL = ctx.createDelay(1.5);
    const delayR = ctx.createDelay(1.5);
    delayL.delayTime.value = 0.42;
    delayR.delayTime.value = 0.57;

    const fbL = ctx.createGain();
    const fbR = ctx.createGain();
    fbL.gain.value = 0.46;
    fbR.gain.value = 0.44;

    const dampL = ctx.createBiquadFilter();
    const dampR = ctx.createBiquadFilter();
    dampL.type = 'lowpass';
    dampR.type = 'lowpass';
    dampL.frequency.value = 1850;
    dampR.frequency.value = 1650;

    const panL = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    const panR = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
    if (panL && panR) {
      panL.pan.value = -0.52;
      panR.pan.value = 0.52;
    }

    this.reverbInput.connect(delayL);
    this.reverbInput.connect(delayR);

    delayL.connect(dampL);
    dampL.connect(fbL);
    fbL.connect(delayR);

    delayR.connect(dampR);
    dampR.connect(fbR);
    fbR.connect(delayL);

    if (panL && panR) {
      dampL.connect(panL);
      dampR.connect(panR);
      panL.connect(this.masterGain);
      panR.connect(this.masterGain);
    } else {
      dampL.connect(this.masterGain);
      dampR.connect(this.masterGain);
    }

    // Subtle send from pad into reverb for lush hall tail
    const padSend = ctx.createGain();
    padSend.gain.value = 0.25;
    this.padGain.connect(padSend);
    padSend.connect(this.reverbInput);
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  public toggle(): boolean {
    if (this.enabled) {
      this.mute();
      return false;
    }
    this.unmute();
    return true;
  }

  private playWarmChord(freqs: number[]): void {
    const ctx = this.ctx;
    if (!ctx || !this.padFilter || !this.enabled) return;

    const now = ctx.currentTime;
    const duration = 8.4;

    freqs.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      if (idx === 0) {
        // Warm deep cello bass drone
        osc.type = 'sine';
      } else if (idx === 1) {
        osc.type = 'triangle';
      } else {
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
      }

      osc.frequency.setValueAtTime(freq, now);
      osc.detune.setValueAtTime((idx % 2 === 0 ? 1 : -1) * (3.5 + idx * 1.1), now);

      const peak = idx === 0 ? 0.14 : idx === 1 ? 0.08 : 0.048;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peak, now + 2.6);
      gain.gain.setValueAtTime(peak * 0.9, now + duration - 2.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      gain.connect(this.padFilter!);
      osc.start(now);
      osc.stop(now + duration + 0.12);
      this.activePadNodes.push(osc);
    });

    if (this.activePadNodes.length > 36) {
      this.activePadNodes = this.activePadNodes.slice(-18);
    }
  }

  private playHarpPluck(freq: number, volume = 0.042, duration = 2.8): void {
    const ctx = this.ctx;
    if (!ctx || !this.masterGain || !this.enabled) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    overtone.type = 'triangle';
    overtone.frequency.setValueAtTime(freq * 2, now);
    overtoneGain.gain.setValueAtTime(0.18, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.01, now + 0.9);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, now);
    filter.frequency.exponentialRampToValueAtTime(900, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.masterGain);
    if (this.reverbInput) {
      gain.connect(this.reverbInput);
    }

    osc.start(now);
    overtone.start(now);
    osc.stop(now + duration + 0.1);
    overtone.stop(now + duration + 0.1);
  }

  private startScoreLoops(): void {
    this.stopScoreLoops();
    const currentIdx = this.chordIndex % CHORD_PROGRESSION.length;
    this.playWarmChord(CHORD_PROGRESSION[currentIdx]);
    this.arpStep = 0;

    this.chordTimer = window.setInterval(() => {
      if (!this.enabled) return;
      this.chordIndex = (this.chordIndex + 1) % CHORD_PROGRESSION.length;
      this.playWarmChord(CHORD_PROGRESSION[this.chordIndex]);
      this.arpStep = 0;
    }, 6800);

    // Expressive concert-harp & glass celesta arpeggio pulse
    this.arpTimer = window.setInterval(() => {
      if (!this.enabled) return;
      const arp = HARP_ARPEGGIOS[this.chordIndex % HARP_ARPEGGIOS.length];
      const pattern = [0, 2, 4, 3, 5, 2, 1, 4];
      const noteIdx = pattern[this.arpStep % pattern.length];
      const freq = arp[noteIdx] * (Math.random() > 0.72 ? 2 : 1);
      this.playHarpPluck(freq, 0.026 + Math.random() * 0.014, 2.9);
      this.arpStep++;
    }, 1150);
  }

  private stopScoreLoops(): void {
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.arpTimer !== null) {
      window.clearInterval(this.arpTimer);
      this.arpTimer = null;
    }
  }

  public unmute(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    this.buildAudioGraph(ctx);
    if (!this.masterGain) return;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.56, now, 0.5);
    this.enabled = true;
    this.startScoreLoops();
    this.playHarpPluck(587.33, 0.036, 2.6);
  }

  public mute(): void {
    this.enabled = false;
    this.stopScoreLoops();
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setTargetAtTime(0.0001, now, 0.35);
  }

  public playChime(freq = 659.25, volume = 0.04, duration = 1.4): void {
    if (!this.enabled) return;
    this.playHarpPluck(freq, volume, duration);
  }

  public playBoxReveal(): void {
    if (!this.enabled) return;
    this.playHarpPluck(440.0, 0.04, 2.4);
    window.setTimeout(() => this.playHarpPluck(587.33, 0.044, 2.4), 190);
    window.setTimeout(() => this.playHarpPluck(880.0, 0.038, 2.6), 410);
    window.setTimeout(() => this.playHarpPluck(1174.66, 0.03, 2.8), 660);
  }

  /** Silky ascending chord when zooming through the velvet box or opening micro-view */
  public playZoomIn(): void {
    if (!this.enabled) return;
    this.playHarpPluck(523.25, 0.032, 1.8);
    window.setTimeout(() => this.playHarpPluck(659.25, 0.03, 1.9), 90);
    window.setTimeout(() => this.playHarpPluck(1046.5, 0.026, 2.3), 185);
  }

  /** Throttled crystalline sparkle note when user touches or rotates the 3D ring */
  public playTouchSparkle(): void {
    if (!this.enabled) return;
    const now = performance.now();
    if (now - this.lastTouchChime < 240) return;
    this.lastTouchChime = now;
    const arp = HARP_ARPEGGIOS[this.chordIndex % HARP_ARPEGGIOS.length];
    const freq = arp[Math.floor(Math.random() * arp.length)] * 2;
    this.playHarpPluck(freq, 0.022, 1.45);
  }

  public playTransition(): void {
    this.playChime(523.25, 0.028, 1.1);
  }

  public playSelect(): void {
    this.playChime(783.99, 0.026, 0.9);
  }
}

export const soundEngine = new ExhibitionSoundEngine();
