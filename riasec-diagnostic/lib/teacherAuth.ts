import { cookies } from "next/headers";

const COOKIE_NAME = "teacher_code";

export function isTeacherAuthenticated(): boolean {
  const expected = process.env.TEACHER_ACCESS_CODE ?? "";
  if (!expected) return false;
  const cookieValue = cookies().get(COOKIE_NAME)?.value;
  return cookieValue === expected;
}
