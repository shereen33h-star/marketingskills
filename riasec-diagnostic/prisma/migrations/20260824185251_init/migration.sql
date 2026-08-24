-- CreateTable
CREATE TABLE "Student" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "fullName" TEXT NOT NULL,
    "className" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "QuizResult" (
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
    "attentionCheckFailed" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "QuizResult_studentId_fkey" FOREIGN KEY ("studentId") REFERENCES "Student" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Answer" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "resultId" TEXT NOT NULL,
    "questionId" TEXT NOT NULL,
    "value" INTEGER NOT NULL,
    CONSTRAINT "Answer_resultId_fkey" FOREIGN KEY ("resultId") REFERENCES "QuizResult" ("id") ON DELETE CASCADE ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "Student_fullName_className_key" ON "Student"("fullName", "className");

-- CreateIndex
CREATE UNIQUE INDEX "QuizResult_studentId_key" ON "QuizResult"("studentId");

-- CreateIndex
CREATE UNIQUE INDEX "Answer_resultId_questionId_key" ON "Answer"("resultId", "questionId");
