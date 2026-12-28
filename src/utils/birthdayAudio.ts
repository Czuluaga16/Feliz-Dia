/**
 * Warm music-box / electric-piano arrangement of "Feliz Cumpleaños" (Happy Birthday)
 * synthesized cleanly with the Web Audio API so it works offline without broken external MP3s.
 */

interface NoteEvent {
  freq: number;
  beat: number;
  duration: number;
  gain?: number;
  harmony?: number[];
}

// Note frequencies in Hz (F Major - warm, singing register)
const N = {
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  // Bass / warm accompaniment roots
  F3: 174.61,
  A3: 220.0,
  Bb3: 233.08,
  C3: 130.81,
  G3: 196.0,
  D3: 146.83,
};

// Traditional Happy Birthday / Feliz Cumpleaños melody in 3/4 time (beats at ~96 BPM)
const MELODY: NoteEvent[] = [
  // "Cum-ple-a-ños fe-liz"
  { freq: N.C4, beat: 0, duration: 0.72 },
  { freq: N.C4, beat: 0.75, duration: 0.25 },
  { freq: N.D4, beat: 1, duration: 1, harmony: [N.F3, N.A3] },
  { freq: N.C4, beat: 2, duration: 1 },
  { freq: N.F4, beat: 3, duration: 1, harmony: [N.F3, N.C4] },
  { freq: N.E4, beat: 4, duration: 2, harmony: [N.C3, N.G3] },

  // "Cum-ple-a-ños fe-liz"
  { freq: N.C4, beat: 6, duration: 0.72 },
  { freq: N.C4, beat: 6.75, duration: 0.25 },
  { freq: N.D4, beat: 7, duration: 1, harmony: [N.C3, N.G3] },
  { freq: N.C4, beat: 8, duration: 1 },
  { freq: N.G4, beat: 9, duration: 1, harmony: [N.C3, N.Bb3] },
  { freq: N.F4, beat: 10, duration: 2, harmony: [N.F3, N.A3] },

  // "Te de-se-a-mos to-dos"
  { freq: N.C4, beat: 12, duration: 0.72 },
  { freq: N.C4, beat: 12.75, duration: 0.25 },
  { freq: N.C5, beat: 13, duration: 1, harmony: [N.F3, N.A3, N.F4] },
  { freq: N.A4, beat: 14, duration: 1 },
  { freq: N.F4, beat: 15, duration: 1, harmony: [N.Bb3, N.D4] },
  { freq: N.E4, beat: 16, duration: 1 },
  { freq: N.D4, beat: 17, duration: 2, harmony: [N.Bb3, N.F4] },

  // "Cum-ple-a-ños fe-liz"
  { freq: N.Bb4, beat: 19, duration: 0.72 },
  { freq: N.Bb4, beat: 19.75, duration: 0.25 },
  { freq: N.A4, beat: 20, duration: 1, harmony: [N.F3, N.C4] },
  { freq: N.F4, beat: 21, duration: 1 },
  { freq: N.G4, beat: 22, duration: 1, harmony: [N.C3, N.Bb3] },
  { freq: N.F4, beat: 23, duration: 2.6, harmony: [N.F3, N.A3, N.C4] },
];

const BPM = 96;
const BEAT_SEC = 60 / BPM;
const LOOP_BEATS = 27.5; // gentle breathing pause between verses

type Listener = (playing: boolean) => void;

class BirthdayMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private playing = false;
  private timerId: number | null = null;
  private nextLoopStart = 0;
  private listeners = new Set<Listener>();

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) {
        return null;
      }
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.24;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private notify(): void {
    for (const listener of this.listeners) {
      listener(this.playing);
    }
  }

  subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    listener(this.playing);
    return () => {
      this.listeners.delete(listener);
    };
  }

  isPlaying(): boolean {
    return this.playing;
  }

  private playChime(freq: number, startTime: number, duration: number, volume: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    // Warm fundamental (triangle softened with sine overtone)
    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const noteGain = ctx.createGain();
    const overtoneGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    overtone.type = 'sine';
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2400, startTime);
    filter.frequency.exponentialRampToValueAtTime(900, startTime + duration * 1.4);

    // Gentle bell envelope
    const attack = 0.025;
    const decayEnd = startTime + Math.max(duration * 1.35, 0.55);

    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(volume, startTime + attack);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, decayEnd);

    overtoneGain.gain.setValueAtTime(0.0001, startTime);
    overtoneGain.gain.linearRampToValueAtTime(volume * 0.22, startTime + 0.015);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0005, startTime + duration * 0.7);

    osc.connect(filter);
    overtone.connect(overtoneGain);
    overtoneGain.connect(filter);
    filter.connect(noteGain);
    noteGain.connect(master);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(decayEnd + 0.05);
    overtone.stop(decayEnd + 0.05);
  }

  private playWarmPad(freq: number, startTime: number, duration: number): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const osc = ctx.createOscillator();
    const padGain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    const end = startTime + Math.max(duration * 1.6, 1.4);
    padGain.gain.setValueAtTime(0.0001, startTime);
    padGain.gain.linearRampToValueAtTime(0.16, startTime + 0.08);
    padGain.gain.exponentialRampToValueAtTime(0.0008, end);

    osc.connect(padGain);
    padGain.connect(master);

    osc.start(startTime);
    osc.stop(end + 0.05);
  }

  private unlockSilentBuffer(ctx: AudioContext): void {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
    } catch {
      // Ignore if buffer unlock isn't permitted yet
    }
  }

  private scheduleVerse(baseTime: number): void {
    for (const note of MELODY) {
      const start = baseTime + note.beat * BEAT_SEC;
      const dur = note.duration * BEAT_SEC;
      this.playChime(note.freq, start, dur, note.gain ?? 0.55);

      if (note.harmony) {
        for (const hFreq of note.harmony) {
          this.playWarmPad(hFreq, start, dur * 1.6);
        }
      }
    }
  }

  private startLoopScheduler(): void {
    const ctx = this.ctx;
    if (!ctx) return;

    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
    }

    this.nextLoopStart = ctx.currentTime + 0.08;
    this.scheduleVerse(this.nextLoopStart);
    this.nextLoopStart += LOOP_BEATS * BEAT_SEC;

    this.timerId = window.setInterval(() => {
      if (!this.playing || !this.ctx) return;
      if (this.ctx.currentTime + 1.5 >= this.nextLoopStart) {
        this.scheduleVerse(this.nextLoopStart);
        this.nextLoopStart += LOOP_BEATS * BEAT_SEC;
      }
    }, 450);
  }

  async play(fromGesture = false): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (fromGesture) {
      // Trigger unlock synchronously inside the user gesture call stack for iOS Safari
      this.unlockSilentBuffer(ctx);
    }

    if (ctx.state !== 'running') {
      try {
        const resumePromise = ctx.resume();
        if (fromGesture) {
          await resumePromise;
        } else {
          // On passive page load, Chromium/Safari may leave resume() pending forever until a gesture
          await Promise.race([
            resumePromise,
            new Promise<void>((resolve) => window.setTimeout(resolve, 150)),
          ]);
        }
      } catch {
        return false;
      }
    }

    if (ctx.state !== 'running') {
      return false;
    }

    if (!this.playing) {
      this.playing = true;
      this.startLoopScheduler();
      this.notify();
    }
    return true;
  }

  pause(): void {
    this.playing = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
    if (this.ctx && this.ctx.state === 'running') {
      void this.ctx.suspend().catch(() => {});
    }
    this.notify();
  }

  async toggle(): Promise<void> {
    if (this.playing) {
      this.pause();
    } else {
      await this.play(true);
    }
  }

  dispose(): void {
    this.pause();
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export const birthdayMusic = new BirthdayMusicEngine();
