import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { computeScoring, RawAnswer } from "@/lib/scoring";
import { getAllQuestions } from "@/lib/questions";
import { generatePersonalizedSummary } from "@/lib/ai/personalize";

export async function POST(req: NextRequest) {
  let body: { fullName?: string; className?: string; language?: string; answers?: RawAnswer[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "בקשה לא תקינה" }, { status: 400 });
  }

  const fullName = body.fullName?.trim();
  const className = body.className?.trim();
  const language = body.language === "ar" ? "ar" : "he";
  const answers = body.answers;

  if (!fullName || !className) {
    return NextResponse.json({ error: "יש למלא שם מלא וכיתה" }, { status: 400 });
  }
  if (!Array.isArray(answers) || answers.length === 0) {
    return NextResponse.json({ error: "לא התקבלו תשובות לשאלון" }, { status: 400 });
  }

  const validQuestionIds = new Set(getAllQuestions().map((q) => q.id));
  if (
    answers.some(
      (a) => typeof a.selectedKey !== "string" || !a.questionId || !validQuestionIds.has(a.questionId)
    )
  ) {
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
          scoreR: scoring.dimensions.R?.raw ?? 0,
          scoreI: scoring.dimensions.I?.raw ?? 0,
          scoreA: scoring.dimensions.A?.raw ?? 0,
          scoreS: scoring.dimensions.S?.raw ?? 0,
          scoreE: scoring.dimensions.E?.raw ?? 0,
          scoreC: scoring.dimensions.C?.raw ?? 0,
          percentR: scoring.dimensions.R?.percent ?? 0,
          percentI: scoring.dimensions.I?.percent ?? 0,
          percentA: scoring.dimensions.A?.percent ?? 0,
          percentS: scoring.dimensions.S?.percent ?? 0,
          percentE: scoring.dimensions.E?.percent ?? 0,
          percentC: scoring.dimensions.C?.percent ?? 0,
          hollandCode: scoring.hollandCode,
          isTie: scoring.isTie,
          attentionCheckFailed: scoring.patternFlagged,
          dimensionsJson: JSON.stringify(scoring.dimensions),
          language,
          answers: {
            create: answers.map((a) => ({ questionId: a.questionId, selectedKey: a.selectedKey })),
          },
        },
      });
    });

    // תובנה אישית מה-AI - לא חוסמת את השמירה אם נכשלת, רק מעשירה את התוצאה כשהיא מצליחה
    const aiSummary = await generatePersonalizedSummary({
      fullName,
      language,
      hollandCode: scoring.hollandCode,
      dimensions: scoring.dimensions,
      answers,
    });
    if (aiSummary) {
      await prisma.quizResult.update({ where: { id: quizResult.id }, data: { aiSummary } });
    }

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

