import { NextResponse, type NextRequest } from "next/server";

import { isDatabaseAvailable } from "@/lib/db";
import { getUserById, toPublicUser } from "@/lib/models";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(SESSION_COOKIE)?.value;
  const userId = token ? verifySessionToken(token) : null;

  if (!userId) {
    return NextResponse.json({ user: null });
  }

  if (!(await isDatabaseAvailable())) {
    return NextResponse.json({ user: null });
  }

  const user = await getUserById(userId).catch(() => null);

  return NextResponse.json({ user: user ? toPublicUser(user) : null });
}
