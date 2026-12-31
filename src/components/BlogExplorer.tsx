"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Clock, ArrowUpRight } from "lucide-react";
import type { BlogPost } from "@/lib/types";
import { formatDate, cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Artificial Intelligence",
  "Machine Learning",
  "Website Development",
  "App Development",
  "SEO",
  "Digital Marketing",
  "Social Media",
  "Business Automation",
  "E-Commerce",
  "Technology Trends",
];

export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const activeCategories = CATEGORIES.filter(
    (c) => c === "All" || posts.some((p) => p.category === c)
  );

  const filtered = posts.filter((post) => {
    const matchesCat = category === "All" || post.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      post.title.toLowerCase().includes(q) ||
      post.excerpt.toLowerCase().includes(q) ||
      post.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  const featured = category === "All" && !query ? posts.find((p) => p.featured) : null;
  const gridPosts = featured ? filtered.filter((p) => p.id !== featured.id) : filtered;

  return (
    <div className="space-y-12">
      {/* Search & Category Filters */}
      <div className="flex flex-col gap-5">
        <div className="relative max-w-lg">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#FFDA00]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles, topics, or keywords..."
            className="w-full rounded-full border border-white/15 bg-[#121212] py-3 pl-11 pr-5 text-sm text-white placeholder:text-[#777] focus:border-[#FFDA00] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {activeCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
                category === cat
                  ? "border-[#FFDA00] bg-[#FFDA00] text-[#080808]"
                  : "border-white/15 bg-[#121212] text-[#A5A5A5] hover:border-white/40 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Featured Article */}
      {featured && (
        <article className="group grid grid-cols-1 overflow-hidden rounded-3xl border border-[#FFDA00]/45 bg-[#121212] lg:grid-cols-12">
          <Link href={`/blogs/${featured.slug}`} className="lg:col-span-6 block bg-[#080808]">
            <img
              src={featured.coverImage}
              alt={featured.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </Link>
          <div className="lg:col-span-6 flex flex-col justify-center p-8 lg:p-12">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider">
              <span className="rounded-full bg-[#FFDA00] px-3 py-1 text-[#080808]">Featured</span>
              <span className="text-[#FFDA00]">{featured.category}</span>
              <span className="inline-flex items-center gap-1 text-[#A5A5A5]">
                <Clock className="h-3.5 w-3.5" /> {featured.readingTime}
              </span>
            </div>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
              <Link href={`/blogs/${featured.slug}`}>{featured.title}</Link>
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#CCCCCC]">
              {featured.excerpt}
            </p>
            <div className="mt-6 flex items-center justify-between text-xs text-[#A5A5A5]">
              <span>
                By <strong className="text-white">{featured.authorName}</strong> •{" "}
                {formatDate(featured.publishedAt)}
              </span>
              <Link
                href={`/blogs/${featured.slug}`}
                className="inline-flex items-center gap-1 font-extrabold uppercase tracking-wider text-[#FFDA00]"
              >
                Read Article <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </article>
      )}

      {/* Articles Grid */}
      {gridPosts.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-12 text-center text-sm text-[#A5A5A5]">
          No articles matched your search. Try another keyword or category.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gridPosts.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#121212] hover:border-[#FFDA00]/60 transition-colors"
            >
              <Link href={`/blogs/${post.slug}`} className="block aspect-[16/9] bg-[#080808] overflow-hidden">
                <img
                  src={post.coverImage}
                  loading="lazy"
                  decoding="async"
                  alt={post.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider">
                  <span className="text-[#FFDA00]">{post.category}</span>
                  <span className="inline-flex items-center gap-1 text-[#A5A5A5]">
                    <Clock className="h-3.5 w-3.5" /> {post.readingTime}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                  <Link href={`/blogs/${post.slug}`}>{post.title}</Link>
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A5A5A5] line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-5 flex items-center justify-between border-t border-white/10 text-xs text-[#A5A5A5]">
                  <span>{formatDate(post.publishedAt)}</span>
                  <Link
                    href={`/blogs/${post.slug}`}
                    className="inline-flex items-center gap-1 font-bold text-white group-hover:text-[#FFDA00]"
                  >
                    Read <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
