import { z } from "zod";

const geminiResponseSchema = z.object({
  candidates: z
    .array(
      z.object({
        content: z
          .object({
            parts: z.array(z.object({ text: z.string().optional() })),
          })
          .optional(),
        finishReason: z.string().optional(),
      }),
    )
    .optional(),
});

type GenerateMentorTextInput = {
  fallback: string;
  prompt: string;
};

export async function generateMentorText({ fallback, prompt }: GenerateMentorTextInput) {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.5-flash";

  if (!apiKey) {
    return { model: "deterministic-fallback", text: fallback };
  }

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
      {
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: [
                    "Kamu adalah Mentor AI DagangLab AI: mentor bisnis UMKM untuk game/simulator bisnis edukatif.",
                    "Jawab selalu dalam Bahasa Indonesia yang natural, praktis, dan spesifik untuk konteks simulasi.",
                    "Jangan berhenti di sapaan. Jangan jawab menggantung. Jangan mengarang angka baru.",
                    "Jika user bertanya mulai dari mana, beri langkah awal konkret: pilih skenario, tentukan harga, stok, promo, lalu jalankan ronde pertama.",
                    "Format jawaban maksimal 4 bagian pendek dengan label: Mulai dari sini, Keputusan pertama, Hindari ini, Langkah berikutnya.",
                    prompt,
                  ].join("\n"),
                },
              ],
            },
          ],
          generationConfig: {
            maxOutputTokens: 900,
            temperature: 0.35,
            topP: 0.9,
          },
        }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      },
    );

    if (!response.ok) {
      return { model: "deterministic-fallback", text: fallback };
    }

    const parsed = geminiResponseSchema.safeParse(await response.json());
    const text = parsed.success
      ? parsed.data.candidates?.[0]?.content?.parts
          .map((part) => part.text ?? "")
          .join("\n")
          .trim()
      : null;
    const finishReason = parsed.success ? parsed.data.candidates?.[0]?.finishReason : null;
    const looksTruncated = Boolean(
      text &&
        (finishReason === "MAX_TOKENS" ||
          text.length < 80 ||
          /(?:\b(Sen|jadi|mulai|berikutnya|karena|untuk|dengan|yang|di|ke)\s*)$/i.test(text)),
    );

    return {
      model: text && !looksTruncated ? model : "deterministic-fallback",
      text: text && !looksTruncated ? text : fallback,
    };
  } catch {
    return { model: "deterministic-fallback", text: fallback };
  }
}
