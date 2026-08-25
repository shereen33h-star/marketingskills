/*
  Warnings:

  - You are about to drop the column `value` on the `Answer` table. All the data in the column will be lost.
  - Added the required column `selectedKey` to the `Answer` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Answer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "resultId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "selectedKey" TEXT NOT NULL,
    CONSTRAINT "Answer_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "QuizResult" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_Answer" ("id", "questionId", "resultId") SELECT "id", "questionId", "resultId" FROM "Answer";
DROP TABLE "Answer";
ALTER TABLE "new_Answer" RENAME TO "Answer";
CREATE UNIQUE INDEX "Answer_resultId_questionId_key" ON "Answer"("resultId", "questionId");
CREATE TABLE "new_QuizResult" (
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
    "isTie" BOOLEAN NOT NULL DEFAULT false,
    "dimensionsJson" TEXT NOT NULL DEFAULT '{}',
    "attentionCheckFailed" BOOLEAN NOT NULL DEFAULT false,
    "language" TEXT NOT NULL DEFAULT 'he',
    "aiSummary" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "QuizResult_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);
INSERT INTO "new_QuizResult" ("aiSummary", "attentionCheckFailed", "createdAt", "hollandCode", "id", "isTie", "percentA", "percentC", "percentE", "percentI", "percentR", "percentS", "scoreA", "scoreC", "scoreE", "scoreI", "scoreR", "scoreS", "studentId") SELECT "aiSummary", "attentionCheckFailed", "createdAt", "hollandCode", "id", "isTie", "percentA", "percentC", "percentE", "percentI", "percentR", "percentS", "scoreA", "scoreC", "scoreE", "scoreI", "scoreR", "scoreS", "studentId" FROM "QuizResult";
DROP TABLE "QuizResult";
ALTER TABLE "new_QuizResult" RENAME TO "QuizResult";
CREATE UNIQUE INDEX "QuizResult_studentId_key" ON "QuizResult"("studentId");
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
