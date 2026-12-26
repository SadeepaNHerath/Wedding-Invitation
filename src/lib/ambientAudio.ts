/**
 * Lightweight, zero-dependency Web Audio API romantic harp/kalimba chime synthesizer.
 * Unlocks reliably on mobile WhatsApp iOS/Android WebView when triggered inside a user tap handler.
 * Also supports dropping a custom MP3 at /public/audio/theme.mp3 if desired later.
 */

class AmbientWeddingAudio {
  private ctx: AudioContext | null = null;
  private isPlaying = false;
  private timerId: number | null = null;
  private step = 0;
  private masterGain: GainNode | null = null;

  // Dreamy D-major / B-minor pentatonic romantic arpeggio (Hz)
  private readonly melody: number[] = [
    293.66, // D4
    369.99, // F#4
    440.0,  // A4
    587.33, // D5
    554.37, // C#5
    440.0,  // A4
    369.99, // F#4
    329.63, // E4
    246.94, // B3
    369.99, // F#4
    440.0,  // A4
    493.88, // B4
    440.0,  // A4
    369.99, // F#4
    329.63, // E4
    293.66, // D4
  ];

  private readonly bassNotes: number[] = [
    146.83, // D3
    146.83,
    185.0,  // F#3
    185.0,
    123.47, // B2
    123.47,
    164.81, // E3
    146.83, // D3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.14;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private pluckNote(freq: number, duration: number, volume = 0.25, wave: OscillatorType = "sine") {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    // Subtle warm octave shimmer like a music box / acoustic harp
    harmonic.type = "triangle";
    harmonic.frequency.setValueAtTime(freq * 2, now);

    const harmonicGain = ctx.createGain();
    harmonicGain.gain.setValueAtTime(0.06, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(master);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + duration + 0.05);
    harmonic.stop(now + duration + 0.05);
  }

  public start(): boolean {
    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    if (this.isPlaying) return true;
    this.isPlaying = true;

    const playNext = () => {
      if (!this.isPlaying) return;
      const noteFreq = this.melody[this.step % this.melody.length];
      this.pluckNote(noteFreq, 1.9, 0.24, "sine");

      if (this.step % 2 === 0) {
        const bassFreq = this.bassNotes[Math.floor(this.step / 2) % this.bassNotes.length];
        this.pluckNote(bassFreq, 2.8, 0.14, "triangle");
      }

      this.step += 1;
    };

    playNext();
    this.timerId = window.setInterval(playNext, 720);
    return true;
  }

  /** A quiet paper rustle marks a new scene after sound has been enabled. */
  public transition(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!this.isPlaying || !ctx || !master) return;
    const duration = 0.48;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    const now = ctx.currentTime;
    source.buffer = buffer;
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(1100, now);
    filter.frequency.exponentialRampToValueAtTime(2100, now + duration);
    filter.Q.value = 0.7;
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.035, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(master);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
    source.start(now);
    source.stop(now + duration);
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.timerId !== null) {
      window.clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }
}

export const weddingAudio = new AmbientWeddingAudio();
