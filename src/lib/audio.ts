/**
 * A tiny procedural sound engine built on the Web Audio API.
 * Every sound is synthesised in the browser, so there are no audio files to
 * license or download. Sound effects and the ambient music are on by default,
 * but nothing can play until the visitor's first click (effects only ever play
 * in response to clicks). Both can be turned off in Settings.
 * Browsers keep the audio context locked until the first interaction, so
 * `unlock()` is called on the visitor's first click or key press.
 */

export type Sfx = "dice" | "chest" | "page" | "chime" | "honk" | "click" | "achievement" | "item" | "nat20" | "nat1" | "creak";
export type Ambience = "wind" | "fire" | "tavern" | "night" | "festive" | "none";

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private ambientGain: GainNode | null = null;
  private ambientNodes: AudioNode[] = [];
  private ambientTimers: number[] = [];
  private current: Ambience = "none";
  private noiseBuffer: AudioBuffer | null = null;
  enabled = true;
  ambientEnabled = true;
  private unlocked = false;

  private ensure() {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.7;
      this.master.connect(this.ctx.destination);
      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0;
      this.ambientGain.connect(this.master);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  private noise() {
    const ctx = this.ctx!;
    if (!this.noiseBuffer) {
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02; // brown-ish
        d[i] = last * 3.5 * 0.6 + white * 0.4;
      }
      this.noiseBuffer = buf;
    }
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.loop = true;
    return src;
  }

  /** Called on the first user gesture: creates/resumes the audio context. */
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    if (this.enabled || this.ambientEnabled) this.ensure();
    this.applyAmbience();
  }

  /** Sound effects on/off. */
  setEnabled(on: boolean) {
    this.enabled = on;
  }

  setAmbientEnabled(on: boolean) {
    this.ambientEnabled = on;
    this.applyAmbience();
  }

  setAmbience(a: Ambience) {
    if (a === this.current) return;
    this.current = a;
    this.applyAmbience();
  }

  private applyAmbience() {
    this.stopAmbience();
    if (!this.unlocked || !this.ambientEnabled || this.current === "none") return;
    const ctx = this.ensure();
    if (!ctx || !this.ambientGain) return;
    const g = this.ambientGain;
    g.gain.cancelScheduledValues(ctx.currentTime);
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(1, ctx.currentTime + 2.5);

    const a = this.current;
    if (a === "wind" || a === "night" || a === "festive") this.startWind(a === "wind" ? 0.22 : 0.1);
    if (a === "fire" || a === "tavern") this.startFire(a === "tavern" ? 0.18 : 0.12);
    if (a === "tavern") this.startMurmur();
    if (a === "night" || a === "festive") this.startMusicBox(a === "festive" ? 0.06 : 0.04);
  }

  private stopAmbience() {
    this.ambientTimers.forEach((t) => window.clearTimeout(t));
    this.ambientTimers = [];
    this.ambientNodes.forEach((n) => {
      try {
        (n as AudioScheduledSourceNode).stop?.();
      } catch {}
      try {
        n.disconnect();
      } catch {}
    });
    this.ambientNodes = [];
  }

  private startWind(level: number) {
    const ctx = this.ctx!;
    const src = this.noise();
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 500;
    bp.Q.value = 0.8;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.08;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 300;
    lfo.connect(lfoGain).connect(bp.frequency);
    const gain = ctx.createGain();
    gain.gain.value = level;
    const gLfo = ctx.createOscillator();
    gLfo.frequency.value = 0.13;
    const gLfoGain = ctx.createGain();
    gLfoGain.gain.value = level * 0.6;
    gLfo.connect(gLfoGain).connect(gain.gain);
    src.connect(bp).connect(gain).connect(this.ambientGain!);
    src.start();
    lfo.start();
    gLfo.start();
    this.ambientNodes.push(src, lfo, gLfo, bp, gain, lfoGain, gLfoGain);
  }

  private startFire(level: number) {
    const ctx = this.ctx!;
    const src = this.noise();
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 350;
    const gain = ctx.createGain();
    gain.gain.value = level;
    src.connect(lp).connect(gain).connect(this.ambientGain!);
    src.start();
    this.ambientNodes.push(src, lp, gain);
    const crackle = () => {
      if (!this.enabled) return;
      const t = ctx.currentTime;
      const count = 1 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) {
        const o = this.noise();
        const hp = ctx.createBiquadFilter();
        hp.type = "highpass";
        hp.frequency.value = 1500 + Math.random() * 2500;
        const g = ctx.createGain();
        const s = t + i * 0.03 + Math.random() * 0.05;
        g.gain.setValueAtTime(0, s);
        g.gain.linearRampToValueAtTime(level * (0.6 + Math.random()), s + 0.003);
        g.gain.exponentialRampToValueAtTime(0.0001, s + 0.04 + Math.random() * 0.05);
        o.connect(hp).connect(g).connect(this.ambientGain!);
        o.start(s, Math.random());
        o.stop(s + 0.12);
      }
      this.ambientTimers.push(window.setTimeout(crackle, 120 + Math.random() * 600));
    };
    crackle();
  }

  private startMurmur() {
    const ctx = this.ctx!;
    const src = this.noise();
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 300;
    bp.Q.value = 2;
    const gain = ctx.createGain();
    gain.gain.value = 0.05;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 3.1;
    const lg = ctx.createGain();
    lg.gain.value = 0.025;
    lfo.connect(lg).connect(gain.gain);
    src.connect(bp).connect(gain).connect(this.ambientGain!);
    src.start();
    lfo.start();
    this.ambientNodes.push(src, bp, gain, lfo, lg);
  }

  /** A gentle original music-box melody, randomly wandering a pentatonic scale. */
  private startMusicBox(level: number) {
    const scale = [587.33, 659.25, 739.99, 880, 987.77, 1174.66, 1318.51, 1479.98];
    let idx = 3;
    const step = () => {
      if (!this.enabled) return;
      idx = Math.max(0, Math.min(scale.length - 1, idx + Math.floor(Math.random() * 5) - 2));
      this.bell(scale[idx], level, 2.4, this.ambientGain!);
      if (Math.random() < 0.25) this.bell(scale[Math.max(0, idx - 2)] / 2, level * 0.6, 3, this.ambientGain!);
      this.ambientTimers.push(window.setTimeout(step, Math.random() < 0.2 ? 1400 : 480 + Math.random() * 300));
    };
    this.ambientTimers.push(window.setTimeout(step, 800));
  }

  private bell(freq: number, level: number, dur: number, dest: AudioNode, when = 0) {
    const ctx = this.ctx!;
    const t = ctx.currentTime + when;
    [1, 2.76, 5.4].forEach((m, i) => {
      const o = ctx.createOscillator();
      o.type = "sine";
      o.frequency.value = freq * m;
      const g = ctx.createGain();
      const lvl = level / (i * 2.5 + 1);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(lvl, t + 0.005);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur / (i + 1));
      o.connect(g).connect(dest);
      o.start(t);
      o.stop(t + dur);
    });
  }

  /** A tiny "voice" blip for typewriter dialogue. Each speaker has their own pitch and timbre. */
  blip(voice: { f: number; type: OscillatorType; level?: number }, ch: string) {
    if (!this.enabled || !this.unlocked) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    // vary the pitch a little by letter so it sounds like speech, not a beep
    const wobble = 1 + (((ch.toLowerCase().charCodeAt(0) * 7) % 13) - 6) / 60;
    const o = ctx.createOscillator();
    o.type = voice.type;
    o.frequency.setValueAtTime(voice.f * wobble, t);
    o.frequency.exponentialRampToValueAtTime(voice.f * wobble * 0.92, t + 0.05);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(voice.level ?? 0.05, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + 0.07);
  }

  play(sfx: Sfx) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx || !this.master) return;
    const t = ctx.currentTime;
    const out = this.master;
    switch (sfx) {
      case "click":
        this.bell(1318, 0.05, 0.25, out);
        break;
      case "chime":
        [880, 1174.66, 1479.98].forEach((f, i) => this.bell(f, 0.12, 1.8, out, i * 0.09));
        break;
      case "item":
        [987.77, 1318.51, 1975.5].forEach((f, i) => this.bell(f, 0.1, 1.2, out, i * 0.07));
        break;
      case "achievement":
        [587.33, 739.99, 880, 1174.66].forEach((f, i) => this.bell(f, 0.14, 2.2, out, i * 0.11));
        break;
      case "nat20":
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((f, i) => this.bell(f, 0.16, 2.5, out, i * 0.08));
        break;
      case "nat1": {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(300, t);
        o.frequency.exponentialRampToValueAtTime(70, t + 0.8);
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 900;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.12, t);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
        o.connect(lp).connect(g).connect(out);
        o.start(t);
        o.stop(t + 1);
        break;
      }
      case "dice": {
        for (let i = 0; i < 9; i++) {
          const s = t + i * 0.07 + Math.random() * 0.04;
          const src = this.noise();
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 1800 + Math.random() * 2200;
          bp.Q.value = 6;
          const g = ctx.createGain();
          const lvl = 0.5 * (1 - i / 11);
          g.gain.setValueAtTime(0, s);
          g.gain.linearRampToValueAtTime(lvl, s + 0.002);
          g.gain.exponentialRampToValueAtTime(0.0001, s + 0.05);
          src.connect(bp).connect(g).connect(out);
          src.start(s, Math.random());
          src.stop(s + 0.08);
        }
        break;
      }
      case "page": {
        const src = this.noise();
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.setValueAtTime(800, t);
        bp.frequency.linearRampToValueAtTime(3500, t + 0.35);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.18, t + 0.1);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
        src.connect(bp).connect(g).connect(out);
        src.start(t);
        src.stop(t + 0.5);
        break;
      }
      case "creak":
      case "chest": {
        const o = ctx.createOscillator();
        o.type = "sawtooth";
        o.frequency.setValueAtTime(90, t);
        o.frequency.linearRampToValueAtTime(140, t + 0.6);
        o.frequency.linearRampToValueAtTime(70, t + 1.1);
        const bp = ctx.createBiquadFilter();
        bp.type = "bandpass";
        bp.frequency.value = 600;
        bp.Q.value = 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.1, t + 0.1);
        g.gain.linearRampToValueAtTime(0.0001, t + 1.2);
        o.connect(bp).connect(g).connect(out);
        o.start(t);
        o.stop(t + 1.3);
        if (sfx === "chest") [783.99, 987.77, 1174.66, 1567.98, 1975.5].forEach((f, i) => this.bell(f, 0.12, 2.6, out, 1.0 + i * 0.12));
        break;
      }
      case "honk": {
        [0, 0.28].forEach((d) => {
          const o = ctx.createOscillator();
          o.type = "sawtooth";
          o.frequency.setValueAtTime(420, t + d);
          o.frequency.linearRampToValueAtTime(360, t + d + 0.22);
          const bp = ctx.createBiquadFilter();
          bp.type = "bandpass";
          bp.frequency.value = 1100;
          bp.Q.value = 3;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0, t + d);
          g.gain.linearRampToValueAtTime(0.25, t + d + 0.02);
          g.gain.linearRampToValueAtTime(0.0001, t + d + 0.24);
          o.connect(bp).connect(g).connect(out);
          o.start(t + d);
          o.stop(t + d + 0.26);
        });
        break;
      }
    }
  }
}

export const sound = new SoundEngine();
