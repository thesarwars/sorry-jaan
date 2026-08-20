"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";

/** I–V–vi–IV, the sweetest four chords ever written, as MIDI note numbers. */
const CHORDS = [
  [60, 64, 67, 72], // C
  [55, 59, 62, 67], // G
  [57, 60, 64, 69], // Am
  [53, 57, 60, 65], // F
];

/** Which chord tone to pluck on each eighth note. */
const PATTERN = [0, 1, 2, 3, 2, 1, 2, 3];
const NOTE_LENGTH = 0.34;
const LOOKAHEAD_MS = 90;
const SCHEDULE_AHEAD = 0.55;

const midiToFreq = (midi: number) => 440 * Math.pow(2, (midi - 69) / 12);

/**
 * A little music box, synthesised in the browser so the page carries no
 * audio files. Silent until she presses play — browsers insist, and so do I.
 */
export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);
  const masterRef = useRef<GainNode | null>(null);
  const timerRef = useRef<number | null>(null);
  const stepRef = useRef(0);
  const nextNoteRef = useRef(0);

  const playNote = useCallback((freq: number, at: number, velocity: number) => {
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (!ctx || !master) return;

    const voice = ctx.createGain();
    voice.gain.setValueAtTime(0.0001, at);
    voice.gain.exponentialRampToValueAtTime(velocity, at + 0.012);
    voice.gain.exponentialRampToValueAtTime(0.0001, at + 1.9);
    voice.connect(master);

    // Body of the note.
    const osc = ctx.createOscillator();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, at);
    osc.connect(voice);
    osc.start(at);
    osc.stop(at + 2);

    // A quiet octave above gives it that struck-metal shimmer.
    const bell = ctx.createGain();
    bell.gain.setValueAtTime(0.0001, at);
    bell.gain.exponentialRampToValueAtTime(velocity * 0.32, at + 0.008);
    bell.gain.exponentialRampToValueAtTime(0.0001, at + 0.9);
    bell.connect(master);

    const osc2 = ctx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, at);
    osc2.connect(bell);
    osc2.start(at);
    osc2.stop(at + 1);
  }, []);

  const scheduler = useCallback(() => {
    const ctx = ctxRef.current;
    if (!ctx) return;

    while (nextNoteRef.current < ctx.currentTime + SCHEDULE_AHEAD) {
      const step = stepRef.current;
      const chord = CHORDS[Math.floor(step / PATTERN.length) % CHORDS.length];
      const degree = PATTERN[step % PATTERN.length];
      const at = nextNoteRef.current;

      playNote(midiToFreq(chord[degree]), at, 0.13);

      // Root note underneath, on the downbeat of each chord.
      if (step % PATTERN.length === 0) {
        playNote(midiToFreq(chord[0] - 12), at, 0.09);
      }
      // A high grace note halfway through, for a bit of sparkle.
      if (step % PATTERN.length === 4) {
        playNote(midiToFreq(chord[3] + 12), at + NOTE_LENGTH * 0.5, 0.05);
      }

      nextNoteRef.current += NOTE_LENGTH;
      stepRef.current = (step + 1) % (PATTERN.length * CHORDS.length);
    }
  }, [playNote]);

  const stop = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    const ctx = ctxRef.current;
    const master = masterRef.current;
    if (ctx && master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
  }, []);

  const start = useCallback(() => {
    let ctx = ctxRef.current;
    if (!ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!Ctor) return;
      ctx = new Ctor();
      ctxRef.current = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.0001;

      // Rounds off the top end so it reads warm rather than glassy.
      const tone = ctx.createBiquadFilter();
      tone.type = "lowpass";
      tone.frequency.value = 2400;
      tone.Q.value = 0.4;

      master.connect(tone);
      tone.connect(ctx.destination);
      masterRef.current = master;
    }

    void ctx.resume();
    const master = masterRef.current;
    if (master) {
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(0.5, now + 1.2);
    }

    nextNoteRef.current = ctx.currentTime + 0.1;
    timerRef.current = window.setInterval(scheduler, LOOKAHEAD_MS);
  }, [scheduler]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
      void ctxRef.current?.close();
    };
  }, []);

  const toggle = () => {
    if (playing) {
      stop();
      setPlaying(false);
    } else {
      start();
      setPlaying(true);
    }
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 2.4, duration: 0.8 }}
      aria-pressed={playing}
      aria-label={playing ? "Pause the music" : "Play a little music"}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-full border border-goldlight/25 bg-night/70 px-4 py-2.5 text-[11px] font-medium tracking-[0.16em] text-goldlight/85 uppercase backdrop-blur-md transition-colors hover:border-goldlight/50 hover:text-goldlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
    >
      <span className="flex h-3.5 w-3.5 items-end gap-[2px]" aria-hidden>
        {[0, 1, 2].map((i) => (
          <motion.span
            key={i}
            className="w-[2px] flex-1 rounded-full bg-current"
            animate={
              playing
                ? { scaleY: [0.35, 1, 0.55, 0.9, 0.35] }
                : { scaleY: 0.35 }
            }
            transition={
              playing
                ? {
                    duration: 1.1 + i * 0.24,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
                : { duration: 0.3 }
            }
            style={{ originY: 1, height: "100%" }}
          />
        ))}
      </span>
      {playing ? "playing" : "music"}
    </motion.button>
  );
}
