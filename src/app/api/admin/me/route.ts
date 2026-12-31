import { NextResponse } from "next/server";
import { getAdminCredentials, getSessionFromCookies } from "@/lib/auth";

export async function GET() {
  const configured = Boolean(getAdminCredentials());
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ authenticated: false, configured });
  }
  return NextResponse.json({ authenticated: true, configured, email: session.email });
}
