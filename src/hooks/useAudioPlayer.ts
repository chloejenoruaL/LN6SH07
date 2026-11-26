import { useState, useEffect, useRef } from "react";

export interface UseAudioPlayerConfig {
  backgroundMusicUrl: string;
  initialVolume?: number;
}

export interface UseAudioPlayerReturn {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  play: () => void;
  pause: () => void;
  setVolume: (volume: number) => void;
  setMute: (isMuted: boolean) => void;
}

export function useAudioPlayer(
  config: UseAudioPlayerConfig
): UseAudioPlayerReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(config.initialVolume ?? 0.3);
  const [isMuted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio(config.backgroundMusicUrl);
    audioRef.current.volume = volume;
    audioRef.current.loop = true;

    const audio = audioRef.current;

    // Handle playback ended
    audio.addEventListener("ended", () => {
      if (isPlaying) {
        audio.play();
      }
    });

    // Handle volume changes
    audio.addEventListener("volumechange", () => {
      setVolume(audio.volume);
    });

    return () => {
      audio.removeEventListener("ended", () => {
        if (isPlaying) {
          audio.play();
        }
      });
      audio.removeEventListener("volumechange", () => {});
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [config.backgroundMusicUrl, volume, isPlaying]);

  // Play/pause control
  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch((e) => {
          console.warn("Audio play failed:", e);
        });
      }
      setIsPlaying((prev) => !prev);
    }
  };

  const play = () => {
    if (audioRef.current) {
      audioRef.current.play().catch((e) => {
        console.warn("Audio play failed:", e);
      });
      setIsPlaying(true);
    }
  };

  const pause = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  };

  // Volume control
  const setVolumeValue = (newVolume: number) => {
    const clamped = Math.max(0, Math.min(1, newVolume));
    setVolume(clamped);
    if (audioRef.current) {
      audioRef.current.volume = clamped;
    }
  };

  // Mute control
  const setMuteValue = (newMuted: boolean) => {
    setMuted(newMuted);
    if (audioRef.current) {
      audioRef.current.muted = newMuted;
    }
  };

  return {
    isPlaying,
    volume,
    isMuted,
    play,
    pause,
    setVolume: setVolumeValue,
    setMute: setMuteValue,
  };
}