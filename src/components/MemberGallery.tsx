import React, { useState } from "react";
import { Member } from "../types/member";

type MemberGalleryProps = {
  member: Member;
  onMemberDeselect: () => void;
};

export const MemberGallery: React.FC<MemberGalleryProps> = ({
  member,
  onMemberDeselect,
}) => {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [filteredImages, setFilteredImages] = useState<MemberImage[]>([]);

  // Determine category based on active tab
  let imagesToShow: MemberImage[];

  switch (activeTab) {
    case "concept":
      imagesToShow = member.images.filter(
        (img) => img.category === "concept"
      );
      break;
    case "stage":
      imagesToShow = member.images.filter(
        (img) => img.category === "stage"
      );
      break;
    case "behind-the-scenes":
      imagesToShow = member.images.filter(
        (img) => img.category === "behind-the-scenes"
      );
      break;
    default:
      imagesToShow = member.images;
  }

  setFilteredImages(imagesToShow);

  return (
    <section
      id="gallery"
      className="py-24 px-6 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Filter Tabs */}
          <div className="mb-8">
            <button
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded ${activeTab === "all" ? "bg-electric-blue text-black" : "text-slate-400 hover:text-white"}`}
              aria-current={activeTab === "all" ? "page" : undefined}
            >
              ALL
            </button>

            <button
              onClick={() => setActiveTab("concept")}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded ${activeTab === "concept" ? "bg-electric-blue text-black" : "text-slate-400 hover:text-white"}`}
            >
              CONCEPT
            </button>

            <button
              onClick={() => setActiveTab("stage")}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded ${activeTab === "stage" ? "bg-electric-blue text-black" : "text-slate-400 hover:text-white"}`}
            >
              STAGE
            </button>

            <button
              onClick={() => setActiveTab("behind-the-scenes")}
              className={`px-4 py-2 text-sm font-medium transition-colors duration-300 rounded ${activeTab === "behind-the-scenes" ? "bg-electric-blue text-black" : "text-slate-400 hover:text-white"}`}
            >
              BEHIND THE SCENES
            </button>
          </div>

          {/* Gallery Images */}
          {filteredImages.map((image, index) => (
            <div
              key={image.src}
              className="group relative"
              style={{ width: "100%" }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="gallery-image w-full h-[250px] object-cover transition-all duration-500 group-hover:scale-105 group-hover:opacity-95 rounded-lg"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};