import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson2/tones")({
  component: Part6,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 2 · Part 6 — Pick the tone" },
      { name: "description", content: "Listen to a Mandarin syllable and choose the tone: 1, 2, 3 or 4." },
    ],
  }),
});

const TONES = ["1st (¯)", "2nd (´)", "3rd (ˇ)", "4th (`)"];

const ITEMS: ListenChoiceItem[] = [
  { audio: "中", pinyin: "zhōng", meaning: "middle",       prompt: "zhong", choices: TONES, correct: "1st (¯)" },
  { audio: "面", pinyin: "miàn",  meaning: "noodles / face", prompt: "mian", choices: TONES, correct: "4th (`)" },
  { audio: "能", pinyin: "néng",  meaning: "can",          prompt: "neng",  choices: TONES, correct: "2nd (´)" },
  { audio: "手", pinyin: "shǒu",  meaning: "hand",         prompt: "shou",  choices: TONES, correct: "3rd (ˇ)" },
  { audio: "红", pinyin: "hóng",  meaning: "red",          prompt: "hong",  choices: TONES, correct: "2nd (´)" },
  { audio: "蓝", pinyin: "lán",   meaning: "blue",         prompt: "lan",   choices: TONES, correct: "2nd (´)" },
  { audio: "热", pinyin: "rè",    meaning: "hot",          prompt: "re",    choices: TONES, correct: "4th (`)" },
  { audio: "茶", pinyin: "chá",   meaning: "tea",          prompt: "cha",   choices: TONES, correct: "2nd (´)" },
  { audio: "想", pinyin: "xiǎng", meaning: "to want",      prompt: "xiang", choices: TONES, correct: "3rd (ˇ)" },
  { audio: "清", pinyin: "qīng",  meaning: "clear",        prompt: "qing",  choices: TONES, correct: "1st (¯)" },
];

function Part6() {
  return (
    <ListenChoiceQuiz
      title="Part 6 — Pick the tone"
      subtitle="Listen and choose the tone you hear."
      items={ITEMS}
      backTo="/hsk1/lesson2"
      nextTo="/hsk1/lesson2/dialogues"
      nextLabel="Next: Part 7 dialogues"
      choicesLabel="Which tone did you hear?"
    />
  );
}
