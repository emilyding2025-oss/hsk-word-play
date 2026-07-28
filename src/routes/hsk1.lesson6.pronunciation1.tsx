import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson6/pronunciation1")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 1"
      subtitle="Listen and pick the two-syllable word you hear. Focus on the finals -in / -ing and -en / -eng."
      items={ITEMS}
      crumb="HSK 1 · Lesson 6 · Pronunciation"
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/pronunciation2"
      nextLabel="Pronunciation Part 2"
      choicesLabel="Pick the word you hear"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Pronunciation Part 1" }, { name: "description", content: "HSK 1 Lesson 6 pronunciation Part 1: pick the disyllabic word you hear." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "经验", pinyin: "jīngyàn", meaning: "experience",   prompt: "Pick the word", choices: ["jīngyàn", "jīnyán"],   correct: "jīngyàn" },
  { audio: "邀请", pinyin: "yāoqǐng", meaning: "to invite",    prompt: "Pick the word", choices: ["yāoqǐn", "yāoqǐng"],   correct: "yāoqǐng" },
  { audio: "修理", pinyin: "xiūlǐ",   meaning: "to repair",    prompt: "Pick the word", choices: ["xiūlǐ", "xiōnglǐ"],    correct: "xiūlǐ" },
  { audio: "危险", pinyin: "wēixiǎn", meaning: "dangerous",    prompt: "Pick the word", choices: ["wēixiǎn", "wēixiǎng"], correct: "wēixiǎn" },
  { audio: "春天", pinyin: "chūntiān", meaning: "spring",      prompt: "Pick the word", choices: ["chūntiān", "chōngtiān"], correct: "chūntiān" },
  { audio: "新年", pinyin: "xīnnián", meaning: "New Year",     prompt: "Pick the word", choices: ["xīnnián", "xīngnián"], correct: "xīnnián" },
  { audio: "商人", pinyin: "shāngrén", meaning: "businessman", prompt: "Pick the word", choices: ["shānrén", "shāngrén"], correct: "shāngrén" },
  { audio: "参观", pinyin: "cānguān", meaning: "to visit",     prompt: "Pick the word", choices: ["cānguān", "cāngguāng"], correct: "cānguān" },
];
