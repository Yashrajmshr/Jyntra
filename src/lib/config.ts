export const siteConfig = {
  name: "Jyntra",
  tagline: "We Build Brands That Move.",
  description:
    "Jyntra brings technology, software engineering, artificial intelligence, creative production, and performance marketing together to build digital products and campaigns that help businesses grow.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "yashraj.mishra.dev@gmail.com",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/[^0-9]/g, ""),
  socials: {
    github: process.env.NEXT_PUBLIC_GITHUB_URL || "https://github.com/Yashrajmshr",
    instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
    linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL || "",
    youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL || "",
  },
  colors: {
    black: "#080808",
    yellow: "#FFDA00",
    white: "#FFFFFF",
    charcoal: "#171717",
    light: "#F5F5F5",
    grey: "#A5A5A5",
  },
};

export const serviceLinks = [
  {
    title: "Website Development",
    slug: "website-development",
    href: "/services/website-development",
    category: "Engineering",
    description: "Custom web apps, e-commerce, Shopify, WordPress, ERP, CRM, and AI automation.",
    image: "/images/real-dev.jpg",
  },
  {
    title: "App Development",
    slug: "app-development",
    href: "/services/app-development",
    category: "Engineering",
    description: "Android, iOS, Flutter, React Native, enterprise, and AI-powered mobile apps.",
    image: "/images/real-mobile.jpg",
  },
  {
    title: "Digital Marketing",
    slug: "digital-marketing",
    href: "/services/digital-marketing",
    category: "Growth",
    description: "Full-funnel performance marketing, CRO, content, automation, and lead generation.",
    image: "/images/real-dm.jpg",
  },
  {
    title: "Search Engine Optimization",
    slug: "seo",
    href: "/services/seo",
    category: "Growth",
    description: "On-page, off-page, technical, local, e-commerce, and AI SEO (AEO & GEO).",
    image: "/images/real-ai.jpg",
  },
  {
    title: "Social Media Marketing",
    slug: "social-media-marketing",
    href: "/services/social-media-marketing",
    category: "Growth",
    description: "Content creation, reels, platform strategy, community, influencer & UGC marketing.",
    image: "/images/real-social.jpg",
  },
  {
    title: "Google Ads Management",
    slug: "google-ads",
    href: "/services/google-ads",
    category: "Paid Media",
    description: "Search, Display, YouTube, Shopping, Performance Max, and ROAS optimization.",
    image: "/images/real-dev.jpg",
  },
  {
    title: "Meta Ads Management",
    slug: "meta-ads",
    href: "/services/meta-ads",
    category: "Paid Media",
    description: "Facebook & Instagram ads, Pixel, Conversions API, A/B testing, and retargeting.",
    image: "/images/real-mobile.jpg",
  },
  {
    title: "Video Editing",
    slug: "video-editing",
    href: "/services/video-editing",
    category: "Creative",
    description: "Cinematic edits, Reels, Shorts, motion graphics, color grading, VFX & AI video.",
    image: "/images/real-social.jpg",
  },
] as const;

export const verifiedSocialEntries = [
  { label: "GitHub", href: siteConfig.socials.github },
  { label: "LinkedIn", href: siteConfig.socials.linkedin },
  { label: "Instagram", href: siteConfig.socials.instagram },
  { label: "YouTube", href: siteConfig.socials.youtube },
].filter((item) => Boolean(item.href));
