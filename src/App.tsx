import React, { useState, useEffect } from "react";
import { members } from "./data/members";
import { useAudioPlayer } from "./hooks/useAudioPlayer";
import "./styles/globals.css";
import {
  EntryOverlay,
  type EntryOverlayProps,
  MiniMusicPlayer,
} from "./components";
import {
  Hero,
  type HeroProps,
  Navbar,
  type NavbarProps,
  MemberSpotlight,
  MemberGallery,
  MemberCard,
} from "./components";
import { Lightbox } from "./components";
import type { Member, MemberImage } from "./types/member";

type AppProps = {
  siteConfig: {
    backgroundMusicUrl: string;
    heroImageUrl: string;
    initialVolume?: number;
  };
};

export const siteConfig = {
  backgroundMusicUrl: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide@latest/svg/user.svg",
  heroImageUrl: "https://cdn.jsdelivr.net/gh/lucide-icons/lucide@latest/svg/user.svg",
  initialVolume: 0.30,
};

export default function App() {
  const [showOverlay, setShowOverlay] = useState(true);
  const { isPlaying, volume, isMuted, play, pause, setVolume, setMute } = useAudioPlayer({
    backgroundMusicUrl: siteConfig.backgroundMusicUrl,
    initialVolume: siteConfig.initialVolume,
  });
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);
  const [lightboxImages, setLightboxImages] = useState<MemberImage[]>([]);
  const [currentGalleryMember, setCurrentGalleryMember] = useState<Member | null>(null);

  useEffect(() => {
    // Try to play audio after user interaction
    const handleUserInteraction = () => {
      play();
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
    window.addEventListener("click", handleUserInteraction);
    window.addEventListener("keydown", handleUserInteraction);
    return () => {
      window.removeEventListener("click", handleUserInteraction);
      window.removeEventListener("keydown", handleUserInteraction);
    };
  }, [play]);

  const handleEnterWithMusic = () => {
    setShowOverlay(false);
    play();
  };

  const handleEnterSilently = () => {
    setShowOverlay(false);
  };

  const handleMemberSelect = (member: Member) => {
    setSelectedMember(member);
    // Reset gallery when switching members
    setLightboxImages(member.images);
    setCurrentGalleryMember(member);
  };

  const handleMemberDeselect = () => {
    setSelectedMember(null);
    setLightboxImages([]);
  };

  const handleGalleryOpen = (images: MemberImage[]) => {
    setLightboxImages(images);
  };

  const handleLightboxClose = () => {
    // Reset to ALL filter when closing lightbox
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Entry Overlay */}
      {showOverlay && (
        <EntryOverlay
          isPlaying={isPlaying}
          onEnterWithMusic={handleEnterWithMusic}
          onEnterSilently={handleEnterSilently}
        />
      )}

      {/* Mini Music Player */}
      <MiniMusicPlayer
        isPlaying={isPlaying}
        volume={volume}
        isMuted={isMuted}
        onPlay={play}
        onPause={pause}
        onSetVolume={setVolume}
        onSetMute={setMute}
      />

      {/* Main Content */}
      <div className="relative flex min-h-screen flex-col">
        {/* Hero Section */}
        <Hero
          heroImageUrl={siteConfig.heroImageUrl}
          onMemberSelect={handleMemberSelect}
        />

        {/* Member Selector */}
        {selectedMember && (
          <MemberSpotlight
            selectedMember={selectedMember}
            members={members}
            onMemberSelect={handleMemberSelect}
          />
        )}

        {/* Member Gallery */}
        {currentGalleryMember && (
          <MemberGallery
            member={currentGalleryMember}
            onMemberDeselect={handleMemberDeselect}
            onGalleryOpen={handleGalleryOpen}
          />
        )}
      </div>
    </div>

      {/* Lightbox Modal */}\n      {lightboxImages.length > 0 && (\n        <Lightbox\n          images={lightboxImages}\n          onClose={handleLightboxClose}\n          onPrev=\\(\\) => {}\\)\n          onNext=\\(\\) => {}\\)\n        />\n      )}\n    </div>\n  );\n}