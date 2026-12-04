import { useCallback, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { useAudioStore } from "@/hooks/useAudio";

const BG_MUSIC_URL = "/audio/43861138-game-of-thrones-211870.mp3";
const TRANSITION_SOUND = "https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3";
const CLICK_SOUND = "https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3";

export function SoundManager() {
  const { isMuted } = useAudioStore();
  const location = useLocation();
  const prevPathRef = useRef(location.pathname);
  const bgMusicRef = useRef(null);
  const hasInteractedRef = useRef(false);

  const playSound = useCallback(
    (url) => {
      if (isMuted) return;
      const audio = new Audio(url);
      audio.crossOrigin = "anonymous";
      audio.preload = "none";
      audio.volume = 0.2;
      audio.play().catch(() => {});
    },
    [isMuted],
  );

  useEffect(() => {
    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current.src = "";
        bgMusicRef.current = null;
      }
    };
  }, []);

  // Defer loading the 9 MB background track until a real user interaction
  useEffect(() => {
    const startOrResumeBgMusic = () => {
      hasInteractedRef.current = true;
      if (isMuted) return;

      if (!bgMusicRef.current) {
        const audio = new Audio();
        audio.preload = "none";
        audio.crossOrigin = "anonymous";
        audio.loop = true;
        audio.volume = 0.15;
        audio.src = BG_MUSIC_URL;
        bgMusicRef.current = audio;
      }

      if (bgMusicRef.current.paused) {
        bgMusicRef.current.play().catch(() => {});
      }
    };

    if (isMuted) {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
      }
      return;
    }

    if (hasInteractedRef.current) {
      startOrResumeBgMusic();
    }

    const events = ["click", "touchstart", "mousedown", "keydown"];
    events.forEach((evt) => window.addEventListener(evt, startOrResumeBgMusic, { passive: true }));

    return () => {
      events.forEach((evt) => window.removeEventListener(evt, startOrResumeBgMusic));
    };
  }, [isMuted]);

  useEffect(() => {
    if (location.pathname !== prevPathRef.current) {
      playSound(TRANSITION_SOUND);
      prevPathRef.current = location.pathname;
    }
  }, [location.pathname, playSound]);

  useEffect(() => {
    const handleGlobalClick = (e) => {
      const target = e.target;
      if (
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.closest("a") ||
        target.closest("button")
      ) {
        playSound(CLICK_SOUND);
      }
    };

    window.addEventListener("click", handleGlobalClick);
    return () => window.removeEventListener("click", handleGlobalClick);
  }, [playSound]);

  return null;
}
