/**
 * Pure Web Audio API Indian classical ambient soundscape generator.
 * Supports both live interactive playback AND recording to a MediaStream
 * for exporting the Gruha Pravesham video invitation with music + temple bells.
 */

export interface AudioHandle {
  stream: MediaStream;
  stop: () => void;
  playBellAt: (delaySeconds: number, volume?: number) => void;
}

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
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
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

  public playTempleBell(volume = 0.24): void {
    try {
      const ctx = this.ensureContext();
      this.scheduleBellOnContext(ctx, ctx.destination, ctx.currentTime, volume);
    } catch {
      // Ignore Web Audio blocks before user gesture
    }
  }

  private scheduleBellOnContext(
    ctx: AudioContext,
    dest: AudioNode,
    startTime: number,
    volume: number
  ): void {
    const bellBus = ctx.createGain();
    bellBus.gain.setValueAtTime(volume, startTime);
    bellBus.connect(dest);

    const baseFreq = 528;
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
      osc.frequency.setValueAtTime(baseFreq * p.ratio, startTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * p.ratio * 0.9985, startTime + p.decay);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(p.amp, startTime + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + p.decay);

      osc.connect(gain);
      gain.connect(bellBus);
      osc.start(startTime);
      osc.stop(startTime + p.decay + 0.08);
    });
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
    this.masterGain.gain.linearRampToValueAtTime(0.32, now + 1.4);
  }

  public mute(): void {
    if (!this.ctx || !this.masterGain) return;
    this.isMuted = true;
    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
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

  /**
   * Creates an isolated Web Audio graph routed into a MediaStream for MP4/WebM export.
   */
  public createRecordingSoundtrack(totalSeconds: number): AudioHandle {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const recCtx = new AudioCtx();
    const dest = recCtx.createMediaStreamDestination();
    const master = recCtx.createGain();
    const start = recCtx.currentTime;

    master.gain.setValueAtTime(0.0001, start);
    master.gain.linearRampToValueAtTime(0.5, start + 1.5);
    master.gain.setValueAtTime(0.5, Math.max(start + 1.6, start + totalSeconds - 2.6));
    master.gain.exponentialRampToValueAtTime(0.0001, start + totalSeconds);
    master.connect(dest);

    const oscs: OscillatorNode[] = [];

    // Tanpura drone
    const droneBus = recCtx.createGain();
    droneBus.gain.value = 0.22;
    const droneLp = recCtx.createBiquadFilter();
    droneLp.type = 'lowpass';
    droneLp.frequency.value = 600;
    droneBus.connect(droneLp);
    droneLp.connect(master);

    const droneNotes = [
      { freq: 138.59, type: 'sawtooth' as OscillatorType, gain: 0.22, detune: -3 },
      { freq: 138.59, type: 'sine' as OscillatorType, gain: 0.34, detune: 2 },
      { freq: 207.65, type: 'triangle' as OscillatorType, gain: 0.18, detune: 1.5 },
      { freq: 277.18, type: 'sine' as OscillatorType, gain: 0.22, detune: -1.5 },
    ];
    droneNotes.forEach((n) => {
      const osc = recCtx.createOscillator();
      const g = recCtx.createGain();
      osc.type = n.type;
      osc.frequency.value = n.freq;
      osc.detune.value = n.detune;
      g.gain.value = n.gain;
      osc.connect(g);
      g.connect(droneBus);
      osc.start(start);
      osc.stop(start + totalSeconds + 0.1);
      oscs.push(osc);
    });

    // Scheduled Raag Bhupali Bansuri melody phrases
    const scale = [277.18, 311.13, 349.23, 415.3, 466.16, 554.37, 622.25, 698.46];
    const motif = [0, 1, 2, 3, 2, 4, 3, 5, 4, 2, 1, 0, 2, 4, 5, 7, 5, 4, 3, 2, 1, 0];
    let t = start + 1.4;
    let idx = 0;
    while (t < start + totalSeconds - 2.2) {
      const freq = scale[motif[idx % motif.length]];
      const dur = 2.4;
      const osc = recCtx.createOscillator();
      const ov = recCtx.createOscillator();
      const lp = recCtx.createBiquadFilter();
      const g = recCtx.createGain();
      const ovG = recCtx.createGain();

      osc.type = 'sine';
      ov.type = 'triangle';
      osc.frequency.setValueAtTime(freq, t);
      ov.frequency.setValueAtTime(freq * 2, t);
      lp.type = 'lowpass';
      lp.frequency.value = 1150;
      ovG.gain.value = 0.08;

      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.24, t + 0.5);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);

      osc.connect(lp);
      ov.connect(ovG);
      ovG.connect(lp);
      lp.connect(g);
      g.connect(master);

      osc.start(t);
      ov.start(t);
      osc.stop(t + dur + 0.1);
      ov.stop(t + dur + 0.1);
      oscs.push(osc, ov);

      t += 2.35;
      idx += 1;
    }

    // Opening & closing temple bells
    this.scheduleBellOnContext(recCtx, master, start + 0.15, 0.55);
    this.scheduleBellOnContext(recCtx, master, start + 11.4, 0.36);
    this.scheduleBellOnContext(recCtx, master, start + Math.max(2, totalSeconds - 6.2), 0.5);

    return {
      stream: dest.stream,
      playBellAt: (delaySeconds: number, volume = 0.4) => {
        this.scheduleBellOnContext(recCtx, master, recCtx.currentTime + delaySeconds, volume);
      },
      stop: () => {
        oscs.forEach((o) => {
          try {
            o.stop();
          } catch {
            // noop
          }
        });
        void recCtx.close().catch(() => undefined);
      },
    };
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

    const droneNotes = [
      { freq: 138.59, type: 'sawtooth' as OscillatorType, gain: 0.25, detune: -3 },
      { freq: 138.59, type: 'sine' as OscillatorType, gain: 0.36, detune: 2 },
      { freq: 207.65, type: 'triangle' as OscillatorType, gain: 0.18, detune: 1.5 },
      { freq: 277.18, type: 'sine' as OscillatorType, gain: 0.22, detune: -1.5 },
    ];

    droneNotes.forEach((n) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = n.type;
      osc.frequency.value = n.freq;
      osc.detune.value = n.detune;
      g.gain.value = n.gain;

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
    const scale = [277.18, 311.13, 349.23, 415.3, 466.16, 554.37, 622.25, 698.46];
    let stepIdx = 0;
    const motif = [0, 1, 2, 3, 2, 4, 3, 5, 4, 2, 1, 0];

    const playNextNote = () => {
      if (!this.isPlaying) return;
      if (!this.isMuted && this.ctx && this.masterGain) {
        const now = this.ctx.currentTime;
        const freq = scale[motif[stepIdx % motif.length]];
        stepIdx += 1;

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
