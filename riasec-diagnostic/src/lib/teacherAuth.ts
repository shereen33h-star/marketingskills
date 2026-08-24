import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "teacher_session";
const MAX_AGE_SECONDS = 60 * 60 * 8; // 8 שעות - יום עבודה בבית ספר

function getExpectedCode(): string {
  return process.env.TEACHER_ACCESS_CODE ?? "";
}

function computeToken(code: string): string {
  return createHmac("sha256", code).update("teacher-session-v1").digest("hex");
}

export function verifyAccessCode(inputCode: string): boolean {
  const expected = getExpectedCode();
  if (!expected) return false;
  const a = Buffer.from(inputCode);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function buildSessionCookie() {
  return {
    name: COOKIE_NAME,
    value: computeToken(getExpectedCode()),
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE_SECONDS,
  };
}

export function clearSessionCookieName() {
  return COOKIE_NAME;
}

export function isTeacherAuthed(): boolean {
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!token) return false;
  const expected = computeToken(getExpectedCode());
  try {
    const a = Buffer.from(token);
    const b = Buffer.from(expected);
    return a.length === b.length && timingSafeEqual(a, b);
  } catch {
    return false;
  }
}
