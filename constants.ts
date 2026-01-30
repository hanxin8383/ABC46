import { Word } from './types';

// High-frequency CET-4/CET-6 Vocabulary Data
export const SEED_WORDS: Word[] = [
  {
    id: 1,
    englishWord: "Abandon",
    phonetic: "/əˈbændən/",
    chineseDefinition: "vt. 放弃，遗弃；n. 放任",
    englishExamples: [
      "He had to abandon his car and walk home.",
      "The child was found abandoned in a box.",
      "They abandoned the match because of rain."
    ],
    chineseExamples: [
      "他不得不弃车步行回家。",
      "那个孩子被发现遗弃在一个盒子里。",
      "因为下雨，他们取消了比赛。"
    ],
    quizQuestion: "He had to ________ his car and walk home.",
    quizOptions: ["keep", "abandon", "wash", "fix"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 2,
    englishWord: "Capacity",
    phonetic: "/kəˈpæsəti/",
    chineseDefinition: "n. 容量；能力；身份",
    englishExamples: [
      "The stadium has a seating capacity of 50,000.",
      "She has a great capacity for hard work.",
      "He acted in the capacity of a legal adviser."
    ],
    chineseExamples: [
      "这个体育场能容纳5万名观众。",
      "她工作能力很强。",
      "他以法律顾问的身份行事。"
    ],
    quizQuestion: "The stadium has a seating ________ of 50,000.",
    quizOptions: ["city", "capacity", "ability", "gravity"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 3,
    englishWord: "Debate",
    phonetic: "/dɪˈbeɪt/",
    chineseDefinition: "n. & v. 辩论，争论",
    englishExamples: [
      "The debate over the new policy continues.",
      "They debated whether to go or stay.",
      "The issue is still under debate."
    ],
    chineseExamples: [
      "关于新政策的辩论仍在继续。",
      "他们争论是去还是留。",
      "这个问题仍在争论中。"
    ],
    quizQuestion: "The ________ over the new policy continues.",
    quizOptions: ["date", "debate", "debt", "detail"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 4,
    englishWord: "Efficient",
    phonetic: "/ɪˈfɪʃnt/",
    chineseDefinition: "adj. 效率高的；有能力的",
    englishExamples: [
      "We need a more efficient way to process data.",
      "He is an efficient manager.",
      "New machines are more efficient than old ones."
    ],
    chineseExamples: [
      "我们需要一种更有效的数据处理方法。",
      "他是一位能干的经理。",
      "新机器比旧机器效率更高。"
    ],
    quizQuestion: "We need a more ________ way to process data.",
    quizOptions: ["ancient", "efficient", "sufficient", "deficient"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 5,
    englishWord: "Genuine",
    phonetic: "/ˈdʒenjuɪn/",
    chineseDefinition: "adj. 真正的；真诚的",
    englishExamples: [
      "Is the painting a genuine Picasso?",
      "She showed genuine concern for the homeless.",
      "He seems to be a genuine person."
    ],
    chineseExamples: [
      "这幅画是毕加索的真迹吗？",
      "她对无家可归者表现出了真诚的关怀。",
      "他似乎是一个真诚的人。"
    ],
    quizQuestion: "Is the painting a ________ Picasso?",
    quizOptions: ["fake", "genuine", "general", "genius"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 6,
    englishWord: "Harmony",
    phonetic: "/ˈhɑːməni/",
    chineseDefinition: "n. 和谐；融洽",
    englishExamples: [
      "They lived together in perfect harmony.",
      "The colors in the room are in harmony.",
      "We must strive for social harmony."
    ],
    chineseExamples: [
      "他们非常融洽地生活在一起。",
      "房间里的颜色很协调。",
      "我们必须努力实现社会和谐。"
    ],
    quizQuestion: "They lived together in perfect ________.",
    quizOptions: ["harm", "harmony", "money", "honey"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 7,
    englishWord: "Ignorant",
    phonetic: "/ˈɪɡnərənt/",
    chineseDefinition: "adj. 无知的；不知道的",
    englishExamples: [
      "He is completely ignorant of computer technology.",
      "Never be ignorant of your own rights.",
      "An ignorant person can be dangerous."
    ],
    chineseExamples: [
      "他对计算机技术一窍不通。",
      "永远不要无视自己的权利。",
      "无知的人可能是危险的。"
    ],
    quizQuestion: "He is completely ________ of computer technology.",
    quizOptions: ["ignorant", "ignore", "intelligent", "important"],
    correctOptionIndex: 0,
    isLearned: false
  },
  {
    id: 8,
    englishWord: "Maintenance",
    phonetic: "/ˈmeɪntənəns/",
    chineseDefinition: "n. 维护，保养；维持",
    englishExamples: [
      "The car needs regular maintenance.",
      "Maintenance of law and order is essential.",
      "He pays for the maintenance of his children."
    ],
    chineseExamples: [
      "汽车需要定期保养。",
      "维持法律和秩序是至关重要的。",
      "他支付抚养孩子的费用。"
    ],
    quizQuestion: "The car needs regular ________.",
    quizOptions: ["main", "maintenance", "remain", "mountain"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 9,
    englishWord: "Obstacle",
    phonetic: "/ˈɒbstəkl/",
    chineseDefinition: "n. 障碍，干扰",
    englishExamples: [
      "Fear of failure is the biggest obstacle to success.",
      "They overcame many obstacles to get married.",
      "The tree was a major obstacle on the road."
    ],
    chineseExamples: [
      "害怕失败是成功的最大障碍。",
      "他们克服了重重阻碍才结婚。",
      "这棵树是路上的一个主要障碍。"
    ],
    quizQuestion: "Fear of failure is the biggest ________ to success.",
    quizOptions: ["object", "obstacle", "observe", "obtain"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 10,
    englishWord: "Potential",
    phonetic: "/pəˈtenʃl/",
    chineseDefinition: "adj. 潜在的；n. 潜力",
    englishExamples: [
      "The new product has great sales potential.",
      "She is a potential leader of the party.",
      "You must realize your full potential."
    ],
    chineseExamples: [
      "新产品有很大的销售潜力。",
      "她是该党的潜在领导人。",
      "你必须发挥你的全部潜力。"
    ],
    quizQuestion: "You must realize your full ________.",
    quizOptions: ["part", "potential", "patent", "patient"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 11,
    englishWord: "Reluctant",
    phonetic: "/rɪˈlʌktənt/",
    chineseDefinition: "adj. 不情愿的，勉强的",
    englishExamples: [
      "She was reluctant to admit she was wrong.",
      "He gave a reluctant smile.",
      "They were reluctant to leave the party."
    ],
    chineseExamples: [
      "她不情愿承认自己错了。",
      "他勉强笑了一下。",
      "他们不愿离开聚会。"
    ],
    quizQuestion: "She was ________ to admit she was wrong.",
    quizOptions: ["ready", "reluctant", "reliable", "relative"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 12,
    englishWord: "Significant",
    phonetic: "/sɪɡˈnɪfɪkənt/",
    chineseDefinition: "adj. 重要的，意义重大的",
    englishExamples: [
      "This is a significant change in policy.",
      "There was a significant increase in sales.",
      "It is significant that he didn't reply."
    ],
    chineseExamples: [
      "这是政策上的一个重大变化。",
      "销售额有了显著增长。",
      "他没有回复，这很耐人寻味。"
    ],
    quizQuestion: "This is a ________ change in policy.",
    quizOptions: ["sign", "significant", "silent", "single"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 13,
    englishWord: "Tedious",
    phonetic: "/ˈtiːdiəs/",
    chineseDefinition: "adj. 乏味的，单调的",
    englishExamples: [
      "The work was tedious and tiring.",
      "He made a tedious 45-minute speech.",
      "Ironing shirts is a tedious job."
    ],
    chineseExamples: [
      "这项工作既乏味又累人。",
      "他发表了长达45分钟的乏味演讲。",
      "熨衬衫是一件枯燥的工作。"
    ],
    quizQuestion: "The work was ________ and tiring.",
    quizOptions: ["happy", "tedious", "fast", "easy"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 14,
    englishWord: "Ultimate",
    phonetic: "/ˈʌltɪmət/",
    chineseDefinition: "adj. 最终的，极端的",
    englishExamples: [
      "Our ultimate goal is peace.",
      "This car is the ultimate in luxury.",
      "He took the ultimate step of resigning."
    ],
    chineseExamples: [
      "我们的最终目标是和平。",
      "这辆车极尽奢华。",
      "他采取了辞职这一最后步骤。"
    ],
    quizQuestion: "Our ________ goal is peace.",
    quizOptions: ["under", "ultimate", "ugly", "upward"],
    correctOptionIndex: 1,
    isLearned: false
  },
  {
    id: 15,
    englishWord: "Vacant",
    phonetic: "/ˈveɪkənt/",
    chineseDefinition: "adj. 空着的；（职位）空缺的",
    englishExamples: [
      "The seat next to him was vacant.",
      "The position has been vacant for months.",
      "She had a vacant look on her face."
    ],
    chineseExamples: [
      "他旁边的座位是空的。",
      "这个职位已经空缺了好几个月。",
      "她脸上带着茫然的神情。"
    ],
    quizQuestion: "The seat next to him was ________.",
    quizOptions: ["vacant", "valid", "vague", "vain"],
    correctOptionIndex: 0,
    isLearned: false
  }
];
