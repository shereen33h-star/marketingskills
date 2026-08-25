import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "teacher_code";

export async function POST(req: NextRequest) {
  const { code } = await req.json().catch(() => ({ code: "" }));
  const expected = process.env.TEACHER_ACCESS_CODE ?? "";

  if (!expected || code !== expected) {
    return NextResponse.json({ error: "קוד גישה שגוי. נסה/י שוב." }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(COOKIE_NAME, code, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 8, // 8 שעות
    path: "/",
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(COOKIE_NAME);
  return res;
}
