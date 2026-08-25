import QuizRunner from "@/components/QuizRunner";
import { getAllQuestions } from "@/lib/questions";

export default function QuizPage() {
  const questions = getAllQuestions();

  return (
    <main className="min-h-screen px-4 py-10">
      <QuizRunner questions={questions} />
    </main>
  );
}
