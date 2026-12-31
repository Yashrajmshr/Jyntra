import type { Metadata } from "next";
import { BlogExplorer } from "@/components/BlogExplorer";
import { SectionEyebrow } from "@/components/MotionPrimitives";
import { readDb } from "@/lib/store";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blogs & Insights",
  description:
    "Original articles on AI, machine learning, website development, app development, SEO, AEO, GEO, digital marketing, social media, and business automation.",
};

export default async function BlogsPage() {
  const db = await readDb();
  const posts = db.blogs
    .filter((b) => b.published)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());

  return (
    <>
      <section className="border-b border-white/10 bg-[#080808] py-20 lg:py-28 editorial-grid">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <SectionEyebrow label="Jyntra Journal" />
          <h1 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight">
            Ideas, playbooks &amp; <span className="text-[#FFDA00]">honest analysis.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base sm:text-lg text-[#CCCCCC]">
            Original engineering and growth writing covering AI SEO/AEO/GEO, Next.js speed,
            automation, Meta/Google Ads, mobile stacks, and machine learning deployment.
          </p>
        </div>
      </section>

      <section className="bg-[#0D0D0D] py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <BlogExplorer posts={posts} />
        </div>
      </section>
    </>
  );
}
