export interface NavLink {
  id: string;
  label: string;
  /** External page path (e.g. "/verify/"). When set, the link navigates instead of smooth-scrolling. */
  href?: string;
}

export interface TrainingPage {
  slug: string;
  title: string;
  description: string;
  audience: string;
  intro: string;
  programId?: string;
  sections: {title: string; text: string}[];
  preparation: string;
  articleSlug?: string;
}

export interface Sector {
  id: string;
  name: string;
  /** one-line problem statement, in the sector's own terms */
  headline: string;
  summary: string;
  /** concrete things NATDS builds or teaches for this sector */
  useCases: {title: string; detail: string}[];
  /** who we've worked with in this sector (only real engagements) */
  proof?: string;
  engagement: string;
  waText: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
}

export interface TrainingProgram {
  id: string;
  title: string;
  description: string;
  target: string;
  duration: string;
  format?: string;
  detailSlug?: string;
  intakeNote?: string;
  featured?: boolean;
  status?: {
    kind: "live" | "upcoming";
    ne: string;
    en: string;
    joinNe: string;
    joinEn: string;
  };
  syllabus: string[];
  waText: string;
  waNumber?: string;
  waDisplay?: string;
}

export interface FieldNote {
  id: string;
  /** slug used for the article URL and the read-more link */
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  /** primary SEO keywords this note targets (used for meta/labels) */
  keywords: string[];
}

export interface FeedbackItem {
  name: string;
  src: string;
  poster?: string;
  role?: string;
  org?: string;
  sectorId?: string;
  duration?: string;
  summary?: string;
  aspect?: "portrait" | "landscape";
  /** ISO-8601 date ("YYYY-MM-DD") used for VideoObject structured data */
  uploadDate?: string;
}

export interface CampaignVideo {
  id: string;
  title: string;
  src: string;
  poster: string;
  aspect: "portrait" | "landscape";
  duration?: string;
  caption?: string;
  sectorId?: string;
  /** ISO-8601 date ("YYYY-MM-DD") used for VideoObject structured data */
  uploadDate?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface EventItem {
  id: string;
  title: string;
  sector: string;
  location: string;
  note: string;
  /** Optional label shown on the gallery album, e.g. "December 2026". */
  date?: string;
  /** Optional organisation logo shown beside the album title. */
  logo?: string;
  /** Set when the logo is a dark-background lockup and needs a night plate. */
  logoDark?: boolean;
  imagePaths: string[];
  /** Optional clips rendered under the album photos. */
  videoPaths?: string[];
  /** Participant feedback clips shown as social proof. */
  feedback?: FeedbackItem[];
  /** Certificate handover photos shown in the album's certification block. */
  certificatePaths?: string[];
  /** Participant names shown on the album — names only, never emails. */
  participants?: string[];
}

export interface ApproachPoint {
  id: string;
  title: string;
  duration: string;
  description: string;
}

export interface HeroMedia {
  poster: string;
  video: string;
  videoPoster?: string;
  /** set true once a real file exists at /videos/hero.mp4 */
  videoActive?: boolean;
}

export interface MediaSlotProps {
  src: string;
  alt?: string;
  poster?: string;
  className?: string;
  placeholderLabel?: string;
}
