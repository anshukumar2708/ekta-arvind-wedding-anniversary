"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { music } from "@/lib/content";
import { playCelebrationChime } from "@/lib/audio/celebration-chime";
import { getAudioContext } from "@/lib/audio/context";

export type Track = "welcome" | "theme";

interface AudioState {
  muted: boolean;
  playing: boolean;
  setScene: (track: Track) => void;
  unmute: () => void;
  mute: () => void;
  toggleMute: () => void;
  resume: () => void;
  playCelebration: () => void;
}

const AudioContextReact = createContext<AudioState | null>(null);

const fades = new WeakMap<HTMLAudioElement, number>();

function fadeVolume(el: HTMLAudioElement, to: number, ms: number, done?: () => void) {
  const id = (fades.get(el) ?? 0) + 1;
  fades.set(el, id);
  const from = el.volume;
  const start = performance.now();
  const tick = (now: number) => {
    if (fades.get(el) !== id) return;
    const t = Math.min(1, Math.max(0, (now - start) / ms));
    el.volume = Math.min(1, Math.max(0, from + (to - from) * t));
    if (t < 1) requestAnimationFrame(tick);
    else done?.();
  };
  requestAnimationFrame(tick);
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const [muted, setMuted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const mutedRef = useRef(false);
  const scene = useRef<Track>("welcome");
  const tracks = useRef<Partial<Record<Track, HTMLAudioElement>>>({});

  const element = useCallback((track: Track) => {
    let el = tracks.current[track];
    if (!el) {
      el = new Audio(music[track]);
      el.loop = true;
      el.preload = "auto";
      el.volume = 0;
      tracks.current[track] = el;
    }
    return el;
  }, []);

  const fadeOutOthers = useCallback((keep: Track | null) => {
    for (const [name, el] of Object.entries(tracks.current) as [Track, HTMLAudioElement][]) {
      if (name === keep || el.paused) continue;
      fadeVolume(el, 0, 900, () => el.pause());
    }
  }, []);

  const resume = useCallback(() => {
    if (mutedRef.current) return;
    const track = scene.current;
    const el = element(track);
    fadeOutOthers(track);
    if (!el.paused) {
      fadeVolume(el, music.volume, 1200);
      setPlaying(true);
      return;
    }
    el.play()
      .then(() => {
        if (mutedRef.current || scene.current !== track) return el.pause();
        fadeVolume(el, music.volume, 1800);
        setPlaying(true);
      })
      .catch(() => setPlaying(false));
  }, [element, fadeOutOthers]);

  const setScene = useCallback(
    (track: Track) => {
      scene.current = track;
      resume();
    },
    [resume],
  );

  const mute = useCallback(() => {
    mutedRef.current = true;
    setMuted(true);
    setPlaying(false);
    fadeOutOthers(null);
  }, [fadeOutOthers]);

  const unmute = useCallback(() => {
    mutedRef.current = false;
    setMuted(false);
    getAudioContext();
    resume();
  }, [resume]);

  const toggleMute = useCallback(() => (mutedRef.current || !playing ? unmute() : mute()), [mute, unmute, playing]);

  const playCelebration = useCallback(() => {
    if (mutedRef.current) return;
    const ctx = getAudioContext();
    if (ctx) playCelebrationChime(ctx);
  }, []);

  useEffect(() => {
    const onVisibility = () => {
      const el = tracks.current[scene.current];
      if (!el || mutedRef.current) return;
      if (document.hidden) el.pause();
      else if (playing) void el.play().catch(() => undefined);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [playing]);

  useEffect(() => {
    const all = tracks.current;
    return () => Object.values(all).forEach((el) => el?.pause());
  }, []);

  const value = useMemo(
    () => ({ muted, playing, setScene, unmute, mute, toggleMute, resume, playCelebration }),
    [muted, playing, setScene, unmute, mute, toggleMute, resume, playCelebration],
  );
  return <AudioContextReact.Provider value={value}>{children}</AudioContextReact.Provider>;
}

export function useAudio() {
  const ctx = useContext(AudioContextReact);
  if (!ctx) throw new Error("useAudio must be used inside <AudioProvider>");
  return ctx;
}
