/**
 * TTS client — uses the browser's built-in SpeechSynthesis API.
 *
 * No API key required; works in local dev out of the box.
 * When deploying to Lovable, you can switch back to the server-side
 * /api/tts endpoint (OpenAI gpt-4o-mini-tts) for higher quality.
 */

export type Speaker = "F" | "M";

/** Ensure voices are loaded (Chrome loads them async). */
let voicesReady: Promise<void> | null = null;
function ensureVoices(): Promise<void> {
  if (voicesReady) return voicesReady;
  voicesReady = new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve();
      return;
    }
    const existing = speechSynthesis.getVoices();
    if (existing.length > 0) {
      resolve();
      return;
    }
    speechSynthesis.addEventListener("voiceschanged", () => resolve(), { once: true });
    // Safety timeout — resolve anyway after 2s
    setTimeout(resolve, 2000);
  });
  return voicesReady;
}

/** Pick the best available Chinese voice for the requested speaker. */
async function pickVoice(speaker: Speaker): Promise<SpeechSynthesisVoice | null> {
  await ensureVoices();
  const voices = speechSynthesis.getVoices();
  if (voices.length === 0) return null;

  // Prefer zh-CN voices; female prefers Tingting, male prefers Yunyang.
  const femaleNames = ["Tingting", "Google 普通话（中国大陆）", "zh-CN"];
  const maleNames = ["Yunyang", "Li-mu", "zh-CN"];

  const preferred = speaker === "M" ? maleNames : femaleNames;
  for (const name of preferred) {
    const v = voices.find((v) => v.name.includes(name) || v.lang === "zh-CN");
    if (v) return v;
  }
  // Fallback: any zh voice
  return voices.find((v) => v.lang.startsWith("zh")) ?? voices[0];
}

/** Speak text synchronously (resolves when playback ends or is cancelled). */
async function speak(text: string, speaker: Speaker): Promise<void> {
  if (!("speechSynthesis" in window)) return;
  const voice = await pickVoice(speaker);
  return new Promise((resolve) => {
    const utter = new SpeechSynthesisUtterance(text);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = "zh-CN";
    }
    utter.rate = 0.85; // slightly slower for language learners
    utter.pitch = speaker === "M" ? 0.9 : 1.1;
    utter.onend = () => resolve();
    utter.onerror = () => resolve();
    // Cancel any ongoing speech before starting new
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  });
}

/**
 * Returns a placeholder URL — actual playback is handled via speechSynthesis.
 * Kept for API compatibility with components that expect a URL string.
 */
export async function fetchAudio(
  text: string,
  speaker: Speaker = "F",
  _instructions?: string,
): Promise<string> {
  // No real URL needed; components create `new Audio(url)` which will
  // silently fail, but we trigger speech synthesis directly.
  await speak(text, speaker);
  return "data:audio/mp3;base64,"; // placeholder so Audio() doesn't throw
}

/** Play multiple dialogue lines sequentially. */
export function playSequence(
  lines: { text: string; speaker: Speaker }[],
  onProgress?: (idx: number) => void,
): { promise: Promise<void>; stop: () => void } {
  let cancelled = false;

  const promise = (async () => {
    for (let idx = 0; idx < lines.length; idx++) {
      if (cancelled) return;
      onProgress?.(idx);
      await speak(lines[idx].text, lines[idx].speaker);
      if (cancelled) return;
      if (idx < lines.length - 1) {
        await new Promise((r) => setTimeout(r, 300));
      }
    }
  })();

  return {
    promise,
    stop: () => {
      cancelled = true;
      speechSynthesis.cancel();
    },
  };
}
