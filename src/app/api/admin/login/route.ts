import { NextResponse } from "next/server";
import { z } from "zod";
import {
  createSessionToken,
  getAdminCredentials,
  getSessionCookieConfig,
  verifyCredentials,
} from "@/lib/auth";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
});

export async function POST(request: Request) {
  const creds = getAdminCredentials();
  if (!creds) {
    return NextResponse.json(
      {
        error:
          "Admin credentials are not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD, and ADMIN_SESSION_SECRET in .env.local.",
      },
      { status: 503 }
    );
  }

  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Please provide valid email and password." }, { status: 400 });
    }

    if (!verifyCredentials(parsed.data.email, parsed.data.password)) {
      return NextResponse.json({ error: "Invalid administrator credentials." }, { status: 401 });
    }

    const token = createSessionToken(creds.email);
    const response = NextResponse.json({ ok: true, email: creds.email });
    response.cookies.set(getSessionCookieConfig(token));
    return response;
  } catch {
    return NextResponse.json({ error: "Login failed. Please try again." }, { status: 500 });
  }
}
