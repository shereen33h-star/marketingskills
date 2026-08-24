import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { computeScoring, RawAnswer } from "@/lib/scoring";

export async function POST(req: NextRequest) {
  let body: { fullName?: string; className?: string; answers?: RawAnswer[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "בקשה לא תקינה" }, { status: 400 });
  }

  const fullName = body.fullName?.trim();
  const className = body.className?.trim();
  const answers = body.answers;

  if (!fullName || !className) {
    return NextResponse.json({ error: "יש למלא שם מלא וכיתה" }, { status: 400 });
  }
  if (!Array.isArray(answers) || answers.length === 0) {
    return NextResponse.json({ error: "לא התקבלו תשובות לשאלון" }, { status: 400 });
  }
  if (answers.some((a) => typeof a.value !== "number" || a.value < 1 || a.value > 4 || !a.questionId)) {
    return NextResponse.json({ error: "נמצאו תשובות לא תקינות בשאלון" }, { status: 400 });
  }

  const scoring = computeScoring(answers);

  try {
    const quizResult = await prisma.$transaction(async (tx) => {
      const student = await tx.student.create({
        data: { fullName, className },
      });

      return tx.quizResult.create({
        data: {
          studentId: student.id,
          scoreR: scoring.raw.R,
          scoreI: scoring.raw.I,
          scoreA: scoring.raw.A,
          scoreS: scoring.raw.S,
          scoreE: scoring.raw.E,
          scoreC: scoring.raw.C,
          percentR: scoring.percent.R,
          percentI: scoring.percent.I,
          percentA: scoring.percent.A,
          percentS: scoring.percent.S,
          percentE: scoring.percent.E,
          percentC: scoring.percent.C,
          hollandCode: scoring.hollandCode,
          isTie: scoring.isTie,
          attentionCheckFailed: scoring.attentionCheckFailed,
          answers: {
            create: answers.map((a) => ({ questionId: a.questionId, value: a.value })),
          },
        },
      });
    });

    return NextResponse.json({ resultId: quizResult.id }, { status: 201 });
  } catch (err: unknown) {
    if (typeof err === "object" && err !== null && "code" in err && err.code === "P2002") {
      return NextResponse.json(
        { error: "כבר קיימת תוצאה עבור שם וכיתה אלה. אם זו טעות, פני/ה למורה לאיפוס." },
        { status: 409 }
      );
    }
    console.error(err);
    return NextResponse.json({ error: "אירעה שגיאה בשמירת התוצאה. נסה/י שוב." }, { status: 500 });
  }
}
