// טוען את בנק השאלות מ-data/questions.json לתוך טבלת Question.
// הרצה: npm run seed (או אוטומטית כחלק מ- prisma migrate dev בפרויקט הזה).
import { PrismaClient } from "@prisma/client";
import questionsData from "../data/questions.json";

const prisma = new PrismaClient();

type RawQuestion = {
  code: string;
  category: "R" | "I" | "A" | "S" | "E" | "C" | null;
  text: string;
  isAttentionCheck: boolean;
  attentionExpected: number | null;
  order: number;
};

async function main() {
  const questions = questionsData as RawQuestion[];

  for (const q of questions) {
    await prisma.question.upsert({
      where: { code: q.code },
      update: {
        category: q.category,
        text: q.text,
        isAttentionCheck: q.isAttentionCheck,
        attentionExpected: q.attentionExpected,
        order: q.order,
      },
      create: {
        code: q.code,
        category: q.category,
        text: q.text,
        isAttentionCheck: q.isAttentionCheck,
        attentionExpected: q.attentionExpected,
        order: q.order,
      },
    });
  }

  console.log(`Seeded ${questions.length} questions.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
