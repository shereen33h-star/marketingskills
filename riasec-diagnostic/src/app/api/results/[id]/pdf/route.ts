import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isTeacherAuthed } from "@/lib/teacherAuth";
import { isResultPaid } from "@/lib/payments/service";
import { renderResultPdf } from "@/lib/pdf";

export async function GET(_req: NextRequest, { params }: { params: { id: string } }) {
  const result = await prisma.quizResult.findUnique({
    where: { id: params.id },
    include: { student: true },
  });
  if (!result) {
    return NextResponse.json({ error: "התוצאה לא נמצאה" }, { status: 404 });
  }

  if (!isTeacherAuthed() && !(await isResultPaid(params.id))) {
    return NextResponse.json({ error: "יש להשלים תשלום כדי להוריד את הקובץ" }, { status: 402 });
  }

  let pdf: Buffer;
  try {
    pdf = await renderResultPdf(params.id);
  } catch (err) {
    console.error("PDF generation failed", err);
    return NextResponse.json({ error: "יצירת קובץ ה-PDF נכשלה, נסה/י שוב בעוד רגע" }, { status: 500 });
  }

  const encodedName = encodeURIComponent(`riasec-${result.student.fullName}.pdf`);

  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="riasec-result.pdf"; filename*=UTF-8''${encodedName}`,
    },
  });
}
