import React, { useRef } from "react";
import { useAudioPlayer } from "../hooks/useAudioPlayer";

type MiniMusicPlayerProps = {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  onPlay: () => void;
  onPause: () => void;
  onSetVolume: (volume: number) => void;
  onSetMute: (isMuted: boolean) => void;
};

export const MiniMusicPlayer: React.FC<MiniMusicPlayerProps> = ({
  isPlaying,
  volume,
  isMuted,
  onPlay,
  onPause,
  onSetVolume,
  onSetMute,
}) => {
  const volumeInputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-3 pointer-events-none"
    >
      <div className="flex items-center gap-2 pointer-events-auto">
        <button
          onClick={onPause}
          className="play-pause-btn rounded-full p-2 transition-all duration-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          {isPlaying ? (
            <svg
              className="w-5 h-5 text-electric-blue"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M6 4h4v16H6V4zm10 0h-4v16h4V4zm-8-6h4v10H6v-4h4V-2z" />
            </svg>
          ) : (
            <svg
              className="w-5 h-5 text-slate-400"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M8 5v14l11-7L8 5zM8 5h8v2H8V5zm9 14l2-8h-1l-2 8h1l2-8h-1l2 8h1l2-8h-1l2 8h-1V9z" />
            </svg>
          )}
        </button>

        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => onSetVolume(parseFloat(e.target.value))}
          className="volume-slider w-48 h-2 rounded-full bg-slate-800 appearance-none cursor-pointer"
          aria-label="Volume control"
        />
      </div>

      <button
        onClick={onSetMute}
        className="mute-btn rounded-full p-2 transition-all duration-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
        aria-label={isMuted ? "Unmute music" : "Mute music"}
      >
        {isMuted ? (
          <svg
            className="w-5 h-5 text-slate-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 7h2v2h-2V7zm3 4h2v2h-2v-2zm3 4h1.64l-1.42 1.42L20.87 13.14l-1.42-1.42H15v2h2.36l1.42 1.42L18.25 21l1.42-1.42H15v2h2z" />
          </svg>
        ) : (
          <svg
            className="w-5 h-5 text-slate-400"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M11 3h2v2h-2V3zm3 4h2v2h-2v-2zm3 4h2v2h-2v-2zm-6-8v2H3v-2h6zm0 4v2H3v-2h6zm0 4v2H3v-2h6z" />
          </svg>
        )}
      </button>
    </div>
  );
};