import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/tts")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const { text, speaker, instructions: customInstructions } = (await request.json()) as {
          text?: string;
          speaker?: "F" | "M";
          instructions?: string;
        };
        if (!text) {
          return new Response(JSON.stringify({ error: "Missing text" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
          });
        }

        const apiKey = process.env.LOVABLE_API_KEY;
        if (!apiKey) {
          return new Response(JSON.stringify({ error: "TTS not configured" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        const isMale = speaker === "M";
        const voice = isMale ? "ash" : "shimmer";
        const defaultInstructions = isMale
          ? "Speak as a pleasant, warm young man with a bright, melodic voice. Clear and friendly, moderate pace — like a kind language tutor. Not deep or heavy."
          : "Speak as a sweet, melodic young woman with a light, airy, cheerful voice. Warm, gentle, and upbeat — like a friendly Mandarin tutor talking to beginners.";
        const instructions = customInstructions ?? defaultInstructions;


        const response = await fetch(
          "https://ai.gateway.lovable.dev/v1/audio/speech",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${apiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: "openai/gpt-4o-mini-tts",
              input: text,
              voice,
              instructions,
              response_format: "mp3",
            }),
          },
        );

        if (!response.ok) {
          const body = await response.text().catch(() => "");
          return new Response(JSON.stringify({ error: `TTS failed: ${response.status} ${body}` }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
          });
        }

        return new Response(response.body, {
          headers: { "Content-Type": "audio/mpeg" },
        });
      },
    },
  },
});
