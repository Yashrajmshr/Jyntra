import { NextResponse } from "next/server";
import { z } from "zod";
import nodemailer from "nodemailer";
import { mutateDb, generateId } from "@/lib/store";
import { siteConfig } from "@/lib/config";
import type { ContactEnquiry } from "@/lib/types";

const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  mobile: z.string().trim().min(7, "Please enter a valid mobile number.").max(24),
  company: z.string().trim().max(120).optional().default(""),
  websiteUrl: z.string().trim().max(240).optional().default(""),
  service: z.string().trim().min(2).max(120),
  budgetInr: z.string().trim().min(2).max(80),
  timeline: z.string().trim().min(2).max(80),
  description: z.string().trim().min(10, "Please share at least a brief description (10+ characters).").max(4000),
  attachmentName: z.string().trim().max(200).optional(),
  attachmentSize: z.number().int().nonnegative().max(25_000_000).optional(),
  consent: z.boolean().refine((v) => v === true, "Consent is required."),
  honeypot: z.string().optional().default(""),
});

async function trySendEmail(enquiry: ContactEnquiry): Promise<boolean> {
  const recipient = process.env.NOTIFICATION_TO_EMAIL || siteConfig.contactEmail;
  const from = process.env.EMAIL_FROM || `Jyntra <${siteConfig.contactEmail}>`;
  const subject = `New Jyntra Lead: ${enquiry.service} — ${enquiry.fullName}`;
  const text = [
    `Reference ID: ${enquiry.id}`,
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.email}`,
    `Mobile: ${enquiry.mobile}`,
    `Company: ${enquiry.company || "N/A"}`,
    `Website: ${enquiry.websiteUrl || "N/A"}`,
    `Service: ${enquiry.service}`,
    `Budget (INR): ${enquiry.budgetInr}`,
    `Timeline: ${enquiry.timeline}`,
    `Attachment Note: ${enquiry.attachmentName || "None"}`,
    "",
    enquiry.description,
  ].join("\n");

  // 1. Try Resend API if configured
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ from, to: [recipient], reply_to: enquiry.email, subject, text }),
      });
      if (res.ok) return true;
    } catch {
      return false;
    }
  }

  // 2. Try Nodemailer SMTP if configured
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });
      await transporter.sendMail({ from, to: recipient, replyTo: enquiry.email, subject, text });
      return true;
    } catch {
      return false;
    }
  }

  return false;
}

export async function POST(request: Request) {
  try {
    const raw = await request.json();
    const parsed = contactSchema.safeParse(raw);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid submission data.";
      return NextResponse.json({ error: firstIssue, issues: parsed.error.issues }, { status: 400 });
    }

    const input = parsed.data;

    // Silently reject spam bots filling the hidden honeypot
    if (input.honeypot && input.honeypot.trim().length > 0) {
      return NextResponse.json({ error: "Submission rejected." }, { status: 400 });
    }

    const now = new Date().toISOString();
    const enquiry: ContactEnquiry = {
      id: generateId("enq"),
      fullName: input.fullName,
      email: input.email,
      mobile: input.mobile,
      company: input.company || undefined,
      websiteUrl: input.websiteUrl || undefined,
      service: input.service,
      budgetInr: input.budgetInr,
      timeline: input.timeline,
      description: input.description,
      attachmentName: input.attachmentName,
      attachmentSize: input.attachmentSize,
      consent: true,
      status: "NEW",
      source: "website",
      emailDelivered: false,
      createdAt: now,
      updatedAt: now,
    };

    // Attempt email delivery honestly
    const emailDelivered = await trySendEmail(enquiry);
    enquiry.emailDelivered = emailDelivered;

    // Persist genuinely to local JSON store
    await mutateDb((db) => {
      db.enquiries.unshift(enquiry);
    });

    const bodyText = [
      `Jyntra Enquiry Ref: ${enquiry.id}`,
      `Name: ${enquiry.fullName}`,
      `Email: ${enquiry.email}`,
      `Mobile: ${enquiry.mobile}`,
      `Company: ${enquiry.company || "N/A"}`,
      `Service: ${enquiry.service}`,
      `Budget: ${enquiry.budgetInr}`,
      `Timeline: ${enquiry.timeline}`,
      "",
      enquiry.description,
    ].join("\n");

    const mailtoUrl = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent(
      `Project Enquiry — ${enquiry.service} (${enquiry.fullName})`
    )}&body=${encodeURIComponent(bodyText)}`;

    return NextResponse.json(
      {
        ok: true,
        id: enquiry.id,
        stored: true,
        emailDelivered,
        mailtoUrl,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process request right now. Please try again or use the email draft fallback." },
      { status: 500 }
    );
  }
}
