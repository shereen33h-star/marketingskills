import { PrismaClient } from "@prisma/client";

// שומר instance יחיד של Prisma Client גם ב-hot reload של פיתוח,
// כדי לא לפתוח חיבורים חדשים לבסיס הנתונים בכל שינוי קוד.
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
