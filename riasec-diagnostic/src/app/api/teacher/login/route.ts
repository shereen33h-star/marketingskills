import { NextRequest, NextResponse } from "next/server";
import { verifyAccessCode, buildSessionCookie } from "@/lib/teacherAuth";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const code = body?.code;

  if (typeof code !== "string" || !code) {
    return NextResponse.json({ error: "יש להזין קוד גישה" }, { status: 400 });
  }

  if (!verifyAccessCode(code)) {
    return NextResponse.json({ error: "קוד הגישה שגוי" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  const cookie = buildSessionCookie();
  res.cookies.set(cookie.name, cookie.value, cookie);
  return res;
}
