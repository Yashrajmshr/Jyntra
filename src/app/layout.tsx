import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, Poppins, Inter } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  SmoothScrollProvider,
  BrandPreloader,
  ScrollProgressBar,
  CustomCursor,
  FloatingContactWidget,
} from "@/components/SiteChrome";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Jyntra — We Build Brands That Move | Technology, AI & Digital Marketing",
    template: "%s | Jyntra",
  },
  description: siteConfig.description,
  keywords: [
    "Jyntra",
    "website development",
    "app development",
    "artificial intelligence",
    "business automation",
    "digital marketing",
    "SEO",
    "AEO",
    "GEO",
    "Google Ads",
    "Meta Ads",
    "social media marketing",
    "video editing",
  ],
  authors: [{ name: "Jyntra" }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: "Jyntra",
    title: "Jyntra — We Build Brands That Move.",
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Jyntra — We Build Brands That Move.",
    description: siteConfig.description,
  },
  alternates: {
    canonical: siteConfig.url,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.contactEmail,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    sameAs: [
      siteConfig.socials.github,
      siteConfig.socials.linkedin,
      siteConfig.socials.instagram,
      siteConfig.socials.youtube,
    ].filter(Boolean),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${poppins.variable} ${inter.variable}`}
    >
      <body className="bg-[#080808] text-white antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <SmoothScrollProvider>
          <BrandPreloader />
          <ScrollProgressBar />
          <CustomCursor />
          <Navbar />
          <main id="main-content" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingContactWidget />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
