"use client";

import { useRouter } from "next/navigation";

export default function TeacherLogoutButton() {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/teacher/logout", { method: "POST" });
    router.push("/teacher/login");
    router.refresh();
  }

  return (
    <button
      onClick={handleLogout}
      className="focus-ring text-sm text-ink-dim hover:text-riasec-R underline"
    >
      התנתקות
    </button>
  );
}
