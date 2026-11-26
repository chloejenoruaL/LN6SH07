export interface MemberImage {
  src: string;
  category: "concept" | "stage" | "behind-the-scenes";
  alt: string;
}

export interface Member {
  id: string;
  stageName: string;
  fullName: string;
  position: string;
  birthday: string;
  dateJoined: string;
  debutDate: string;
  height: string;
  mbti: string;
  bio: string;
  facts: string[];
  portrait: string;
  images: MemberImage[];
}