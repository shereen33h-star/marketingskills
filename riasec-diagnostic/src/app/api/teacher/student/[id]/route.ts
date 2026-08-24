import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isTeacherAuthed } from "@/lib/teacherAuth";

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  if (!isTeacherAuthed()) {
    return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
  }

  await prisma.student.delete({ where: { id: params.id } }).catch(() => null);

  return NextResponse.json({ ok: true });
}
