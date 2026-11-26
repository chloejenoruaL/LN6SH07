import React, { useState, useRef, useEffect } from "react";
import { Member } from "../types/member";

type LightboxProps = {
  images: MemberImage[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

export const Lightbox: React.FC<LightboxProps> = ({
  images,
  onClose,
  onPrev,
  onNext,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const modalRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Set current index to valid range
    if (currentIndex < 0) setCurrentIndex(0);
    if (currentIndex >= images.length) setCurrentIndex(images.length - 1);

    // Add event listeners
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "ArrowRight") {
        onNext();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [currentIndex, onClose, onPrev, onNext]);

  const handleImageLoad = () => {
    if (imgRef.current) {
      // Set modal height based on image dimensions
      modalRef.current?.style.setProperty("--img-height", `${imgRef.current.naturalHeight}px`);
      modalRef.current?.style.setProperty("--img-width", `${imgRef.current.naturalWidth}px`);
    }
  };

  const handleError = () => {
    // Show placeholder on error
    if (imgRef.current) {
      imgRef.current.style.display = "none";
    }
  };

  if (images.length === 0) {
    return null;
  }

  const currentImage = images[currentIndex];

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-50 hidden items-center justify-center"
      onClick={(e) => {
        if ((e.target as HTMLElement) === e.currentTarget) {
          onClose();
        }
      }}
      style={{
        opacity: "0",
        transition: "opacity 0.3s ease",
      }}
    >
      <div
        className="relative flex items-center justify-center p-4 max-w-full"
        style={{
          "--img-height": "400px",
          "--img-width": "600px",
        }}
      >
        <img
          ref={imgRef}
          src={currentImage.src}
          alt={currentImage.alt}
          className="max-w-full max-h-full rounded-lg opacity-90"
          onLoad={handleImageLoad}
          onError={handleError}
        />

        {/* Controls */}
        <button
          onClick={onPrev}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-10 transition-colors duration-300 hover:bg-black/20 rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          aria-label="Previous"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="L15 18l-3-3l-5 5L7 14l-3 3 5 5L13 9l3 3-5 5L21 7l-3-3l5-5L17 3l3-3-5-5z" />
          </svg>
        </button>

        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-10 transition-colors duration-300 hover:bg-black/20 rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
          aria-label="Next"
        >
          <svg
            className="w-6 h-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="L9 18l3-3l5 5L17 14l3-3-5 5L7 9l3-3 5 5L13 15l-3 3 5-5z" />
          </svg>
        </button>

        {/* Counter */}
        <p
          className="absolute bottom-8 text-center text-slate-400"
        >
          {currentIndex + 1} / {images.length}
        </p>
      </div>
    </div>
  );
};