"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Shield,
  LogOut,
  Plus,
  Trash2,
  Pencil,
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  X,
  Inbox,
  FolderKanban,
  FileText,
  Users,
  Briefcase,
  Image as ImageIcon,
  Settings,
  Globe,
  MessageSquareQuote,
  Award,
} from "lucide-react";
import { cn } from "@/lib/utils";

type TabKey =
  | "enquiries"
  | "projects"
  | "blogs"
  | "team"
  | "services"
  | "media"
  | "content"
  | "seo"
  | "testimonials"
  | "clientLogos";

const TABS: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: "enquiries", label: "Enquiries & Leads", icon: Inbox },
  { key: "projects", label: "Portfolio Projects", icon: FolderKanban },
  { key: "blogs", label: "Blog Posts", icon: FileText },
  { key: "team", label: "Team Members", icon: Users },
  { key: "services", label: "Services", icon: Briefcase },
  { key: "media", label: "Media Assets", icon: ImageIcon },
  { key: "content", label: "Site Content", icon: Settings },
  { key: "seo", label: "SEO Metadata", icon: Globe },
  { key: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { key: "clientLogos", label: "Client Logos", icon: Award },
];

const DEFAULT_TEMPLATES: Record<TabKey, Record<string, unknown>> = {
  enquiries: {
    fullName: "",
    email: "",
    mobile: "",
    service: "Website Development",
    budgetInr: "₹25,000 – ₹75,000",
    timeline: "1 Month",
    description: "",
    status: "NEW",
    notes: "",
    consent: true,
    source: "admin",
    emailDelivered: false,
  },
  projects: {
    slug: "new-project",
    title: "New Project Title",
    tagline: "Short summary tagline",
    category: "Web Development",
    tags: ["Web Development"],
    status: "Completed",
    featured: false,
    attribution: "Yashraj Mishra Team Portfolio Project",
    summary: "",
    problem: "",
    solution: "",
    features: [],
    technologies: ["React", "Next.js"],
    architectureNote: "",
    architectureNodes: [{ layer: "Frontend", items: ["Next.js"] }],
    workflowSteps: ["Discovery", "Build", "Launch"],
    repoUrl: "",
    liveUrl: "",
    coverImage: "/images/srv-web.svg",
    order: 99,
    published: true,
  },
  blogs: {
    slug: "new-article",
    title: "New Article Title",
    excerpt: "Short summary excerpt.",
    content: "## Heading\n\nWrite article content here.",
    category: "Technology Trends",
    authorName: "Yashraj Mishra",
    readingTime: "4 min read",
    coverImage: "/images/blog-nextjs.svg",
    tags: ["Technology"],
    featured: false,
    published: true,
    publishedAt: new Date().toISOString(),
  },
  team: {
    slug: "new-member",
    name: "Team Member Name",
    designation: "",
    bio: "",
    skills: [],
    stack: [],
    experience: "",
    email: "",
    githubUrl: "",
    linkedinUrl: "",
    portfolioUrl: "",
    photoUrl: "",
    verified: false,
    published: false,
    order: 10,
  },
  services: {
    slug: "new-service",
    title: "New Service",
    category: "Engineering",
    shortDescription: "",
    fullDescription: "",
    icon: "Globe",
    routePath: "/services",
    image: "/images/srv-web.svg",
    order: 10,
    published: true,
  },
  media: {
    title: "Asset Title",
    url: "/images/srv-web.svg",
    type: "image",
    alt: "",
    category: "General",
  },
  content: {
    key: "section.key",
    value: "Editable copy value",
    section: "Homepage",
  },
  seo: {
    route: "/example",
    title: "Page Title | Jyntra",
    description: "SEO meta description",
    ogImage: "",
    canonical: "",
  },
  testimonials: {
    name: "Verified Client Name",
    role: "Role",
    company: "Company",
    quote: "Verified testimonial text only.",
    published: false,
  },
  clientLogos: {
    name: "Verified Client",
    logoUrl: "/images/srv-web.svg",
    website: "",
    published: false,
    order: 1,
  },
};

function getDisplayTitle(tab: TabKey, item: Record<string, unknown>): string {
  return String(
    item.title || item.fullName || item.name || item.key || item.route || item.id || "Untitled"
  );
}

function getDisplayMeta(tab: TabKey, item: Record<string, unknown>): string {
  if (tab === "enquiries") return `${item.service || ""} • ${item.budgetInr || ""} • ${item.email || ""}`;
  if (tab === "projects") return `${item.category || ""} • ${item.status || ""} • ${item.slug || ""}`;
  if (tab === "blogs") return `${item.category || ""} • ${item.authorName || ""} • ${item.published ? "Published" : "Draft"}`;
  if (tab === "team") return `${item.designation || "Unpublished role"} • ${item.verified ? "Verified" : "Pending"}`;
  if (tab === "services") return `${item.category || ""} • ${item.routePath || ""}`;
  if (tab === "media") return `${item.type || "image"} • ${item.url || ""}`;
  if (tab === "content") return `${item.section || ""} • ${String(item.value || "").slice(0, 72)}`;
  if (tab === "seo") return `${item.description || ""}`.slice(0, 90);
  if (tab === "testimonials") return `${item.company || ""} • ${item.published ? "Published" : "Draft"}`;
  if (tab === "clientLogos") return `${item.website || "No URL"} • ${item.published ? "Published" : "Draft"}`;
  return "";
}

export function AdminClient() {
  const [authState, setAuthState] = useState<{
    loading: boolean;
    authenticated: boolean;
    configured: boolean;
    email?: string;
  }>({ loading: true, authenticated: false, configured: true });

  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [loginError, setLoginError] = useState("");
  const [activeTab, setActiveTab] = useState<TabKey>("enquiries");
  const [items, setItems] = useState<Record<string, unknown>[]>([]);
  const [loadingItems, setLoadingItems] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [jsonDraft, setJsonDraft] = useState("");

  const checkAuth = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/me");
      const data = await res.json();
      setAuthState({
        loading: false,
        authenticated: Boolean(data.authenticated),
        configured: Boolean(data.configured),
        email: data.email,
      });
    } catch {
      setAuthState({ loading: false, authenticated: false, configured: false });
    }
  }, []);

  const loadCollection = useCallback(async (tab: TabKey) => {
    setLoadingItems(true);
    try {
      const res = await fetch(`/api/admin/${tab}`);
      if (res.status === 401) {
        setAuthState((prev) => ({ ...prev, authenticated: false }));
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data.items) ? data.items : []);
    } catch {
      setFeedback({ type: "err", text: "Failed to load collection." });
    } finally {
      setLoadingItems(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authState.authenticated) {
      loadCollection(activeTab);
    }
  }, [authState.authenticated, activeTab, loadCollection]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loginForm),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Sign-in failed.");
      return;
    }
    setAuthState((prev) => ({ ...prev, authenticated: true, email: data.email }));
  };

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    setAuthState((prev) => ({ ...prev, authenticated: false, email: undefined }));
    setItems([]);
  };

  const openCreate = () => {
    setEditingId(null);
    setJsonDraft(JSON.stringify(DEFAULT_TEMPLATES[activeTab], null, 2));
    setEditorOpen(true);
  };

  const openEdit = (item: Record<string, unknown>) => {
    setEditingId(String(item.id));
    setJsonDraft(JSON.stringify(item, null, 2));
    setEditorOpen(true);
  };

  const handleSave = async () => {
    setFeedback(null);
    let parsed: Record<string, unknown>;
    try {
      parsed = JSON.parse(jsonDraft);
    } catch {
      setFeedback({ type: "err", text: "Invalid JSON syntax. Please check commas and quotes." });
      return;
    }

    const res = await fetch(`/api/admin/${activeTab}`, {
      method: editingId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editingId ? { ...parsed, id: editingId } : parsed),
    });
    const data = await res.json();
    if (!res.ok) {
      setFeedback({ type: "err", text: data.error || "Save failed." });
      return;
    }
    setEditorOpen(false);
    setFeedback({ type: "ok", text: editingId ? "Record updated." : "Record created." });
    loadCollection(activeTab);
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this record permanently?")) return;
    const res = await fetch(`/api/admin/${activeTab}?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setFeedback({ type: "ok", text: "Record deleted." });
      loadCollection(activeTab);
    } else {
      setFeedback({ type: "err", text: "Unable to delete record." });
    }
  };

  const handleEnquiryStatus = async (item: Record<string, unknown>, status: string) => {
    const res = await fetch("/api/admin/enquiries", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...item, status }),
    });
    if (res.ok) {
      setFeedback({ type: "ok", text: `Lead status updated to ${status}.` });
      loadCollection("enquiries");
    }
  };

  if (authState.loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-sm text-[#A5A5A5]">
        Checking admin session...
      </div>
    );
  }

  if (!authState.authenticated) {
    return (
      <div className="mx-auto max-w-md py-20 px-4">
        <div className="rounded-3xl border border-white/15 bg-[#121212] p-8">
          <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
            <Shield className="h-4 w-4" /> Protected Route
          </div>
          <h1 className="mt-3 font-display text-3xl font-bold text-white">Jyntra Admin Login</h1>
          <p className="mt-2 text-xs leading-relaxed text-[#A5A5A5]">
            Credentials are read exclusively from environment variables (`ADMIN_EMAIL`,
            `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`).
          </p>

          {!authState.configured && (
            <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-xs text-amber-200">
              Admin credentials are not set yet in this environment. Copy{" "}
              <code>.env.example</code> to <code>.env.local</code>, configure{" "}
              <code>ADMIN_EMAIL</code>, <code>ADMIN_PASSWORD</code>, and{" "}
              <code>ADMIN_SESSION_SECRET</code>, and restart the dev server.
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[#CCCCCC]">
                Admin Email
              </label>
              <input
                type="email"
                required
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FFDA00] focus:outline-none"
                placeholder="admin@jyntra.in"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-bold uppercase text-[#CCCCCC]">
                Password
              </label>
              <input
                type="password"
                required
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-[#080808] px-4 py-3 text-sm text-white focus:border-[#FFDA00] focus:outline-none"
                placeholder="••••••••••••"
              />
            </div>

            {loginError && (
              <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-full bg-[#FFDA00] py-3 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors cursor-pointer"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FFDA00]">
            Jyntra CMS &amp; Lead Desk
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-white">
            Admin Dashboard
          </h1>
          <p className="mt-1 text-xs text-[#A5A5A5]">Signed in as {authState.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => loadCollection(activeTab)}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-bold text-white hover:border-[#FFDA00] cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full border border-red-500/40 px-4 py-2 text-xs font-bold text-red-300 hover:bg-red-500/10 cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </div>

      {feedback && (
        <div
          className={cn(
            "mt-5 flex items-center justify-between rounded-xl border px-4 py-3 text-xs font-semibold",
            feedback.type === "ok"
              ? "border-[#FFDA00]/40 bg-[#FFDA00]/10 text-[#FFDA00]"
              : "border-red-500/40 bg-red-500/10 text-red-200"
          )}
        >
          <span className="inline-flex items-center gap-2">
            {feedback.type === "ok" ? <CheckCircle2 className="h-4 w-4" /> : <AlertCircle className="h-4 w-4" />}
            {feedback.text}
          </span>
          <button type="button" onClick={() => setFeedback(null)} className="cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Sidebar Tabs */}
        <aside className="lg:col-span-3 flex flex-wrap lg:flex-col gap-1.5">
          {TABS.map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-xs font-bold transition-colors cursor-pointer",
                activeTab === key
                  ? "bg-[#FFDA00] text-[#080808]"
                  : "border border-white/5 bg-[#121212] text-[#CCCCCC] hover:border-white/20 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{label}</span>
            </button>
          ))}
        </aside>

        {/* Main Panel */}
        <div className="lg:col-span-9 rounded-3xl border border-white/10 bg-[#121212] p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
            <h2 className="font-display text-2xl font-bold text-white capitalize">
              {TABS.find((t) => t.key === activeTab)?.label} ({items.length})
            </h2>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FFDA00] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors cursor-pointer"
            >
              <Plus className="h-4 w-4" /> Add New
            </button>
          </div>

          {loadingItems ? (
            <p className="py-12 text-center text-sm text-[#A5A5A5]">Loading records...</p>
          ) : items.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#A5A5A5]">
              No records in this collection yet. Click &ldquo;Add New&rdquo; to create one.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {items.map((item) => {
                const id = String(item.id);
                return (
                  <div
                    key={id}
                    className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-[#080808] p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0">
                      <p className="font-display text-base font-bold text-white truncate">
                        {getDisplayTitle(activeTab, item)}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A5A5A5] truncate">
                        {getDisplayMeta(activeTab, item)}
                      </p>
                      <p className="mt-1 font-mono text-[10px] text-[#666]">ID: {id}</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {activeTab === "enquiries" && (
                        <select
                          value={String(item.status || "NEW")}
                          onChange={(e) => handleEnquiryStatus(item, e.target.value)}
                          className="rounded-lg border border-white/20 bg-[#141414] px-2.5 py-1.5 text-xs font-bold text-[#FFDA00]"
                        >
                          {["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "CLOSED"].map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      )}
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/20 px-3 py-1.5 text-xs font-bold text-white hover:border-[#FFDA00] hover:text-[#FFDA00] cursor-pointer"
                      >
                        <Pencil className="h-3.5 w-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(id)}
                        className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 px-3 py-1.5 text-xs font-bold text-red-300 hover:bg-red-500/10 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Delete
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* JSON Record Editor Modal */}
      {editorOpen && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-[#121212] shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h3 className="font-display text-xl font-bold text-white">
                {editingId ? `Edit ${activeTab}` : `Create ${activeTab}`}
              </h3>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              <textarea
                rows={16}
                value={jsonDraft}
                onChange={(e) => setJsonDraft(e.target.value)}
                className="w-full rounded-2xl border border-white/15 bg-[#080808] p-4 font-mono text-xs leading-relaxed text-[#FFDA00] focus:border-[#FFDA00] focus:outline-none"
                spellCheck={false}
              />
              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditorOpen(false)}
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="rounded-full bg-[#FFDA00] px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white cursor-pointer"
                >
                  Save Record
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
