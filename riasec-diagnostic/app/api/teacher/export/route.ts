import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isTeacherAuthenticated } from "@/lib/teacherAuth";

export async function GET() {
  if (!isTeacherAuthenticated()) {
    return NextResponse.json({ error: "אין הרשאה." }, { status: 401 });
  }

  const results = await prisma.result.findMany({
    include: { student: true },
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "שם מלא",
    "כיתה",
    "תאריך",
    "קוד הולנד",
    "R %",
    "I %",
    "A %",
    "S %",
    "E %",
    "C %",
    "דגל בקרת תשומת לב",
  ];

  const rows = results.map((r) => [
    r.student.fullName,
    r.student.className,
    r.createdAt.toISOString().slice(0, 10),
    r.hollandCode,
    r.percentR,
    r.percentI,
    r.percentA,
    r.percentS,
    r.percentE,
    r.percentC,
    r.attentionFlag ? "כן" : "לא",
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\r\n");

  // BOM כדי שאקסל יציג עברית נכון
  const body = "﻿" + csv;

  return new NextResponse(body, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="tocaot-avchun.csv"`,
    },
  });
}
