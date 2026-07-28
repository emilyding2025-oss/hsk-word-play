import { createFileRoute } from "@tanstack/react-router";
import { ListenAnswerQuiz, type LAQuestion } from "@/lib/listen-answer-quiz";

export const Route = createFileRoute("/hsk1/lesson6/listening3")({
  component: () => (
    <ListenAnswerQuiz
      crumb="HSK 1 · Lesson 6 · Listening"
      title="Part 3 — Choose the answer"
      questions={QUESTIONS}
      backTo="/hsk1/lesson6"
      backLabel="Lesson 6"
      nextTo="/hsk1/lesson6/reading1"
      nextLabel="Reading Part 1"
    />
  ),
  head: () => ({ meta: [{ title: "HSK 1 Lesson 6 · Listening Part 3" }, { name: "description", content: "HSK 1 Lesson 6 listening Part 3: listen and pick the right answer." }] }),
});

const QUESTIONS: LAQuestion[] = [
  {
    script: [{ speaker: "M", text: "我会做中国菜，中国菜很好吃。" }],
    question: "他会做什么菜？",
    transcript: "我会做中国菜，中国菜很好吃。 问：他会做什么菜？",
    pinyin: "Wǒ huì zuò Zhōngguó cài, Zhōngguó cài hěn hǎo chī. Wèn: Tā huì zuò shénme cài?",
    english: "I can cook Chinese food; it's delicious. — What kind of food can he cook?",
    options: [
      { label: "A", chinese: "中国菜", pinyin: "Zhōngguó cài" },
      { label: "B", chinese: "美国菜", pinyin: "Měiguó cài" },
      { label: "C", chinese: "法国菜", pinyin: "Fǎguó cài" },
    ],
    correct: "A",
  },
  {
    script: [{ speaker: "M", text: "我的汉语名字是李朋，我会写我的汉语名字。" }],
    question: "他的汉语名字是什么？",
    transcript: "我的汉语名字是李朋，我会写我的汉语名字。 问：他的汉语名字是什么？",
    pinyin: "Wǒ de Hànyǔ míngzi shì Lǐ Péng, wǒ huì xiě wǒ de Hànyǔ míngzi. Wèn: Tā de Hànyǔ míngzi shì shénme?",
    english: "My Chinese name is Li Peng; I can write my Chinese name. — What is his Chinese name?",
    options: [
      { label: "A", chinese: "张朋", pinyin: "Zhāng Péng" },
      { label: "B", chinese: "王朋", pinyin: "Wáng Péng" },
      { label: "C", chinese: "李朋", pinyin: "Lǐ Péng" },
    ],
    correct: "C",
  },
  {
    script: [{ speaker: "M", text: "我的好朋友是中国人，他会说汉语。" }],
    question: "他的好朋友会说什么？",
    transcript: "我的好朋友是中国人，他会说汉语。 问：他的好朋友会说什么？",
    pinyin: "Wǒ de hǎo péngyou shì Zhōngguó rén, tā huì shuō Hànyǔ. Wèn: Tā de hǎo péngyou huì shuō shénme?",
    english: "My good friend is Chinese; he can speak Chinese. — What can his good friend speak?",
    options: [
      { label: "A", chinese: "英语", pinyin: "Yīngyǔ" },
      { label: "B", chinese: "汉语", pinyin: "Hànyǔ" },
      { label: "C", chinese: "法语", pinyin: "Fǎyǔ" },
    ],
    correct: "B",
  },
  {
    script: [{ speaker: "M", text: "我妈妈不会写汉字，我会写汉字。" }],
    question: "谁会写汉字？",
    transcript: "我妈妈不会写汉字，我会写汉字。 问：谁会写汉字？",
    pinyin: "Wǒ māma bú huì xiě Hànzì, wǒ huì xiě Hànzì. Wèn: Shéi huì xiě Hànzì?",
    english: "My mom can't write Chinese characters; I can. — Who can write Chinese characters?",
    options: [
      { label: "A", chinese: "我", pinyin: "wǒ" },
      { label: "B", chinese: "我妈妈", pinyin: "wǒ māma" },
      { label: "C", chinese: "我朋友", pinyin: "wǒ péngyou" },
    ],
    correct: "A",
  },
];
