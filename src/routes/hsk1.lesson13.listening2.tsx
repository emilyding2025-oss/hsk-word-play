import { createFileRoute } from "@tanstack/react-router";
import { MatchPictureQuiz, type MPChoice, type MPQuestion } from "@/lib/match-picture-quiz";
import imgA from "@/assets/l13-l2-a-cat-chair.jpg";
import imgB from "@/assets/l13-l2-b-sleeping.jpg";
import imgC from "@/assets/l13-l2-c-distractor.jpg";
import imgD from "@/assets/l13-l2-d-cooking.jpg";
import imgE from "@/assets/l13-l2-e-watching-tv.jpg";
import imgF from "@/assets/l13-l2-f-on-phone.jpg";

export const Route = createFileRoute("/hsk1/lesson13/listening2")({
  component: () => (
    <MatchPictureQuiz
      crumb="HSK 1 · Lesson 13 · Listening"
      title="Part 2 — Match the picture"
      subtitle="Listen to a short dialogue, then choose the picture it describes."
      choices={CHOICES}
      questions={QUESTIONS}
      backTo="/hsk1/lesson13"
      backLabel="Lesson 13"
      nextTo="/hsk1/lesson13/listening3"
      nextLabel="Listening Part 3"
    />
  ),
  head: () => ({
    meta: [
      { title: "HSK 1 Lesson 13 · Listening Part 2 — Match the picture" },
      { name: "description", content: "HSK 1 Lesson 13 listening Part 2: match dialogues to pictures." },
    ],
  }),
});

const CHOICES: MPChoice[] = [
  { id: "A", image: imgA, label: "A" },
  { id: "B", image: imgB, label: "B" },
  { id: "C", image: imgC, label: "C" },
  { id: "D", image: imgD, label: "D" },
  { id: "E", image: imgE, label: "E" },
  { id: "F", image: imgF, label: "F" },
];

const QUESTIONS: MPQuestion[] = [
  {
    dialogue: [
      { speaker: "M", text: "你昨天上午九点在做什么呢？" },
      { speaker: "F", text: "我在睡觉呢。" },
    ],
    correct: "B",
    transcript: "M: 你昨天上午九点在做什么呢？  F: 我在睡觉呢。",
    pinyin: "M: Nǐ zuótiān shàngwǔ jiǔ diǎn zài zuò shénme ne?  F: Wǒ zài shuì jiào ne.",
    english: "What were you doing yesterday at 9am? — I was sleeping.",
  },
  {
    dialogue: [
      { speaker: "M", text: "小猫在哪儿？" },
      { speaker: "F", text: "小猫在椅子上面。" },
    ],
    correct: "A",
    transcript: "M: 小猫在哪儿？  F: 小猫在椅子上面。",
    pinyin: "M: Xiǎo māo zài nǎr?  F: Xiǎo māo zài yǐzi shàngmiàn.",
    english: "Where is the kitten? — The kitten is on the chair.",
  },
  {
    dialogue: [
      { speaker: "M", text: "你喜欢做饭吗？" },
      { speaker: "F", text: "很喜欢。我在学习做中国菜。" },
    ],
    correct: "D",
    transcript: "M: 你喜欢做饭吗？  F: 很喜欢。我在学习做中国菜。",
    pinyin: "M: Nǐ xǐhuan zuò fàn ma?  F: Hěn xǐhuan. Wǒ zài xuéxí zuò Zhōngguó cài.",
    english: "Do you like cooking? — Very much. I'm learning to cook Chinese food.",
  },
  {
    dialogue: [
      { speaker: "F", text: "王老师在做什么呢？" },
      { speaker: "M", text: "我和朋友在家看电视呢。" },
    ],
    correct: "E",
    transcript: "F: 王老师在做什么呢？  M: 我和朋友在家看电视呢。",
    pinyin: "F: Wáng lǎoshī zài zuò shénme ne?  M: Wǒ hé péngyou zài jiā kàn diànshì ne.",
    english: "What is Teacher Wang doing? — I'm watching TV at home with a friend.",
  },
  {
    dialogue: [
      { speaker: "F", text: "喂，小明在吗？" },
      { speaker: "M", text: "他在打电话呢，你是谁？" },
    ],
    correct: "F",
    transcript: "F: 喂，小明在吗？  M: 他在打电话呢，你是谁？",
    pinyin: "F: Wéi, Xiǎo Míng zài ma?  M: Tā zài dǎ diànhuà ne, nǐ shì shéi?",
    english: "Hello, is Xiao Ming there? — He's on the phone. Who are you?",
  },
];
