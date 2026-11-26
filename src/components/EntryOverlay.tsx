import React from "react";

type EntryOverlayProps = {
  isPlaying: boolean;
  onEnterWithMusic: () => void;
  onEnterSilently: () => void;
};

export const EntryOverlay: React.FC<EntryOverlayProps> = ({
  isPlaying,
  onEnterWithMusic,
  onEnterSilently,
}) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 bg-black/90 transition-opacity duration-500"
    >
      <div
        className="fixed inset-0 overflow-hidden transition-all duration-500 ease-out"
        style={{
          opacity: isPlaying ? 0 : 1,
          pointerEvents: isPlaying ? "none" : "auto",
        }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-b from-black via-[0_10%] to-black"
        /></div>

        <div className="relative flex flex-col items-center justify-center pt-20 gap-4">
          <h1
            className="text-6xl md:text-8xl font-bold tracking-tight metallic-silver"
          >
            LNGSHOT
          </h1>

          <p
            className="text-lg text-muted-foreground max-w-2xl text-center leading-relaxed"
          >
            Welcome to the premier fan experience.
          </p>

          <div className="flex gap-4 pt-8">
            <button
              onClick={onEnterWithMusic}
              className="enter-with-music btn-primary px-8 py-3 text-lg font-medium transition-all duration-300 rounded-xl metallic-silver text-black shadow-xl hover:shadow-electric-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
            >
              ENTER WITH MUSIC
            </button>

            <button
              onClick={onEnterSilently}
              className="btn-secondary px-8 py-3 text-lg font-medium transition-all duration-300 rounded-xl text-slate-400 hover:text-white border border-slate-600 hover:border-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
            >
              ENTER SILENTLY
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};