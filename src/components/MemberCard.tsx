import React from "react";
import { Member } from "../types/member";

type MemberCardProps = {
  member: Member;
  isSelected: boolean;
  onSelect: () => void;
};

export const MemberCard: React.FC<MemberCardProps> = ({
  member,
  isSelected,
  onSelect,
}) => {
  const [isHovering, setIsHovering] = React.useState(false);

  return (
    <div
      className={`member-card cursor-pointer transition-all duration-500 ${isSelected ? "shadow-xl" : ""} ${isHovering ? "scale-[1.02]" : "scale-[1]"}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-label={`Select ${member.stageName}`}
    >
      <img
        src={member.portrait}
        alt={member.stageName}
        className="portrait w-full h-[400px] object-cover transition-transform duration-500 ${isHovering ? "scale-105" : "scale-100"} glow-electric"
      />
      <div className="overlay-gradient"></div>
      <div className="card-info">
        <h3 className="stage-name metallic-silver text-xl md:text-2xl">{member.stageName}</h3>
        <p className="position text-slate-400 text-sm md:text-base">{member.position}</p>
      </div>
    </div>
  );
};