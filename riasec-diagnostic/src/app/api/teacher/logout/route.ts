import { NextResponse } from "next/server";
import { clearSessionCookieName } from "@/lib/teacherAuth";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(clearSessionCookieName(), "", { path: "/", maxAge: 0 });
  return res;
}
