import React, { useState } from "react";

type NavbarProps = {
  onSectionSelect: (section: "home" | "members" | "gallery") => void;
};

export const Navbar: React.FC<NavbarProps> = ({
  onSectionSelect,
}) => {
  const [scrolled, setScrolled] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-black/80 backdrop-blur-sm border-b border-slate-600/50"
      style={{ transform: scrolled ? "translateY(0)" : "translateY(-100%)" }]
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <svg
            className="w-8 h-8 metallic-silver"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
            <circle cx="9" cy="9" r="2" />
            <circle cx="15" cy="15" r="2" />
            <path
              d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
            />
            <line x1="18" y1="3" x2="18" y2="5" />
            <line x1="12" y1="3" x2="12" y2="5" />
          </svg>
          <span className="text-xl font-bold metallic-silver">LNGSHOT</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a
            href="#home"
            onClick={() => onSectionSelect("home")}
            className="text-slate-400 hover:text-white transition-colors duration-300 position-relative"
          >
            HOME
            <span
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-electric-blue transition-all duration-300"
            />
          </a>

          <a
            href="#members"
            onClick={() => onSectionSelect("members")}
            className="text-slate-400 hover:text-white transition-colors duration-300 position-relative"
          >
            MEMBERS
            <span
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-electric-blue transition-all duration-300"
            />
          </a>

          <a
            href="#gallery"
            onClick={() => onSectionSelect("gallery")}
            className="text-slate-400 hover:text-white transition-colors duration-300 position-relative"
          >
            GALLERY
            <span
              className="absolute -bottom-1 left-0 right-0 h-0.5 bg-electric-blue transition-all duration-300"
            />
          </a>
        </div>

        <button
          className="md:hidden p-2 transition-all duration-300 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue focus-visible:ring-offset-2"
          aria-label="Menu"
        >
          <svg
            className="w-6 h-6 text-slate-400"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
      </div>
    </nav>
  );
};