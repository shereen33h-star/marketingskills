import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import ResultView from "@/components/ResultView";
import { RiasecKey } from "@/lib/riasec";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { isResultPaid } from "@/lib/payments/service";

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
  if (!teacherView && !(await isResultPaid(params.id))) {
    redirect(`/pay/${params.id}`);
  }

  const percent: Record<RiasecKey, number> = {
    R: result.percentR,
    I: result.percentI,
    A: result.percentA,
    S: result.percentS,
    E: result.percentE,
    C: result.percentC,
  };
  const raw: Record<RiasecKey, number> = {
    R: result.scoreR,
    I: result.scoreI,
    A: result.scoreA,
    S: result.scoreS,
    E: result.scoreE,
    C: result.scoreC,
  };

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
          percent,
          raw,
          showTeacherFlags: teacherView,
          resultId: result.id,
        }}
      />
    </main>
  );
}
