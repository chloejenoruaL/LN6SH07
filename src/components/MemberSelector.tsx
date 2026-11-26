import React from "react";
import { Member } from "../types/member";
import { MemberCard } from "./MemberCard";

type MemberSelectorProps = {
  members: Member[];
  onMemberSelect: (member: Member) => void;
};

export const MemberSelector: React.FC<MemberSelectorProps> = ({
  members,
  onMemberSelect,
}) => {
  return (
    <div className="member-selector py-24 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {members.map((member) => (
          <MemberCard
            key={member.id}
            member={member}
            isSelected={false}
            onSelect={() => onMemberSelect(member)}
          />
        ))}
      </div>
    </div>
  );
};