/**
 * Pure Web Audio API Indian classical ambient soundscape generator.
 * - Zero external audio dependencies (instant loading, never fails offline)
 * - Soft Tanpura harmonic drone (Sa - Pa - Sa)
 * - Gentle Bansuri / Sitar-inspired Raag Yaman pentatonic notes
 * - Authentic shimmering Indian bronze Temple Bell (Ghanta) chime
 */

class IndianAmbientAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneGain: GainNode | null = null;
  private melodyTimer: number | null = null;
  private isPlaying = false;
  private isMuted = true;
  private droneOscs: OscillatorNode[] = [];

  private ensureContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Authentic Indian temple bell (Ghanta) with layered bronze inharmonic partials.
   */
  public playTempleBell(volume = 0.24): void {
    try {
      const ctx = this.ensureContext();
      const now = ctx.currentTime;

      const bellBus = ctx.createGain();
      bellBus.gain.setValueAtTime(volume, now);
      bellBus.connect(ctx.destination);

      // Bronze temple bell harmonic ratios
      const baseFreq = 528; // Peaceful auspicious tone
      const partials = [
        { ratio: 1.0, amp: 0.45, decay: 4.2 },
        { ratio: 2.0, amp: 0.24, decay: 3.1 },
        { ratio: 2.76, amp: 0.16, decay: 2.2 },
        { ratio: 4.07, amp: 0.1, decay: 1.4 },
        { ratio: 5.42, amp: 0.05, decay: 0.9 },
      ];

      partials.forEach((p, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = idx === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(baseFreq * p.ratio, now);
        // Gentle shimmer vibrato
        osc.frequency.exponentialRampToValueAtTime(baseFreq * p.ratio * 0.9985, now + p.decay);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(p.amp, now + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

        osc.connect(gain);
        gain.connect(bellBus);
        osc.start(now);
        osc.stop(now + p.decay + 0.08);
      });
    } catch {
      // Ignore Web Audio blocks before user gesture
    }
  }

  public startAmbient(): void {
    const ctx = this.ensureContext();
    if (!this.masterGain) return;

    if (!this.isPlaying) {
      this.isPlaying = true;
      this.startTanpuraDrone(ctx);
      this.scheduleMelody();
    }

    this.isMuted = false;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 1.8);
  }

  public mute(): void {
    if (!this.ctx || !this.masterGain) return;
    this.isMuted = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.8);
  }

  public toggle(): boolean {
    if (!this.isPlaying || this.isMuted) {
      this.startAmbient();
      return true;
    }
    this.mute();
    return false;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying && !this.isMuted;
  }

  private startTanpuraDrone(ctx: AudioContext): void {
    if (!this.masterGain) return;
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.14;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 620;
    filter.Q.value = 1.4;

    this.droneGain.connect(filter);
    filter.connect(this.masterGain);

    // Classic Indian Tanpura tuning around C#3 / Sa-Pa-Sa
    const droneNotes = [
      { freq: 138.59, type: 'sawtooth' as OscillatorType, gain: 0.25, detune: -3 }, // Sa low
      { freq: 138.59, type: 'sine' as OscillatorType, gain: 0.36, detune: 2 },      // Sa warm
      { freq: 207.65, type: 'triangle' as OscillatorType, gain: 0.18, detune: 1.5 }, // Pa
      { freq: 277.18, type: 'sine' as OscillatorType, gain: 0.22, detune: -1.5 },   // Sa mid
    ];

    droneNotes.forEach((n) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = n.type;
      osc.frequency.value = n.freq;
      osc.detune.value = n.detune;
      g.gain.value = n.gain;

      // Subtle breathing LFO
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 0.14 + Math.random() * 0.08;
      lfoGain.gain.value = n.gain * 0.25;
      lfo.connect(lfoGain);
      lfoGain.connect(g.gain);
      lfo.start();

      osc.connect(g);
      g.connect(this.droneGain!);
      osc.start();
      this.droneOscs.push(osc, lfo);
    });
  }

  private scheduleMelody(): void {
    // Raag Bhupali / auspicious pentatonic frequencies (Sa Re Ga Pa Dha Sa')
    const scale = [277.18, 311.13, 349.23, 415.3, 466.16, 554.37, 622.25, 698.46];
    let stepIdx = 0;
    const motif = [0, 1, 2, 3, 2, 4, 3, 5, 4, 2, 1, 0];

    const playNextNote = () => {
      if (!this.isPlaying) return;
      if (!this.isMuted && this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        const freq = scale[motif[stepIdx % motif.length]];
        stepIdx += 1;

        // Soft Bansuri flute-like tone
        const osc = this.ctx.createOscillator();
        const overtone = this.ctx.createOscillator();
        const noteGain = this.ctx.createGain();
        const lp = this.ctx.createBiquadFilter();

        osc.type = 'sine';
        overtone.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        overtone.frequency.setValueAtTime(freq * 2, now);

        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(1200, now);

        const duration = 2.6 + Math.random() * 1.4;
        noteGain.gain.setValueAtTime(0.0001, now);
        noteGain.gain.linearRampToValueAtTime(0.11, now + 0.55);
        noteGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

        const ovGain = this.ctx.createGain();
        ovGain.gain.value = 0.08;

        osc.connect(lp);
        overtone.connect(ovGain);
        ovGain.connect(lp);
        lp.connect(noteGain);
        noteGain.connect(this.masterGain);

        osc.start(now);
        overtone.start(now);
        osc.stop(now + duration + 0.1);
        overtone.stop(now + duration + 0.1);
      }

      const nextDelay = 2400 + Math.random() * 1800;
      this.melodyTimer = window.setTimeout(playNextNote, nextDelay);
    };

    this.melodyTimer = window.setTimeout(playNextNote, 900);
  }

  public dispose(): void {
    if (this.melodyTimer !== null) {
      window.clearTimeout(this.melodyTimer);
      this.melodyTimer = null;
    }
    this.droneOscs.forEach((o) => {
      try {
        o.stop();
      } catch {
        // noop
      }
    });
    this.droneOscs = [];
    this.isPlaying = false;
  }
}

export const indianAudio = new IndianAmbientAudio();
