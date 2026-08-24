import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { isTeacherAuthed } from "@/lib/teacherAuth";

function csvEscape(value: string | number): string {
  const str = String(value);
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET() {
  if (!isTeacherAuthed()) {
    return NextResponse.json({ error: "אין הרשאה" }, { status: 401 });
  }

  const results = await prisma.quizResult.findMany({
    include: { student: true },
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "שם מלא",
    "כיתה",
    "קוד הולנד",
    "R",
    "I",
    "A",
    "S",
    "E",
    "C",
    "אחוז R",
    "אחוז I",
    "אחוז A",
    "אחוז S",
    "אחוז E",
    "אחוז C",
    "תיקו",
    "ייתכן שנדרש מענה חוזר",
    "תאריך מילוי",
  ];

  const lines = [header.map(csvEscape).join(",")];

  for (const r of results) {
    lines.push(
      [
        r.student.fullName,
        r.student.className,
        r.hollandCode,
        r.scoreR,
        r.scoreI,
        r.scoreA,
        r.scoreS,
        r.scoreE,
        r.scoreC,
        r.percentR,
        r.percentI,
        r.percentA,
        r.percentS,
        r.percentE,
        r.percentC,
        r.isTie ? "כן" : "לא",
        r.attentionCheckFailed ? "כן" : "לא",
        r.createdAt.toISOString(),
      ]
        .map(csvEscape)
        .join(",")
    );
  }

  const csv = "﻿" + lines.join("\r\n"); // BOM לתמיכה בעברית באקסל

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="riasec-results.csv"`,
    },
  });
}
