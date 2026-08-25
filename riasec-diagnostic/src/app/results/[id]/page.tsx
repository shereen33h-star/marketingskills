import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import ResultView from "@/components/ResultView";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { DimensionScore } from "@/lib/scoring";

export default async function ResultsPage({
  params,
  searchParams,
}: {
  params: { id: string };
  searchParams: { pdf?: string };
}) {
  const isPdfRender = searchParams.pdf === "1";
  const result = await prisma.quizResult.findUnique({
    where: { id: params.id },
    include: { student: true },
  });

  if (!result) {
    notFound();
  }

  const teacherView = isTeacherAuthed();

  let dimensions: Record<string, DimensionScore> = {};
  try {
    dimensions = JSON.parse(result.dimensionsJson);
  } catch {
    dimensions = {};
  }

  return (
    <main className="min-h-screen px-4 py-10">
      <ResultView
        hideActions={isPdfRender}
        data={{
          studentName: result.student.fullName,
          className: result.student.className,
          createdAt: result.createdAt,
          hollandCode: result.hollandCode,
          isTie: result.isTie,
          attentionCheckFailed: result.attentionCheckFailed,
          dimensions,
          aiSummary: result.aiSummary,
          showTeacherFlags: teacherView,
          resultId: result.id,
        }}
      />
    </main>
  );
}
