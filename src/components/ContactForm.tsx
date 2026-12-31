"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle, Download, Mail, Send, Phone, Paperclip } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

const SERVICE_OPTIONS = [
  "Website Development",
  "App Development",
  "AI & Business Automation",
  "ERP / CRM Software",
  "Digital Marketing",
  "Search Engine Optimization (SEO / AEO / GEO)",
  "Social Media Marketing",
  "Google Ads Management",
  "Meta Ads Management",
  "Video Editing & Motion Graphics",
  "Full-Stack + Marketing Package",
];

const BUDGET_OPTIONS = [
  "Under ₹25,000",
  "₹25,000 – ₹75,000",
  "₹75,000 – ₹2,00,000",
  "₹2,00,000 – ₹5,00,000",
  "₹5,00,000+",
  "Not sure yet — help me scope it",
];

const TIMELINE_OPTIONS = [
  "ASAP (Within 2 weeks)",
  "1 Month",
  "2 – 3 Months",
  "3 – 6 Months",
  "Flexible / Exploring",
];

interface SubmissionState {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
  enquiryId?: string;
  emailDelivered?: boolean;
  mailtoUrl?: string;
  summaryText?: string;
}

export function ContactForm({
  defaultService = "Website Development",
  tone = "dark",
}: {
  defaultService?: string;
  tone?: "dark" | "light";
}) {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    mobile: "",
    company: "",
    websiteUrl: "",
    service: defaultService,
    budgetInr: BUDGET_OPTIONS[1],
    timeline: TIMELINE_OPTIONS[1],
    description: "",
    consent: false,
    honeypot: "",
  });
  const [attachment, setAttachment] = useState<{ name: string; size: number } | null>(null);
  const [state, setState] = useState<SubmissionState>({ status: "idle" });

  const buildSummary = () =>
    [
      "JYNTRA — PROJECT ENQUIRY SUMMARY",
      "================================",
      `Date: ${new Date().toLocaleString("en-IN")}`,
      `Full Name: ${form.fullName}`,
      `Email: ${form.email}`,
      `Mobile: ${form.mobile}`,
      `Company: ${form.company || "N/A"}`,
      `Website: ${form.websiteUrl || "N/A"}`,
      `Required Service: ${form.service}`,
      `Estimated Budget (INR): ${form.budgetInr}`,
      `Expected Timeline: ${form.timeline}`,
      `Attachment Note: ${attachment ? `${attachment.name} (${Math.ceil(attachment.size / 1024)} KB)` : "None"}`,
      "",
      "Project Description:",
      form.description,
    ].join("\n");

  const downloadSummary = (text: string) => {
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `jyntra-enquiry-${(form.fullName || "brief").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.consent) {
      setState({
        status: "error",
        message: "Please confirm the consent checkbox before submitting your brief.",
      });
      return;
    }

    setState({ status: "submitting" });
    const summaryText = buildSummary();
    const mailtoUrl = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      `Project Enquiry — ${form.service} (${form.fullName})`
    )}&body=${encodeURIComponent(summaryText)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: form.fullName,
          email: form.email,
          mobile: form.mobile,
          company: form.company,
          websiteUrl: form.websiteUrl,
          service: form.service,
          budgetInr: form.budgetInr,
          timeline: form.timeline,
          description: form.description,
          attachmentName: attachment?.name,
          attachmentSize: attachment?.size,
          consent: form.consent,
          honeypot: form.honeypot,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setState({
          status: "error",
          message: data.error || "Unable to save your enquiry right now. Please use the email draft fallback below.",
          mailtoUrl,
          summaryText,
        });
        return;
      }

      setState({
        status: "success",
        enquiryId: data.id,
        emailDelivered: Boolean(data.emailDelivered),
        message: data.emailDelivered
          ? "Your project brief has been saved and our notification email was delivered."
          : "Your project brief has been saved securely in our database. Email SMTP/Resend credentials are not configured yet, so you can also open the pre-filled email draft below.",
        mailtoUrl: data.mailtoUrl || mailtoUrl,
        summaryText,
      });
    } catch {
      setState({
        status: "error",
        message: "Network error while submitting your enquiry. Use the downloadable summary or email draft fallback below—your message was NOT marked as sent.",
        mailtoUrl,
        summaryText,
      });
    }
  };

  const inputClass = cn(
    "w-full rounded-xl border px-4 py-3 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#FFDA00]",
    tone === "dark"
      ? "border-white/15 bg-[#121212] text-white placeholder:text-[#777]"
      : "border-black/15 bg-white text-[#080808] placeholder:text-[#888]"
  );

  const labelClass = cn(
    "mb-1.5 block text-xs font-bold uppercase tracking-wider",
    tone === "dark" ? "text-[#CCCCCC]" : "text-[#222222]"
  );

  if (state.status === "success") {
    return (
      <div
        className={cn(
          "rounded-2xl border p-6 sm:p-8",
          tone === "dark" ? "border-[#FFDA00]/50 bg-[#121212]" : "border-black/15 bg-white"
        )}
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="h-7 w-7 shrink-0 text-[#FFDA00]" />
          <div>
            <h3 className={cn("font-display text-2xl font-bold", tone === "dark" ? "text-white" : "text-[#080808]")}>
              Enquiry Saved Successfully
            </h3>
            {state.enquiryId && (
              <p className="mt-1 font-mono text-xs text-[#FFDA00]">Reference ID: {state.enquiryId}</p>
            )}
            <p className={cn("mt-3 text-sm leading-relaxed", tone === "dark" ? "text-[#CCCCCC]" : "text-[#444]")}>
              {state.message}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {state.summaryText && (
                <button
                  type="button"
                  onClick={() => downloadSummary(state.summaryText!)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors cursor-pointer"
                >
                  <Download className="h-4 w-4" /> Download Enquiry Summary
                </button>
              )}
              {state.mailtoUrl && (
                <a
                  href={state.mailtoUrl}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-xs font-bold uppercase tracking-wider transition-colors",
                    tone === "dark"
                      ? "border-white/25 text-white hover:border-[#FFDA00] hover:text-[#FFDA00]"
                      : "border-black/25 text-[#080808] hover:border-black"
                  )}
                >
                  <Mail className="h-4 w-4" /> Open Email Draft
                </a>
              )}
              {siteConfig.whatsappNumber && (
                <a
                  href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                    `Hi Jyntra, I submitted a project brief (Ref: ${state.enquiryId || "web"}) for ${form.service}.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-emerald-400"
                >
                  <Phone className="h-4 w-4" /> Follow Up on WhatsApp
                </a>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                setState({ status: "idle" });
                setForm({
                  fullName: "",
                  email: "",
                  mobile: "",
                  company: "",
                  websiteUrl: "",
                  service: defaultService,
                  budgetInr: BUDGET_OPTIONS[1],
                  timeline: TIMELINE_OPTIONS[1],
                  description: "",
                  consent: false,
                  honeypot: "",
                });
                setAttachment(null);
              }}
              className="mt-6 text-xs font-semibold underline text-[#A5A5A5] hover:text-[#FFDA00] cursor-pointer"
            >
              Submit another enquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Spam honeypot (hidden from humans) */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website_hp">Leave this blank</label>
        <input
          id="website_hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.honeypot}
          onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className={labelClass}>Full Name *</label>
          <input
            id="fullName"
            required
            type="text"
            placeholder="Your full name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="email" className={labelClass}>Email Address *</label>
          <input
            id="email"
            required
            type="email"
            placeholder="you@company.com"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="mobile" className={labelClass}>Mobile Number *</label>
          <input
            id="mobile"
            required
            type="tel"
            placeholder="+91 98XXXXXXXX"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="company" className={labelClass}>Company Name</label>
          <input
            id="company"
            type="text"
            placeholder="Brand or organization"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="websiteUrl" className={labelClass}>Website URL (Optional)</label>
          <input
            id="websiteUrl"
            type="url"
            placeholder="https://yourbrand.com"
            value={form.websiteUrl}
            onChange={(e) => setForm({ ...form, websiteUrl: e.target.value })}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="service" className={labelClass}>Required Service *</label>
          <select
            id="service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#121212] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="budgetInr" className={labelClass}>Estimated Budget (INR) *</label>
          <select
            id="budgetInr"
            value={form.budgetInr}
            onChange={(e) => setForm({ ...form, budgetInr: e.target.value })}
            className={inputClass}
          >
            {BUDGET_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#121212] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="timeline" className={labelClass}>Expected Timeline *</label>
          <select
            id="timeline"
            value={form.timeline}
            onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            className={inputClass}
          >
            {TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#121212] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="description" className={labelClass}>Project Description *</label>
        <textarea
          id="description"
          required
          rows={4}
          placeholder="Tell us about your goals, target audience, features, or campaign objectives..."
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className={inputClass}
        />
      </div>

      <div>
        <label
          htmlFor="briefAttachment"
          className={cn(
            "flex cursor-pointer items-center gap-3 rounded-xl border border-dashed px-4 py-3 text-xs transition-colors",
            tone === "dark"
              ? "border-white/20 bg-[#111] text-[#A5A5A5] hover:border-[#FFDA00] hover:text-white"
              : "border-black/20 bg-[#FAFAFA] text-[#555] hover:border-black"
          )}
        >
          <Paperclip className="h-4 w-4 text-[#FFDA00] shrink-0" />
          <span className="truncate">
            {attachment
              ? `Attached: ${attachment.name} (${Math.ceil(attachment.size / 1024)} KB) — note logged with brief`
              : "Optional document reference (PDF, DOCX, brief) — attach filename metadata"}
          </span>
          <input
            id="briefAttachment"
            type="file"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) setAttachment({ name: file.name, size: file.size });
            }}
          />
        </label>
      </div>

      <label className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          className="mt-0.5 h-4 w-4 rounded accent-[#FFDA00]"
        />
        <span className={tone === "dark" ? "text-[#A5A5A5]" : "text-[#555]"}>
          I consent to Jyntra storing this enquiry to respond to my request in accordance with the Privacy Policy.
        </span>
      </label>

      {state.status === "error" && (
        <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-200">
          <div className="flex items-start gap-2">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
            <div>
              <p className="font-semibold">{state.message}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {state.mailtoUrl && (
                  <a
                    href={state.mailtoUrl}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 font-bold text-[#080808]"
                  >
                    <Mail className="h-3.5 w-3.5" /> Email Draft Fallback
                  </a>
                )}
                {state.summaryText && (
                  <button
                    type="button"
                    onClick={() => downloadSummary(state.summaryText!)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1.5 font-bold text-white cursor-pointer"
                  >
                    <Download className="h-3.5 w-3.5" /> Download Summary
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          disabled={state.status === "submitting"}
          className="inline-flex items-center gap-2 rounded-full bg-[#FFDA00] px-7 py-3.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-[#080808] hover:bg-white transition-colors disabled:opacity-60 cursor-pointer"
        >
          <Send className="h-4 w-4" />
          {state.status === "submitting" ? "Submitting Brief..." : "Send Project Brief"}
        </button>

        <button
          type="button"
          onClick={() => downloadSummary(buildSummary())}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer",
            tone === "dark"
              ? "border-white/20 text-white/90 hover:border-[#FFDA00] hover:text-[#FFDA00]"
              : "border-black/20 text-[#080808] hover:border-black"
          )}
        >
          <Download className="h-4 w-4" /> Save Draft Summary
        </button>
      </div>
    </form>
  );
}
