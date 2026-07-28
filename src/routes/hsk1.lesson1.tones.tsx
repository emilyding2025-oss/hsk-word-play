import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson1/tones")({
  component: Part6,
  head: () => ({
    meta: [
      { title: "HSK 1 · Lesson 1 · Part 6 — Pick the tone" },
      { name: "description", content: "Listen to a Mandarin syllable and choose which tone you hear (1, 2, 3 or 4)." },
    ],
  }),
});

const TONES = ["1st (¯)", "2nd (´)", "3rd (ˇ)", "4th (`)"];

const ITEMS: ListenChoiceItem[] = [
  { audio: "不", pinyin: "bù",   meaning: "no / not",          prompt: "bu",   choices: TONES, correct: "4th (`)" },
  { audio: "好", pinyin: "hǎo",  meaning: "good",              prompt: "hao",  choices: TONES, correct: "3rd (ˇ)" },
  { audio: "课", pinyin: "kè",   meaning: "class / lesson",    prompt: "ke",   choices: TONES, correct: "4th (`)" },
  { audio: "七", pinyin: "qī",   meaning: "seven",             prompt: "qi",   choices: TONES, correct: "1st (¯)" },
  { audio: "没", pinyin: "méi",  meaning: "not (have)",        prompt: "mei",  choices: TONES, correct: "2nd (´)" },
  { audio: "有", pinyin: "yǒu",  meaning: "to have",           prompt: "you",  choices: TONES, correct: "3rd (ˇ)" },
  { audio: "妈", pinyin: "mā",   meaning: "mom",               prompt: "ma",   choices: TONES, correct: "1st (¯)" },
  { audio: "姐", pinyin: "jiě",  meaning: "older sister",      prompt: "jie",  choices: TONES, correct: "3rd (ˇ)" },
  { audio: "哥", pinyin: "gē",   meaning: "older brother",     prompt: "ge",   choices: TONES, correct: "1st (¯)" },
  { audio: "个", pinyin: "gè",   meaning: "measure word",      prompt: "ge",   choices: TONES, correct: "4th (`)" },
];

function Part6() {
  return (
    <ListenChoiceQuiz
      title="Part 6 — Pick the tone"
      subtitle="Listen to the syllable and choose the tone you hear."
      items={ITEMS}
      backTo="/hsk1/lesson1"
      nextTo="/hsk1/lesson1/dialogues"
      nextLabel="Next: Part 7 greetings"
      choicesLabel="Which tone did you hear?"
    />
  );
}
