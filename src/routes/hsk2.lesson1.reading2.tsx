import { createFileRoute } from "@tanstack/react-router";
import { FillInQuiz } from "@/lib/fill-in-quiz";

export const Route = createFileRoute("/hsk2/lesson1/reading2")({
  component: Reading2,
  head: () => ({
    meta: [
      { title: "HSK 2 Lesson 1 · Reading Part 2 — Fill in the blank" },
      { name: "description", content: "HSK 2 Lesson 1 reading Part 2: fill in the blank (Q21–25)." },
    ],
  }),
});

const OPTIONS = [
  { key: "A", chinese: "为什么", pinyin: "wèi shénme", english: "why" },
  { key: "B", chinese: "要",     pinyin: "yào",        english: "want / going to" },
  { key: "C", chinese: "最",     pinyin: "zuì",        english: "most" },
  { key: "D", chinese: "觉得",   pinyin: "juéde",      english: "to think / feel" },
  { key: "E", chinese: "贵",     pinyin: "guì",        english: "expensive" },
  { key: "F", chinese: "也",     pinyin: "yě",         english: "also" },
];

// Q21–25 answers B A D F C
const QUESTIONS = [
  { n: 21, before: "王方(", after: ")买一个新杯子。",
    fullChinese: "王方要买一个新杯子。",
    fullPinyin: "Wáng Fāng yào mǎi yí ge xīn bēizi.",
    english: "Wang Fang wants to buy a new cup.", answer: "B" },
  { n: 22, before: "昨天你(", after: ")没来我家吃饭？",
    fullChinese: "昨天你为什么没来我家吃饭？",
    fullPinyin: "Zuótiān nǐ wèi shénme méi lái wǒ jiā chī fàn?",
    english: "Why didn't you come to my house for dinner yesterday?", answer: "A" },
  { n: 23, before: "我(", after: ")这个衣服太大了，你看看那个吧。",
    fullChinese: "我觉得这个衣服太大了，你看看那个吧。",
    fullPinyin: "Wǒ juéde zhège yīfu tài dà le, nǐ kànkan nàge ba.",
    english: "I think these clothes are too big — take a look at that one.", answer: "D" },
  { n: 24, before: "我的小猫两岁多了，大卫的小猫(", after: ")两岁多了。",
    fullChinese: "我的小猫两岁多了，大卫的小猫也两岁多了。",
    fullPinyin: "Wǒ de xiǎo māo liǎng suì duō le, Dàwèi de xiǎo māo yě liǎng suì duō le.",
    english: "My kitten is over two, and David's kitten is also over two.", answer: "F" },
  { n: 25, before: "王老师(", after: ")喜欢吃苹果。",
    fullChinese: "王老师最喜欢吃苹果。",
    fullPinyin: "Wáng lǎoshī zuì xǐhuan chī píngguǒ.",
    english: "Teacher Wang loves eating apples most.", answer: "C" },
];

function Reading2() {
  return (
    <FillInQuiz
      routeId="reading2"
      crumb="HSK 2 · Lesson 1 · Reading"
      title="Part 2 — Fill in the blank (21–25)"
      intro="Choose the word that best completes each sentence. (Example: 这儿的羊肉很好吃，但是也很( E 贵 )。)"
      options={OPTIONS}
      questions={QUESTIONS}
      backTo="/hsk2/lesson1"
      backLabel="Lesson 1"
      nextTo="/hsk2/lesson1/reading3"
      nextLabel="Reading Part 3"
    />
  );
}
