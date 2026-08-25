import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getQuestionBank } from "@/lib/questions";
import { computeScoring, ScoredAnswer } from "@/lib/scoring";
import { findRecentDuplicate } from "@/lib/duplicateGuard";

type SubmitBody = {
  fullName?: string;
  className?: string;
  answers?: Array<{ code: string; value: number }>;
};

export async function POST(req: NextRequest) {
  let body: SubmitBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "הבקשה שנשלחה אינה תקינה." }, { status: 400 });
  }

  const fullName = (body.fullName ?? "").trim();
  const className = (body.className ?? "").trim();
  const answers = body.answers ?? [];

  if (!fullName) {
    return NextResponse.json({ error: "נא להזין שם מלא." }, { status: 400 });
  }
  if (!className) {
    return NextResponse.json({ error: "נא להזין כיתה." }, { status: 400 });
  }

  const bank = getQuestionBank();
  if (answers.length !== bank.length) {
    return NextResponse.json(
      { error: `יש לענות על כל ${bank.length} השאלות לפני השליחה.` },
      { status: 400 }
    );
  }

  const bankByCode = new Map(bank.map((q) => [q.code, q]));
  const scoredAnswers: ScoredAnswer[] = [];
  for (const a of answers) {
    const q = bankByCode.get(a.code);
    if (!q) {
      return NextResponse.json(
        { error: "אחת התשובות אינה תואמת לשאלון הנוכחי. נא לרענן ולנסות שוב." },
        { status: 400 }
      );
    }
    if (!Number.isInteger(a.value) || a.value < 1 || a.value > 4) {
      return NextResponse.json(
        { error: "אחת התשובות אינה בטווח התקין (1-4)." },
        { status: 400 }
      );
    }
    scoredAnswers.push({
      category: q.category,
      value: a.value,
      isAttentionCheck: q.isAttentionCheck,
      attentionExpected: q.attentionExpected,
    });
  }

  const duplicate = await findRecentDuplicate(fullName, className);
  if (duplicate && duplicate.results.length > 0) {
    return NextResponse.json(
      {
        error:
          "כבר קיימת תוצאת אבחון עדכנית לשם ולכיתה האלה. אם זה/ו את/ה ורוצה/ה למלא שוב, פנה/י למורה.",
      },
      { status: 409 }
    );
  }

  const scoring = computeScoring(scoredAnswers);

  const dbQuestions = await prisma.question.findMany({
    where: { code: { in: answers.map((a) => a.code) } },
  });
  const dbQuestionByCode = new Map(dbQuestions.map((q) => [q.code, q]));

  if (dbQuestionByCode.size !== bank.length) {
    return NextResponse.json(
      {
        error:
          "בנק השאלות לא נטען עדיין למסד הנתונים. יש להריץ 'npm run seed' ולנסות שוב.",
      },
      { status: 500 }
    );
  }

  const student = await prisma.student.create({
    data: { fullName, className },
  });

  await prisma.answer.createMany({
    data: answers.map((a) => ({
      studentId: student.id,
      questionId: dbQuestionByCode.get(a.code)!.id,
      value: a.value,
    })),
  });

  const result = await prisma.result.create({
    data: {
      studentId: student.id,
      scoreR: scoring.scores.R,
      scoreI: scoring.scores.I,
      scoreA: scoring.scores.A,
      scoreS: scoring.scores.S,
      scoreE: scoring.scores.E,
      scoreC: scoring.scores.C,
      percentR: scoring.percents.R,
      percentI: scoring.percents.I,
      percentA: scoring.percents.A,
      percentS: scoring.percents.S,
      percentE: scoring.percents.E,
      percentC: scoring.percents.C,
      hollandCode: scoring.hollandCode,
      hasTie: scoring.hasTie,
      attentionFlag: scoring.attentionFlag,
    },
  });

  return NextResponse.json({ resultId: result.id }, { status: 201 });
}
