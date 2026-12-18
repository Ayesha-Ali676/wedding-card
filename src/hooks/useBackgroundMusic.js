import { useCallback, useEffect, useRef, useState } from "react";
import weddingConfig from "../config";

/**
 * useBackgroundMusic
 * Manages /music.mp3 playback safely:
 * - Starts inside the user's tap gesture (satisfies browser autoplay policy)
 * - Gracefully handles missing /music.mp3 without throwing errors
 * - Supports mute/play toggling via the floating control
 */
export function useBackgroundMusic() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);

  const ensureAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio();
    audio.src = weddingConfig.audio.src;
    audio.loop = weddingConfig.audio.loop ?? true;
    audio.volume = weddingConfig.audio.volume ?? 0.45;
    audio.preload = "none";

    audio.addEventListener("playing", () => {
      setIsPlaying(true);
      setIsUnavailable(false);
    });
    audio.addEventListener("pause", () => {
      setIsPlaying(false);
    });
    audio.addEventListener("error", () => {
      setIsPlaying(false);
      setIsUnavailable(true);
    });

    audioRef.current = audio;
    return audio;
  }, []);

  // Call synchronously inside the wax-seal tap/click event handler
  const startOnGesture = useCallback(() => {
    try {
      const audio = ensureAudio();
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsUnavailable(false);
          })
          .catch(() => {
            // Gracefully ignore missing file or browser block
            setIsPlaying(false);
          });
      }
    } catch {
      setIsPlaying(false);
    }
  }, [ensureAudio]);

  const togglePlay = useCallback(() => {
    const audio = ensureAudio();
    if (isPlaying && !audio.paused) {
      audio.pause();
      setIsPlaying(false);
      return;
    }
    try {
      audio.muted = false;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise
          .then(() => {
            setIsPlaying(true);
            setIsUnavailable(false);
          })
          .catch(() => {
            setIsPlaying(false);
            setIsUnavailable(true);
          });
      }
    } catch {
      setIsPlaying(false);
      setIsUnavailable(true);
    }
  }, [ensureAudio, isPlaying]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    isUnavailable,
    startOnGesture,
    togglePlay,
  };
}

export default useBackgroundMusic;
