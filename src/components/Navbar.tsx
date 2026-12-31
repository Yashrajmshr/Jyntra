"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Globe,
  Smartphone,
  TrendingUp,
  Search,
  Share2,
  Target,
  Layers,
  Film,
  Menu,
  X,
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { serviceLinks, siteConfig, verifiedSocialEntries } from "@/lib/config";
import { cn } from "@/lib/utils";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "website-development": Globe,
  "app-development": Smartphone,
  "digital-marketing": TrendingUp,
  seo: Search,
  "social-media-marketing": Share2,
  "google-ads": Target,
  "meta-ads": Layers,
  "video-editing": Film,
};

const socialIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  GitHub: Github,
  LinkedIn: Linkedin,
  Instagram: Instagram,
  YouTube: Youtube,
};

const quickSearchItems = [
  ...serviceLinks.map((s) => ({ title: s.title, href: s.href, type: "Service", desc: s.description })),
  { title: "Portfolio", href: "/portfolio", type: "Page", desc: "Real software, AI, and automation projects." },
  { title: "Attendify Case Study", href: "/portfolio/attendify", type: "Project", desc: "Rotating QR & geofenced attendance platform." },
  { title: "Space & Ladder Case Study", href: "/portfolio/space-and-ladder", type: "Project", desc: "Interactive modular kitchen configurator." },
  { title: "Aashima ERP Case Study", href: "/portfolio/aashima-erp", type: "Project", desc: "Boutique management ERP (in development)." },
  { title: "Beemer Case Study", href: "/portfolio/beemer", type: "Project", desc: "Offline sequential QR file transfer." },
  { title: "Legal Document Summarizer", href: "/portfolio/legal-document-summarizer", type: "Project", desc: "PyTorch BART transformer NLP summarizer." },
  { title: "Accident Severity Prediction", href: "/portfolio/accident-severity-prediction", type: "Project", desc: "XGBoost crash severity classifier." },
  { title: "House Price Prediction", href: "/portfolio/house-price-prediction", type: "Project", desc: "FastAPI + XGBoost 5-city housing demo." },
  { title: "Blogs & Insights", href: "/blogs", type: "Page", desc: "Original articles on AI, SEO, web, and marketing." },
  { title: "About Jyntra", href: "/about", type: "Page", desc: "Our engineering + creative agency approach." },
  { title: "Our Team", href: "/team", type: "Page", desc: "Meet the builders behind Jyntra." },
  { title: "Contact / Start a Project", href: "/contact", type: "Page", desc: "Submit your project brief and budget." },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [megaOpen, setMegaOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState<string>(serviceLinks[0].slug);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
        setSearchOpen(false);
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const activePreview = serviceLinks.find((s) => s.slug === hoveredService) ?? serviceLinks[0];

  const filteredSearch = quickSearchItems.filter((item) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.title.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q)
    );
  });

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About Us", href: "/about" },
    { label: "Our Team", href: "/team" },
    { label: "Blogs", href: "/blogs" },
  ];

  const tickerText =
    "Full-Stack Web & Mobile Apps  •  AI & Business Automation  •  SEO, AEO & GEO  •  Google & Meta Ads  •  Creative Video Production  •  Open for New Projects";

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Level 1: Yellow Top Utility & Ticker Bar */}
      <div
        className={cn(
          "bg-[#FFDA00] text-[#080808] border-b border-black/10 transition-all duration-300 overflow-hidden",
          scrolled ? "h-0 opacity-0" : "h-9 opacity-100"
        )}
      >
        <div className="mx-auto flex h-9 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 text-[11px] font-bold">
          {/* Animated announcement ticker */}
          <div className="min-w-0 flex-1 overflow-hidden">
            <div className="animate-marquee-fast flex items-center gap-8 whitespace-nowrap uppercase tracking-wider">
              <span>{tickerText}</span>
              <span aria-hidden="true">{tickerText}</span>
            </div>
          </div>

          {/* Right utility links */}
          <div className="hidden md:flex shrink-0 items-center gap-4 border-l border-black/15 pl-4">
            <Link href="/blogs" className="hover:underline uppercase tracking-wider">
              Blog
            </Link>
            <Link href="/contact" className="hover:underline uppercase tracking-wider">
              Contact
            </Link>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <Mail className="h-3 w-3" />
              {siteConfig.contactEmail}
            </a>
            {verifiedSocialEntries.length > 0 && (
              <div className="flex items-center gap-2 border-l border-black/15 pl-3">
                {verifiedSocialEntries.map(({ label, href }) => {
                  const Icon = socialIconMap[label];
                  return (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="hover:opacity-70 transition-opacity"
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Level 2: Sticky Black Main Navigation */}
      <div
        ref={megaRef}
        onMouseLeave={() => setMegaOpen(false)}
        className={cn(
          "relative w-full border-b transition-colors duration-300",
          scrolled
            ? "bg-[#080808]/95 backdrop-blur-md border-white/15"
            : "bg-[#080808] border-white/10"
        )}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
        >
          <Link href="/" aria-label="Jyntra Home" className="shrink-0">
            <BrandLogo />
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium">
            <Link
              href="/"
              className={cn(
                "transition-colors hover:text-[#FFDA00]",
                pathname === "/" ? "text-[#FFDA00]" : "text-white/90"
              )}
            >
              Home
            </Link>

            {/* Services Mega Menu Trigger */}
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((v) => !v)}
              aria-expanded={megaOpen}
              className={cn(
                "inline-flex items-center gap-1 transition-colors hover:text-[#FFDA00] cursor-pointer",
                pathname.startsWith("/services") || megaOpen ? "text-[#FFDA00]" : "text-white/90"
              )}
            >
              Services
              <ChevronDown
                className={cn("h-4 w-4 transition-transform duration-200", megaOpen && "rotate-180")}
              />
            </button>

            {navLinks.slice(1).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "transition-colors hover:text-[#FFDA00]",
                  pathname === link.href || pathname.startsWith(`${link.href}/`)
                    ? "text-[#FFDA00]"
                    : "text-white/90"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search website (Ctrl+K)"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/90 hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors"
            >
              Start a Project
              <ArrowUpRight className="h-4 w-4" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile navigation menu"
              className="flex lg:hidden h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFDA00] hover:text-[#FFDA00] transition-colors cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>

        {/* Mega Menu Dropdown */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="hidden lg:block absolute left-0 right-0 top-full border-b border-white/15 bg-[#0D0D0D] shadow-2xl"
            >
              <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-6 px-8 py-8">
                <div className="col-span-8 grid grid-cols-2 gap-3">
                  {serviceLinks.map((service) => {
                    const Icon = iconMap[service.slug] ?? Globe;
                    const active = hoveredService === service.slug;
                    return (
                      <Link
                        key={service.slug}
                        href={service.href}
                        onMouseEnter={() => setHoveredService(service.slug)}
                        onClick={() => setMegaOpen(false)}
                        className={cn(
                          "group flex items-start gap-3.5 rounded-xl border p-3.5 transition-all",
                          active
                            ? "border-[#FFDA00]/60 bg-[#171717]"
                            : "border-white/5 bg-transparent hover:border-white/15 hover:bg-[#141414]"
                        )}
                      >
                        <div
                          className={cn(
                            "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors",
                            active
                              ? "bg-[#FFDA00] text-[#080808]"
                              : "bg-white/5 text-[#FFDA00] group-hover:bg-[#FFDA00] group-hover:text-[#080808]"
                          )}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display text-sm font-bold text-white group-hover:text-[#FFDA00] transition-colors">
                              {service.title}
                            </span>
                            <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-[#A5A5A5]">
                              {service.category}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#A5A5A5] line-clamp-2">
                            {service.description}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>

                {/* Interactive Image Preview Column */}
                <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#141414] p-4">
                  <div>
                    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/10 bg-[#080808]">
                      <img
                        src={activePreview.image}
                        alt={activePreview.title}
                        className="h-full w-full object-cover transition-transform duration-500"
                      />
                    </div>
                    <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-[#FFDA00]">
                      {activePreview.category}
                    </p>
                    <h4 className="mt-1 font-display text-lg font-bold text-white">
                      {activePreview.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A5A5A5]">
                      {activePreview.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                    <Link
                      href="/services"
                      onClick={() => setMegaOpen(false)}
                      className="text-xs font-semibold text-white/80 hover:text-[#FFDA00] transition-colors"
                    >
                      All Services Hub
                    </Link>
                    <Link
                      href={activePreview.href}
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#FFDA00] hover:text-white transition-colors"
                    >
                      Explore <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Full-Screen Animated Mobile Navigation Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex flex-col bg-[#080808] lg:hidden overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-white/10 px-5">
              <Link href="/" onClick={() => setMobileOpen(false)}>
                <BrandLogo />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 px-6 py-8">
              <div className="flex flex-col gap-3">
                {[...navLinks, { label: "All Services", href: "/services" }].map((item, idx) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between border-b border-white/10 py-3 font-display text-3xl font-bold text-white hover:text-[#FFDA00]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-6 w-6 text-[#FFDA00]" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#FFDA00]">
                  Capabilities
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {serviceLinks.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-xl border border-white/10 bg-[#141414] px-4 py-3 text-sm font-medium text-white hover:border-[#FFDA00]"
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFDA00] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-[#080808]"
                >
                  Start a Project <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="text-center text-xs text-[#A5A5A5]"
                >
                  {siteConfig.contactEmail}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Modal */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 z-[96] flex items-start justify-center bg-black/80 p-4 pt-20 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Search Jyntra"
          >
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl overflow-hidden rounded-2xl border border-white/15 bg-[#111111] shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
                <Search className="h-5 w-5 text-[#FFDA00]" />
                <input
                  type="text"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && filteredSearch[0]) {
                      router.push(filteredSearch[0].href);
                      setSearchOpen(false);
                    }
                  }}
                  placeholder="Search services, projects, articles, or pages..."
                  className="w-full bg-transparent text-sm text-white placeholder:text-[#777] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="rounded-md border border-white/15 px-2 py-1 text-[10px] font-bold uppercase text-[#A5A5A5] hover:text-white cursor-pointer"
                >
                  ESC
                </button>
              </div>
              <div className="max-h-[60vh] overflow-y-auto p-3">
                {filteredSearch.length === 0 ? (
                  <p className="py-10 text-center text-sm text-[#A5A5A5]">
                    No matches for &ldquo;{query}&rdquo;. Try &ldquo;SEO&rdquo;, &ldquo;Attendify&rdquo;, or &ldquo;App&rdquo;.
                  </p>
                ) : (
                  filteredSearch.map((item) => (
                    <Link
                      key={item.href + item.title}
                      href={item.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-4 rounded-xl px-3.5 py-3 hover:bg-[#1C1C1C] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-white">
                            {item.title}
                          </span>
                          <span className="rounded bg-[#FFDA00]/15 px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#FFDA00]">
                            {item.type}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs text-[#A5A5A5]">{item.desc}</p>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A5A5A5]" />
                    </Link>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
