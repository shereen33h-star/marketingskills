import { redirect } from "next/navigation";
import Link from "next/link";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { prisma } from "@/lib/db";
import TeacherDashboardClient, { StudentRow } from "@/components/TeacherDashboardClient";
import TeacherLogoutButton from "@/components/TeacherLogoutButton";

export default async function TeacherDashboardPage() {
  if (!isTeacherAuthed()) {
    redirect("/teacher/login");
  }

  const results = await prisma.quizResult.findMany({
    include: { student: true },
    orderBy: { createdAt: "desc" },
  });

  const rows: StudentRow[] = results.map((r) => ({
    resultId: r.id,
    studentId: r.studentId,
    fullName: r.student.fullName,
    className: r.student.className,
    hollandCode: r.hollandCode,
    createdAt: r.createdAt.toISOString(),
    attentionCheckFailed: r.attentionCheckFailed,
    isTie: r.isTie,
  }));

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">פאנל מורה</h1>
            <p className="text-slate-500 text-sm">{rows.length} תלמידים מילאו את השאלון</p>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/teacher/questions" className="text-sm text-brand-600 hover:underline">
              בנק השאלות
            </Link>
            <TeacherLogoutButton />
          </div>
        </div>

        <TeacherDashboardClient students={rows} />
      </div>
    </main>
  );
}
