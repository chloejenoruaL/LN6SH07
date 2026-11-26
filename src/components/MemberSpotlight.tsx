import React from "react";
import { Member } from "../types/member";

type MemberSpotlightProps = {
  selectedMember: Member | null;
  members: Member[];
  onMemberSelect: (member: Member) => void;
};

export const MemberSpotlight: React.FC<MemberSpotlightProps> = ({
  selectedMember,
  members,
  onMemberSelect,
}) => {
  if (!selectedMember) {
    return null;
  }

  const member = selectedMember;

  return (
    <section
      id="members"
      className="py-24 px-6 bg-slate-950"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold metallic-silver mb-4">
              {member.stageName}
            </h3>
            <p className="text-slate-400 text-lg leading-relaxed">
              {member.bio}
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">Position</h4>
              <p className="text-slate-300">{member.position}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">Birthday</h4>
              <p className="text-slate-300">{member.birthday}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">Height</h4>
              <p className="text-slate-300">{member.height}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">MBTI</h4>
              <p className="text-slate-300">{member.mbti}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">Date Joined</h4>
              <p className="text-slate-300">{member.dateJoined}</p>
            </div>

            <div>
              <h4 className="text-sm font-medium metallic-silver mb-2">Debut Date</h4>
              <p className="text-slate-300">{member.debutDate}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};