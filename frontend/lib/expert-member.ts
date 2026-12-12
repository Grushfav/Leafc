import type { ExpertDraft } from "@/lib/cms/types";
import type { ExpertProfile } from "@/lib/experts";

export type ExpertMember = {
  slug: string;
  name: string;
  title: string;
  initials: string;
  portrait: "male" | "female";
  photoSrc?: string;
  email?: string;
  linkedin?: string;
  summary?: string;
  specialistAreas?: string[];
  experience?: string[];
  qualifications?: string[];
  memberships?: string[];
  published: boolean;
};

export function expertFromProfile(expert: ExpertProfile): ExpertMember {
  return {
    slug: expert.slug,
    name: expert.name,
    title: expert.title,
    initials: expert.initials,
    portrait: expert.portrait,
    photoSrc: expert.photoSrc,
    email: expert.email,
    linkedin: expert.linkedin,
    summary: expert.summary,
    specialistAreas: expert.specialistAreas,
    experience: expert.experience,
    qualifications: expert.qualifications,
    memberships: expert.memberships,
    published: expert.published,
  };
}

export function expertFromDraft(
  expert: ExpertDraft,
  photoSrc?: string | null,
): ExpertMember {
  return {
    slug: expert.slug,
    name: expert.name,
    title: expert.title,
    initials: expert.initials ?? expert.name.slice(0, 2),
    portrait: expert.portrait ?? "male",
    photoSrc: photoSrc ?? expert.photoUrl ?? undefined,
    email: expert.email ?? undefined,
    linkedin: expert.linkedin ?? undefined,
    summary: expert.summary ?? undefined,
    specialistAreas: expert.specialistAreas,
    experience: expert.experience,
    qualifications: expert.qualifications,
    memberships: expert.memberships,
    published: expert.published,
  };
}
