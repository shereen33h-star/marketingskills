import { prisma } from "./prisma";

// חלון הזמן שבתוכו מניחים ששם+כיתה זהים שמגישים שוב הם כפילות בטעות
// (רענון דף, לחיצה כפולה) ולא תלמיד/ה אחר/ת עם אותו שם.
const DUPLICATE_WINDOW_HOURS = 6;

export async function findRecentDuplicate(fullName: string, className: string) {
  const since = new Date(Date.now() - DUPLICATE_WINDOW_HOURS * 60 * 60 * 1000);
  return prisma.student.findFirst({
    where: {
      fullName: fullName.trim(),
      className: className.trim(),
      createdAt: { gte: since },
    },
    include: { results: true },
    orderBy: { createdAt: "desc" },
  });
}
