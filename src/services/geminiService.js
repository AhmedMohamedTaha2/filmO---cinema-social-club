import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

/**
 * Generates an evocative, cinematic summary for a movie.
 * @param {string} title 
 * @param {string} overview 
 * @param {Array} genres 
 * @returns {Promise<string>}
 */
export async function getMovieSummary(title, overview, genres) {
  try {
    const genreNames = genres?.map(g => g.name).join(", ") || "";
    const prompt = `أنت ناقد سينمائي محترف ومبدع.
قم بكتابة ملخص سينمائي وجذاب لفيلم "${title}" في 3 جمل فقط.
التصنيفات: ${genreNames}
قصة الفيلم الأصلية: ${overview}

القواعد:
1. استخدم لغة عربية فصحى بسيطة وجذابة (أو مصرية راقية).
2. اجعل القارئ يتشوق لمشاهدة الفيلم.
3. لا تحرق الأحداث.
4. ابدأ فوراً بالملخص بدون مقدمات.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text().trim();
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return "عذراً، لم نتمكن من تلخيص الفيلم حالياً. الفيلم جميل ويستحق المشاهدة!";
  }
}
