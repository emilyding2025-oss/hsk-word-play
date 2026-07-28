import { createFileRoute } from "@tanstack/react-router";
import { ListenChoiceQuiz, type ListenChoiceItem } from "@/lib/listen-choice-quiz";

export const Route = createFileRoute("/hsk1/lesson5/pronunciation2")({
  component: () => (
    <ListenChoiceQuiz
      title="Pronunciation · Part 2 — Spot the non-儿化 word"
      subtitle="Listen to three words in each group and pick the one WITHOUT a retroflex (儿) ending."
      items={ITEMS}
      crumb="HSK 1 · Lesson 5 · Pronunciation"
      backTo="/hsk1/lesson5"
      backLabel="Lesson 5"
      nextTo="/hsk1/lesson5"
      nextLabel="Back to Lesson 5"
      choicesLabel="Which word has NO 儿 ending?"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 5 · Pronunciation Part 2 — 儿化" }, { name: "description", content: "HSK 1 Lesson 5 pronunciation Part 2: pick the word without a retroflex ending." }] }),
});

const ITEMS: ListenChoiceItem[] = [
  { audio: "男孩儿、东边、小人儿书", pinyin: "nánháir · dōngbian · xiǎorénrshū", meaning: "boy · east side · picture book", prompt: "Group 1", choices: ["男孩儿", "东边", "小人儿书"], correct: "东边" },
  { audio: "小碗儿、旁边儿、见面",   pinyin: "xiǎowǎnr · pángbiānr · jiànmiàn",  meaning: "small bowl · beside · to meet",  prompt: "Group 2", choices: ["小碗儿", "旁边儿", "见面"], correct: "见面" },
  { audio: "着急、小鸡儿、小猫儿",   pinyin: "zháojí · xiǎojīr · xiǎomāor",      meaning: "anxious · chick · kitten",       prompt: "Group 3", choices: ["着急", "小鸡儿", "小猫儿"], correct: "着急" },
  { audio: "玩意儿、找茬儿、找钱",   pinyin: "wányìr · zhǎochár · zhǎoqián",     meaning: "gadget · nitpick · give change", prompt: "Group 4", choices: ["玩意儿", "找茬儿", "找钱"], correct: "找钱" },
  { audio: "一圈儿、发髻、手绢儿",   pinyin: "yìquānr · fàjì · shǒujuànr",       meaning: "one loop · hair bun · handkerchief", prompt: "Group 5", choices: ["一圈儿", "发髻", "手绢儿"], correct: "发髻" },
  { audio: "一点儿、五点、一会儿",   pinyin: "yìdiǎnr · wǔ diǎn · yíhuìr",       meaning: "a little · five o'clock · a moment", prompt: "Group 6", choices: ["一点儿", "五点", "一会儿"], correct: "五点" },
  { audio: "立夏、一下儿、打盹儿",   pinyin: "lìxià · yíxiàr · dǎdǔnr",          meaning: "Start of Summer · briefly · to nap", prompt: "Group 7", choices: ["立夏", "一下儿", "打盹儿"], correct: "立夏" },
  { audio: "饺子馅儿、饺子皮儿、毛皮", pinyin: "jiǎozi xiànr · jiǎozi pír · máopí", meaning: "dumpling filling · dumpling skin · fur", prompt: "Group 8", choices: ["饺子馅儿", "饺子皮儿", "毛皮"], correct: "毛皮" },
];
