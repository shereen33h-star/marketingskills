/*
  Warnings:

  - You are about to drop the column `active` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the column `attentionCorrectValue` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the column `displayOrder` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Question` table. All the data in the column will be lost.
  - You are about to drop the column `hasAttentionFlag` on the `Result` table. All the data in the column will be lost.
  - Added the required column `code` to the `Question` table without a default value. This is not possible if the table is not empty.
  - Added the required column `order` to the `Question` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Answer_studentId_idx";

-- DropIndex
DROP INDEX "Student_fullName_className_key";

-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Question" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "code" TEXT NOT NULL,
    "category" TEXT,
    "text" TEXT NOT NULL,
    "isAttentionCheck" BOOLEAN NOT NULL DEFAULT false,
    "attentionExpected" INTEGER,
    "order" INTEGER NOT NULL
);
INSERT INTO "new_Question" ("category", "id", "isAttentionCheck", "text") SELECT "category", "id", "isAttentionCheck", "text" FROM "Question";
DROP TABLE "Question";
ALTER TABLE "new_Question" RENAME TO "Question";
CREATE UNIQUE INDEX "Question_code_key" ON "Question"("code");
CREATE INDEX "Question_category_idx" ON "Question"("category");
CREATE TABLE "new_Result" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "studentId" TEXT NOT NULL,
    "scoreR" INTEGER NOT NULL,
    "scoreI" INTEGER NOT NULL,
    "scoreA" INTEGER NOT NULL,
    "scoreS" INTEGER NOT NULL,
    "scoreE" INTEGER NOT NULL,
    "scoreC" INTEGER NOT NULL,
    "percentR" REAL NOT NULL,
    "percentI" REAL NOT NULL,
    "percentA" REAL NOT NULL,
    "percentS" REAL NOT NULL,
    "percentE" REAL NOT NULL,
    "percentC" REAL NOT NULL,
    "hollandCode" TEXT NOT NULL,
    "hasTie" BOOLEAN NOT NULL DEFAULT false,
    "attentionFlag" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Result_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Result" ("createdAt", "hollandCode", "id", "percentA", "percentC", "percentE", "percentI", "percentR", "percentS", "scoreA", "scoreC", "scoreE", "scoreI", "scoreR", "scoreS", "studentId") SELECT "createdAt", "hollandCode", "id", "percentA", "percentC", "percentE", "percentI", "percentR", "percentS", "scoreA", "scoreC", "scoreE", "scoreI", "scoreR", "scoreS", "studentId" FROM "Result";
DROP TABLE "Result";
ALTER TABLE "new_Result" RENAME TO "Result";
CREATE INDEX "Result_studentId_idx" ON "Result"("studentId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;

-- CreateIndex
CREATE INDEX "Student_fullName_className_idx" ON "Student"("fullName", "className");
