import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ChevronRight, Clock, Share2 } from "lucide-react";
import { readDb } from "@/lib/store";
import { siteConfig } from "@/lib/config";
import { formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const db = await readDb();
  const post = db.blogs.find((b) => b.slug === slug && b.published);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `${siteConfig.url}/blogs/${post.slug}` },
  };
}

function renderMarkdownBlocks(markdown: string) {
  const blocks = markdown.split(/\n\n+/);
  return blocks.map((block, idx) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={idx} className="mt-10 font-display text-2xl sm:text-3xl font-bold text-white">
          {trimmed.replace(/^##\s+/, "")}
        </h2>
      );
    }
    if (trimmed.startsWith("> ")) {
      return (
        <blockquote
          key={idx}
          className="my-6 rounded-r-2xl border-l-4 border-[#FFDA00] bg-[#141414] px-6 py-4 text-base italic text-white"
        >
          {trimmed.replace(/^>\s+/, "")}
        </blockquote>
      );
    }
    if (trimmed.split("\n").every((line) => /^(\d+\.|-)\s+/.test(line.trim()))) {
      const isOrdered = /^\d+\.\s+/.test(trimmed);
      const items = trimmed.split("\n").map((l) => l.replace(/^(\d+\.|-)\s+/, ""));
      const ListTag = isOrdered ? "ol" : "ul";
      return (
        <ListTag
          key={idx}
          className={`my-4 space-y-2.5 pl-6 text-base leading-relaxed text-[#CCCCCC] ${
            isOrdered ? "list-decimal" : "list-disc"
          }`}
        >
          {items.map((item, i) => (
            <li
              key={i}
              dangerouslySetInnerHTML={{
                __html: item
                  .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white'>$1</strong>")
                  .replace(/`(.*?)`/g, "<code class='rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#FFDA00]'>$1</code>"),
              }}
            />
          ))}
        </ListTag>
      );
    }
    return (
      <p
        key={idx}
        className="my-4 text-base leading-relaxed text-[#CCCCCC]"
        dangerouslySetInnerHTML={{
          __html: trimmed
            .replace(/\*\*(.*?)\*\*/g, "<strong class='text-white'>$1</strong>")
            .replace(/`(.*?)`/g, "<code class='rounded bg-white/10 px-1.5 py-0.5 text-sm text-[#FFDA00]'>$1</code>"),
        }}
      />
    );
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const db = await readDb();
  const allPosts = db.blogs.filter((b) => b.published);
  const post = allPosts.find((b) => b.slug === slug);

  if (!post) notFound();

  const related = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3);
  const articleUrl = `${siteConfig.url}/blogs/${post.slug}`;

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    author: { "@type": "Person", name: post.authorName },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    datePublished: post.publishedAt,
    mainEntityOfPage: articleUrl,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="bg-[#080808] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#A5A5A5]">
            <Link href="/" className="hover:text-white">Home</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/blogs" className="hover:text-white">Blogs</Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="text-[#FFDA00] truncate max-w-[240px]">{post.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
            <span className="rounded-full bg-[#FFDA00] px-3 py-1 text-[#080808]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#A5A5A5]">
              <Clock className="h-3.5 w-3.5" /> {post.readingTime}
            </span>
            <span className="text-[#A5A5A5]">{formatDate(post.publishedAt)}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.02] text-white">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-[#CCCCCC]">{post.excerpt}</p>
          <p className="mt-4 text-sm text-[#A5A5A5]">
            Written by <strong className="text-white">{post.authorName}</strong>
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/15 bg-[#121212]">
            <img src={post.coverImage} alt={post.title} className="aspect-[16/9] w-full object-cover" />
          </div>

          <div className="mt-10">{renderMarkdownBlocks(post.content)}</div>

          {/* Share & Tags */}
          <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3 py-1 text-xs text-[#CCCCCC]"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 text-[#A5A5A5] mr-1">
                <Share2 className="h-3.5 w-3.5" /> Share:
              </span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-3 py-1 font-bold text-white hover:border-[#FFDA00] hover:text-[#FFDA00]"
              >
                LinkedIn
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(articleUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 px-3 py-1 font-bold text-white hover:border-[#FFDA00] hover:text-[#FFDA00]"
              >
                X
              </a>
            </div>
          </div>

          <div className="mt-10">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#FFDA00] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> Back to All Articles
            </Link>
          </div>
        </div>
      </article>

      <section className="border-t border-white/10 bg-[#0D0D0D] py-16">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-white">Related Articles</h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/blogs/${item.slug}`}
                className="group rounded-2xl border border-white/10 bg-[#121212] p-6 hover:border-[#FFDA00]/60 transition-colors"
              >
                <p className="text-[11px] font-bold uppercase text-[#FFDA00]">{item.category}</p>
                <h3 className="mt-2 font-display text-lg font-bold text-white group-hover:text-[#FFDA00]">
                  {item.title}
                </h3>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#A5A5A5]">
                  Read <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
