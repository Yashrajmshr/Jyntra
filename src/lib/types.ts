export type EnquiryStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "PROPOSAL" | "CLOSED";

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  company?: string;
  websiteUrl?: string;
  service: string;
  budgetInr: string;
  timeline: string;
  description: string;
  attachmentName?: string;
  attachmentSize?: number;
  consent: boolean;
  status: EnquiryStatus;
  source: string;
  notes?: string;
  emailDelivered: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  tags: string[];
  status: string;
  featured: boolean;
  attribution: string;
  summary: string;
  problem: string;
  solution: string;
  features: string[];
  technologies: string[];
  architectureNote: string;
  architectureNodes: { layer: string; items: string[] }[];
  workflowSteps: string[];
  repoUrl?: string;
  liveUrl?: string;
  coverImage: string;
  order: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  authorName: string;
  readingTime: string;
  coverImage: string;
  tags: string[];
  featured: boolean;
  published: boolean;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  designation?: string;
  bio?: string;
  skills: string[];
  stack: string[];
  experience?: string;
  email?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  photoUrl?: string;
  verified: boolean;
  published: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  icon: string;
  routePath: string;
  image?: string;
  order: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface MediaAsset {
  id: string;
  title: string;
  url: string;
  type: "image" | "video";
  alt?: string;
  category?: string;
  createdAt: string;
}

export interface SiteContentItem {
  id: string;
  key: string;
  value: string;
  section: string;
  updatedAt: string;
}

export interface SeoSetting {
  id: string;
  route: string;
  title: string;
  description: string;
  ogImage?: string;
  canonical?: string;
  updatedAt: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  published: boolean;
  createdAt: string;
}

export interface ClientLogoItem {
  id: string;
  name: string;
  logoUrl: string;
  website?: string;
  published: boolean;
  order: number;
  createdAt: string;
}

export interface CreativeConcept {
  id: string;
  title: string;
  category: string;
  aspect: "wide" | "tall" | "square";
  image: string;
  description: string;
  deliverables: string[];
}

export interface JyntraDatabase {
  enquiries: ContactEnquiry[];
  projects: ProjectItem[];
  blogs: BlogPost[];
  team: TeamMember[];
  services: ServiceItem[];
  media: MediaAsset[];
  content: SiteContentItem[];
  seo: SeoSetting[];
  testimonials: TestimonialItem[];
  clientLogos: ClientLogoItem[];
}
