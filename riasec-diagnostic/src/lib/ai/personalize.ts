import Anthropic from "@anthropic-ai/sdk";
import { getAllQuestions } from "../questions";
import { DIMENSIONS } from "../dimensions";
import { DimensionScore } from "../scoring";

interface PersonalizeInput {
  fullName: string;
  language: "he" | "ar";
  hollandCode: string;
  dimensions: Record<string, DimensionScore>;
  answers: { questionId: string; selectedKey: string }[];
}

/**
 * מייצר פסקת תובנה אישית עם Claude, מבוססת על התשובות הספציפיות של האדם הזה
 * (לא רק על קוד הולנד הכללי, שמייצר את אותו טקסט קבוע לכל מי ששיתף אותו קוד).
 * לעולם לא זורק - כשל בקריאה ל-API פשוט מחזיר null, כדי שלעולם לא יחסום שמירת
 * תוצאה. דורש ANTHROPIC_API_KEY (או פרופיל `ant auth login`) מוגדר בסביבה.
 */
export async function generatePersonalizedSummary(input: PersonalizeInput): Promise<string | null> {
  try {
    const client = new Anthropic();

    const questionById = new Map(getAllQuestions().map((q) => [q.id, q]));
    const answerLines: string[] = [];
    for (const a of input.answers) {
      const question = questionById.get(a.questionId);
      const option = question?.options.find((o) => o.key === a.selectedKey);
      if (!question || !option) continue;
      const qText = question.text[input.language] ?? question.text.he;
      const oText = option.text[input.language] ?? option.text.he;
      answerLines.push(`- ${qText} -> ${oText}`);
    }

    const topDims = Object.entries(input.dimensions)
      .sort((a, b) => b[1].percent - a[1].percent)
      .slice(0, 8)
      .map(([code, score]) => {
        const label = DIMENSIONS[code]?.[input.language] ?? code;
        return `${label}: ${score.percent}%`;
      })
      .join(", ");

    const isArabic = input.language === "ar";
    const languageInstruction = isArabic
      ? "اكتب الفقرة بالكامل باللغة العربية الفصحى المبسطة، بأسلوب دافئ ومناسب للمراهقين."
      : "כתוב את הפסקה כולה בעברית טבעית וחמה, בטון מעודד המתאים לבני נוער.";

    const system = `You are writing a short, warm, personalized career-interest insight paragraph for a high-school student who just completed a RIASEC-based career interest assessment (not an aptitude or IQ test). Ground the paragraph in the SPECIFIC choices they made (reference a couple of their actual answers naturally, not as a list), not just their top scores. Never promise success or claim they have talent/ability - this measures interests only. Keep it to 120-180 words, one paragraph, no headers or bullet points. ${languageInstruction}`;

    const userContent = `שם: ${input.fullName}
קוד הולנד: ${input.hollandCode}
ציונים בולטים: ${topDims}

תשובות שנבחרו (שאלה -> תשובה):
${answerLines.join("\n")}`;

    const response = await client.messages.create(
      {
        model: "claude-opus-5",
        max_tokens: 1024,
        output_config: { effort: "medium" },
        system,
        messages: [{ role: "user", content: userContent }],
      },
      { timeout: 25000 }
    );

    const textBlock = response.content.find((b): b is Anthropic.TextBlock => b.type === "text");
    const text = textBlock?.text?.trim();
    return text && text.length > 0 ? text : null;
  } catch (err) {
    console.error("AI personalization failed", err);
    return null;
  }
}
