import React from "react";

type HeroProps = {
  heroImageUrl: string;
  onMemberSelect: (memberId: string) => void;
};

export const Hero: React.FC<HeroProps> = ({
  heroImageUrl,
  onMemberSelect,
}) => {
  return (
    <section
      id="home"
      className="min-h-screen relative flex items-center justify-center overflow-hidden bg-black"
    >
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url(${heroImageUrl})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[rgba(8,10,15,0.7)] to-black" />

      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <div className="relative pt-20">
          <h2
            className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight metallic-silver leading-none"
          >
            WELCOME TO THE WORLD OF LNGSHOT
          </h2>

          <p
            className="text-lg mt-4 text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Experience the premium K-pop universe like never before.
          </p>

          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
            <button
              onClick={() => onMemberSelect("")}
              className="px-8 py-3 text-lg font-medium transition-all duration-300 rounded-xl electric-blue text-black shadow-xl hover:shadow-neon-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
            >
              PICK A MEMBER
            </button>

            <div className="hidden md:inline-flex items-center gap-2 text-slate-400">
              <svg
                className="w-4 h-4 animate-bounce"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M13 2L3 14h9l-1 8 9-12h-9l1-8z" />
              </svg>
              Scroll
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};