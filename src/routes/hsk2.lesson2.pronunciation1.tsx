import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk2/lesson2/pronunciation1")({
  component: Pron1,
  head: () => ({
    meta: [
      { title: "HSK 2 · Lesson 2 · Pronunciation Part 1 — Pick the word" },
      { name: "description", content: "Listen and choose the word / phrase you heard." },
    ],
  }),
});

// Q1 pairs and the answer chosen from the given answer key:
// (1) 火车站 (2) 大学生 (3) 方便面 (4) 电影院 (5) 女朋友 (6) 有意思 (7) 忙着呢 (8) 人家的
const ITEMS: ListenChoiceItem[] = [
  { audio: "火车站",   pinyin: "huǒchēzhàn",   meaning: "train station",    prompt: "?", choices: ["huǒchēzhàn", "fēijīchǎng"], correct: "huǒchēzhàn" },
  { audio: "大学生",   pinyin: "dàxuéshēng",   meaning: "college student",  prompt: "?", choices: ["wàizǔmǔ", "dàxuéshēng"],   correct: "dàxuéshēng" },
  { audio: "方便面",   pinyin: "fāngbiànmiàn", meaning: "instant noodles",  prompt: "?", choices: ["dàshǐguǎn", "fāngbiànmiàn"], correct: "fāngbiànmiàn" },
  { audio: "电影院",   pinyin: "diànyǐngyuàn", meaning: "cinema",           prompt: "?", choices: ["diànyǐngyuàn", "Jiǎnpǔzhài"], correct: "diànyǐngyuàn" },
  { audio: "女朋友",   pinyin: "nǚpéngyou",    meaning: "girlfriend",       prompt: "?", choices: ["nǚpéngyou", "xiǎo háizi"], correct: "nǚpéngyou" },
  { audio: "有意思",   pinyin: "yǒu yìsi",     meaning: "interesting",      prompt: "?", choices: ["yǒu yìsi", "méi yìsi"],    correct: "yǒu yìsi" },
  { audio: "忙着呢",   pinyin: "máng zhe ne",  meaning: "(is) busy",        prompt: "?", choices: ["duō zhe ne", "máng zhe ne"], correct: "máng zhe ne" },
  { audio: "人家的",   pinyin: "rénjia de",    meaning: "someone else's",   prompt: "?", choices: ["rénjia de", "hútu le"],    correct: "rénjia de" },
];

function Pron1() {
  return (
    <ListenChoiceQuiz
      crumb="HSK 2 · Lesson 2 · Pronunciation"
      title="Part 1 — Pick the word"
      subtitle="Listen carefully and choose which word or phrase you heard."
      items={ITEMS}
      backTo="/hsk2/lesson2"
      backLabel="Lesson 2"
      nextTo="/hsk2/lesson2/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Which word did you hear?"
    />
  );
}
