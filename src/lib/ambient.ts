"use client";

import type { AmbientKind } from "./types";

/**
 * Ambiente sonoro generado en el navegador (Web Audio), sin archivos de audio:
 *  - «lluvia»: ruido filtrado + gotas aleatorias
 *  - «ruido»: ruido blanco suavizado (paso bajo)
 *  - «musica»: acordes suaves tipo pad + notas de caja de música en escala pentatónica
 * Es un singleton: sigue sonando aunque cambies de pantalla.
 */
class AmbientEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private stopCurrent: (() => void) | null = null;
  kind: AmbientKind = "off";

  private ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return { ctx: this.ctx, master: this.master! };
  }

  setVolume(v: number) {
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(Math.max(0, Math.min(1, v)) * 0.9, this.ctx.currentTime, 0.1);
  }

  play(kind: AmbientKind, volume: number) {
    this.stop();
    if (kind === "off") return;
    const { ctx, master } = this.ensure();
    this.setVolume(volume);
    this.kind = kind;
    this.stopCurrent = kind === "lluvia" ? this.rain(ctx, master) : kind === "ruido" ? this.whiteNoise(ctx, master) : this.music(ctx, master);
  }

  stop() {
    this.stopCurrent?.();
    this.stopCurrent = null;
    this.kind = "off";
  }

  private noiseBuffer(ctx: AudioContext, type: "white" | "brown") {
    const len = ctx.sampleRate * 4;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      if (type === "white") d[i] = w * 0.5;
      else {
        last = (last + 0.02 * w) / 1.02;
        d[i] = last * 3.5;
      }
    }
    return buf;
  }

  private loopSource(ctx: AudioContext, buf: AudioBuffer) {
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    return src;
  }

  private fadeIn(ctx: AudioContext, g: GainNode, to: number) {
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(to, ctx.currentTime + 1.5);
  }

  private whiteNoise(ctx: AudioContext, out: AudioNode) {
    const src = this.loopSource(ctx, this.noiseBuffer(ctx, "white"));
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 6000;
    const g = ctx.createGain();
    this.fadeIn(ctx, g, 0.35);
    src.connect(lp).connect(g).connect(out);
    src.start();
    return () => {
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      src.stop(ctx.currentTime + 1);
    };
  }

  private rain(ctx: AudioContext, out: AudioNode) {
    // capa base: ruido marrón + blanco filtrado (lluvia constante)
    const base = this.loopSource(ctx, this.noiseBuffer(ctx, "brown"));
    const hiss = this.loopSource(ctx, this.noiseBuffer(ctx, "white"));
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 2500;
    bp.Q.value = 0.6;
    const gBase = ctx.createGain();
    const gHiss = ctx.createGain();
    this.fadeIn(ctx, gBase, 0.45);
    this.fadeIn(ctx, gHiss, 0.12);
    base.connect(gBase).connect(out);
    hiss.connect(bp).connect(gHiss).connect(out);
    base.start();
    hiss.start();
    // gotas
    const dropBuf = this.noiseBuffer(ctx, "white");
    const timer = setInterval(() => {
      const n = 2 + Math.floor(Math.random() * 4);
      for (let i = 0; i < n; i++) {
        const t = ctx.currentTime + Math.random() * 0.25;
        const s = ctx.createBufferSource();
        s.buffer = dropBuf;
        const f = ctx.createBiquadFilter();
        f.type = "bandpass";
        f.frequency.value = 1800 + Math.random() * 3500;
        f.Q.value = 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.05 + Math.random() * 0.12, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
        s.connect(f).connect(g).connect(out);
        s.start(t, Math.random() * 3, 0.08);
      }
    }, 250);
    return () => {
      clearInterval(timer);
      gBase.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      gHiss.gain.setTargetAtTime(0, ctx.currentTime, 0.2);
      base.stop(ctx.currentTime + 1);
      hiss.stop(ctx.currentTime + 1);
    };
  }

  private music(ctx: AudioContext, out: AudioNode) {
    const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
    // Cmaj7 – Am7 – Fmaj7 – G6 (suave, sin tensión)
    const chords = [
      [48, 55, 59, 64],
      [45, 52, 55, 60],
      [41, 48, 52, 57],
      [43, 50, 55, 59],
    ];
    const penta = [72, 74, 76, 79, 81, 84];
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 1400;
    const bus = ctx.createGain();
    this.fadeIn(ctx, bus, 0.55);
    // eco suave
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.42;
    const fb = ctx.createGain();
    fb.gain.value = 0.28;
    delay.connect(fb).connect(delay);
    lp.connect(bus).connect(out);
    bus.connect(delay).connect(out);

    let step = 0;
    const playChord = () => {
      const t = ctx.currentTime + 0.05;
      const dur = 4.2;
      chords[step % chords.length].forEach((n) => {
        const o = ctx.createOscillator();
        o.type = "triangle";
        o.frequency.value = midi(n);
        o.detune.value = (Math.random() - 0.5) * 8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.05, t + 1.2);
        g.gain.linearRampToValueAtTime(0.035, t + dur - 0.8);
        g.gain.linearRampToValueAtTime(0, t + dur + 0.4);
        o.connect(g).connect(lp);
        o.start(t);
        o.stop(t + dur + 0.5);
      });
      // 2–3 notas de caja de música por acorde
      const notes = 2 + Math.floor(Math.random() * 2);
      for (let i = 0; i < notes; i++) {
        const tn = t + 0.6 + i * (1 + Math.random() * 0.6);
        const o = ctx.createOscillator();
        o.type = "sine";
        o.frequency.value = midi(penta[Math.floor(Math.random() * penta.length)]);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0, tn);
        g.gain.linearRampToValueAtTime(0.06, tn + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, tn + 1.6);
        o.connect(g).connect(bus);
        o.start(tn);
        o.stop(tn + 1.7);
      }
      step++;
    };
    playChord();
    const timer = setInterval(playChord, 4000);
    return () => {
      clearInterval(timer);
      bus.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => {
        try {
          bus.disconnect();
          delay.disconnect();
        } catch {
          /* ya desconectado */
        }
      }, 2000);
    };
  }
}

let engine: AmbientEngine | null = null;
export const ambient = () => (engine ??= new AmbientEngine());
