// ==========================================
// ✦ 測測你的人格屬性｜完整版
// 12 種人格 × 40 種關鍵字 × 15 道題目
// ==========================================

// ------------------------------------------
// 1. 40 種性格關鍵字
// ------------------------------------------

const keywordNames = [
  "理性", "感性", "觀察敏銳", "善於分析",
  "想像豐富", "直覺敏銳", "深思熟慮", "求知欲強",
  "善解人意", "親和力強", "慢熟", "重視承諾",
  "幽默風趣", "善於傾聽", "獨立自主", "重視陪伴",
  "行動派", "謹慎", "果斷", "有條理",
  "自律", "隨性", "堅持到底", "適應力強",
  "溫柔", "熱情", "敏感細膩", "樂觀",
  "內斂", "真誠", "浪漫", "好勝心強",
  "創意十足", "追求完美", "好奇心旺盛", "責任感強",
  "神秘感", "反差感", "自信", "自由奔放"
];

// ------------------------------------------
// 2. 12 種人格設定
// ------------------------------------------

const personalities = {
  P01: {
    name: "不服輸行動派",
    emoji: "🔥",
    tagline: "熱血主角型｜想到就去做，絕不輕易認輸！",
    description: "你充滿熱情與行動力，遇到困難時通常不會輕易退縮。比起一直停留在想像，你更喜歡親自嘗試、挑戰自己。你有著不服輸的精神，也希望自己的努力能夠有所成果。",
    strength: "你的優勢是勇於行動、敢於挑戰。記得偶爾停下腳步，確認方向也同樣重要。",
    quote: "「既然想做，那就全力以赴！」"
  },
  P02: {
    name: "細節解讀者",
    emoji: "🔍",
    tagline: "冷靜軍師型｜真相往往藏在不起眼的細節裡。",
    description: "你習慣先觀察、再思考，不容易只憑第一印象做出判斷。你喜歡理解事情背後的原因，也擅長從資訊中找出線索，是個思考細膩的人。",
    strength: "你的分析能力與觀察力是很棒的優勢。不過不必每件事都追求完美答案，有時相信自己的直覺也很好。",
    quote: "「等等，這件事情好像還有其他線索。」"
  },
  P03: {
    name: "可靠支援者",
    emoji: "🛡️",
    tagline: "溫柔守護者型｜不一定最耀眼，卻總是值得信賴。",
    description: "你重視承諾，也願意在別人需要時提供實際幫助。比起說很多漂亮的話，你更傾向用行動表達關心，是團體中讓人安心的存在。",
    strength: "你的責任感與可靠程度很珍貴。也別忘了，你不需要承擔所有人的事情。",
    quote: "「有需要的話，我會在這裡。」"
  },
  P04: {
    name: "獨立思考者",
    emoji: "🌙",
    tagline: "神秘獨行者型｜不隨波逐流，走自己的方向。",
    description: "你有自己的想法，也很重視個人空間。面對群體意見時，你不一定會跟著大家走，而是傾向先思考自己真正認同的是什麼。",
    strength: "你的獨立與主見能幫助你保有自己的方向。適時和信任的人交流，也能讓你看見不同的可能。",
    quote: "「我有自己的答案，不必和所有人一樣。」"
  },
  P05: {
    name: "天生表演者",
    emoji: "🎤",
    tagline: "活力氣氛組型｜有趣的日常，當然要一起分享！",
    description: "你喜歡交流，也擅長讓氣氛變得輕鬆有趣。你可能很享受和別人一起聊天、分享生活，常常成為團體中帶來活力的人。",
    strength: "你的表達能力與親和力能讓人更容易靠近你。也可以試著享受安靜獨處的時光。",
    quote: "「今天的日常，也要有一點精彩！」"
  },
  P06: {
    name: "靈感製造機",
    emoji: "🎨",
    tagline: "天才創作者型｜腦中的點子，總有一天會成真！",
    description: "你擁有豐富的創意，喜歡嘗試不同的方法，也不滿足於一成不變。當你有了靈感，往往會想辦法把它轉化成真正的作品或成果。",
    strength: "你的創造力能帶來不同的可能。若能搭配一些實際規劃，靈感就更容易實現。",
    quote: "「普通的事情，也能變成獨一無二的作品。」"
  },
  P07: {
    name: "隨心探索家",
    emoji: "🍃",
    tagline: "自由冒險家型｜世界這麼大，當然要多看看！",
    description: "你對新鮮事物充滿好奇，喜歡探索未知，也不太喜歡被固定規則限制。遇到變化時，你通常願意調整自己，尋找新的體驗。",
    strength: "你的好奇心與適應力讓生活充滿可能。適度安排目標，能讓每一次探索更有收穫。",
    quote: "「不知道前面有什麼？那就去看看吧！」"
  },
  P08: {
    name: "細節收藏家",
    emoji: "💎",
    tagline: "優雅完美主義型｜每個細節，都值得好好對待。",
    description: "你重視品質與完成度，做事時通常會注意細節，也喜歡有條理的安排。你希望事情能按照理想的方式完成，對自己有一定的要求。",
    strength: "你的細心與自律讓你很有執行力。記得不必每件事都做到百分之百，完成本身也值得肯定。",
    quote: "「小地方做好了，整體自然會更出色。」"
  },
  P09: {
    name: "反差系傲嬌",
    emoji: "🍓",
    tagline: "傲嬌反差型｜嘴上說還好，其實心裡很在意！",
    description: "你可能有點好勝，不太喜歡輕易示弱，但內心其實很在意周圍的人事物。你有自己的堅持，也可能在不經意間展現出令人意外的柔軟。",
    strength: "你的真實與反差讓你很有個人特色。適度表達自己的感受，能讓別人更理解你。",
    quote: "「才、才沒有特別在意呢！」"
  },
  P10: {
    name: "情緒共感者",
    emoji: "☁️",
    tagline: "溫暖治癒型｜你總能注意到別人沒有說出口的心情。",
    description: "你對情緒很敏銳，容易察覺別人的感受，也願意花時間傾聽。你重視真誠的交流，希望身邊的人都能被理解與善待。",
    strength: "你的同理心能帶給別人支持。也要記得自己的感受同樣重要，不必總是優先照顧別人。",
    quote: "「每個人的心情，都值得被好好理解。」"
  },
  P11: {
    name: "長線布局者",
    emoji: "♟️",
    tagline: "謀略策劃型｜先看清方向，再一步步走向目標。",
    description: "你喜歡事先規劃，也擅長思考事情的先後順序。比起只看眼前，你更在意長遠的結果，會試著安排資源，讓每一步都更有效率。",
    strength: "你的規劃能力能幫助你穩定前進。不過計畫偶爾改變也沒關係，彈性也是一種能力。",
    quote: "「每一步，都在為下一步做好準備。」"
  },
  P12: {
    name: "浪漫幻想家",
    emoji: "🌌",
    tagline: "奇幻夢想家型｜平凡的日常，也藏著無限可能。",
    description: "你有豐富的內心世界，容易被美好的事物打動，也喜歡想像各種不同的可能。你能在日常中發現浪漫，讓生活多一點夢幻色彩。",
    strength: "你的感受力與想像力讓你擁有獨特視角。試著把想像化成小小的行動，會發現夢想也能逐漸靠近。",
    quote: "「只要還能想像，故事就不會結束。」"
  }
};

// ------------------------------------------
// 3. 選項計分工具
// p：主要人格、次要人格
// k：主要關鍵字、次要關鍵字、次要關鍵字
// ------------------------------------------

function option(text, p1, p2, k1, k2, k3) {
  return {
    text,
    personalityScores: [p1, p2],
    keywordScores: [k1, k2, k3]
  };
}

// ------------------------------------------
// 4. 15 道測驗題目
// ------------------------------------------

const questions = [
  {
    title: "如果來到一個完全陌生的環境，你會？",
    options: [
      option("先觀察周遭，了解環境和規則。", "P02", "P11", 3, 0, 6),
      option("主動認識新朋友，快速融入其中。", "P05", "P07", 9, 25, 34),
      option("先待在熟悉的角落，慢慢適應。", "P04", "P08", 10, 17, 28),
      option("對新環境充滿好奇，想探索各種可能。", "P07", "P12", 34, 4, 39)
    ]
  },
  {
    title: "朋友突然已讀不回，你會？",
    options: [
      option("回想剛才的對話，思考是不是哪裡不對。", "P02", "P09", 3, 26, 6),
      option("直接再傳一則訊息問問看。", "P05", "P03", 16, 25, 12),
      option("等對方有空再回，不太放在心上。", "P04", "P07", 14, 21, 27),
      option("腦中已經上演好幾種可能的劇情。", "P12", "P06", 4, 1, 5)
    ]
  },
  {
    title: "明天就要交作業，你會？",
    options: [
      option("早就安排好進度，照計畫完成。", "P08", "P11", 20, 19, 35),
      option("先完成最重要的部分，再慢慢補齊。", "P03", "P01", 35, 16, 22),
      option("靈感來了就一口氣完成！", "P06", "P12", 32, 5, 4),
      option("拖到最後一刻才突然爆發潛力。", "P09", "P07", 23, 21, 31)
    ]
  },
  {
    title: "如果能立即學會一項技能，你最想要？",
    options: [
      option("分析與推理，快速找出問題的答案。", "P02", "P11", 0, 3, 7),
      option("運動或表演，能自在地展現自己。", "P01", "P05", 38, 25, 31),
      option("心理與溝通，更了解別人的想法。", "P10", "P03", 8, 13, 24),
      option("藝術與創作，將腦中的想像實現。", "P06", "P12", 32, 4, 30)
    ]
  },
  {
    title: "在團體合作中，你通常是？",
    options: [
      option("負責整理資訊、分析問題的人。", "P02", "P11", 3, 19, 2),
      option("帶動氣氛、讓大家一起行動的人。", "P05", "P01", 12, 9, 25),
      option("默默協助大家、補足缺漏的人。", "P03", "P10", 35, 11, 13),
      option("提出新點子、讓事情變得有趣的人。", "P06", "P07", 32, 34, 39)
    ]
  },
  {
    title: "原本安排好的計畫突然被打亂，你會？",
    options: [
      option("先冷靜下來，重新安排步驟。", "P11", "P02", 19, 17, 3),
      option("沒關係！說不定會有意外驚喜。", "P07", "P05", 27, 23, 21),
      option("有點不知所措，需要時間適應。", "P04", "P10", 28, 26, 6),
      option("乾脆改變方向，試試不同的做法。", "P01", "P06", 16, 18, 32)
    ]
  },
  {
    title: "當你和別人意見不同時，你會？",
    options: [
      option("整理自己的想法，用理由說服對方。", "P02", "P11", 0, 3, 38),
      option("直接表達立場，不輕易退讓。", "P01", "P09", 31, 18, 29),
      option("先理解對方的想法，再找出共識。", "P10", "P03", 8, 13, 11),
      option("不一定要爭出結果，保留自己的想法就好。", "P04", "P07", 14, 28, 39)
    ]
  },
  {
    title: "如果要用一種方式介紹自己，你希望別人怎麼認識你？",
    options: [
      option("聰明細心，遇到問題總能保持冷靜。", "P02", "P08", 0, 2, 6),
      option("熱情勇敢，總是充滿行動力。", "P01", "P05", 25, 38, 16),
      option("溫柔可靠，是值得信任的人。", "P03", "P10", 24, 11, 8),
      option("獨特有想法，不輕易受到他人定義。", "P04", "P12", 14, 39, 36)
    ]
  },
  {
    title: "如果獲得一天完全自由的時間，你會？",
    options: [
      option("做一直想完成、卻沒時間做的事情。", "P08", "P11", 20, 22, 19),
      option("出門探索沒去過的地方。", "P07", "P01", 34, 23, 16),
      option("待在舒服的地方，享受自己的時間。", "P04", "P12", 28, 30, 14),
      option("找朋友一起創造有趣的回憶。", "P05", "P10", 15, 9, 12)
    ]
  },
  {
    title: "當你發現一件事情有很多未知的地方，你會？",
    options: [
      option("想辦法查清楚，直到理解為止。", "P02", "P08", 7, 3, 6),
      option("親自嘗試，從經驗中找答案。", "P07", "P01", 16, 34, 23),
      option("先觀察別人的反應，再決定要不要行動。", "P11", "P04", 2, 17, 19),
      option("發揮想像力，猜測各種有趣的可能。", "P12", "P06", 4, 5, 32)
    ]
  },
  {
    title: "如果隊伍中的夥伴遇到困難，你會？",
    options: [
      option("分析問題，找出最有效的解決方法。", "P02", "P11", 3, 0, 18),
      option("立刻站出來，陪他一起面對。", "P03", "P01", 11, 16, 22),
      option("先陪伴他，讓他知道自己不是孤單的。", "P10", "P03", 13, 24, 15),
      option("想出意想不到的方法幫他解決。", "P06", "P07", 32, 34, 23)
    ]
  },
  {
    title: "你最不能接受哪一種情況？",
    options: [
      option("明明有更好的方法，卻沒有人願意改變。", "P02", "P11", 7, 3, 38),
      option("想做的事情受到太多限制。", "P07", "P04", 39, 14, 21),
      option("重要的人受到委屈，卻無能為力。", "P03", "P10", 15, 24, 35),
      option("努力了很久，最後卻沒有達到理想。", "P08", "P01", 33, 31, 22)
    ]
  },
  {
    title: "如果大家都在期待你的表現，你會？",
    options: [
      option("做好充分準備，希望不辜負期待。", "P08", "P11", 20, 33, 19),
      option("把壓力轉化成動力，全力以赴。", "P01", "P05", 38, 25, 31),
      option("有些緊張，但會努力完成。", "P10", "P03", 26, 35, 29),
      option("不想被期待綁住，想照自己的方式表現。", "P04", "P07", 14, 39, 21)
    ]
  },
  {
    title: "如果你突然發現自己擅長一件從沒嘗試過的事情，你會？",
    options: [
      option("想了解自己為什麼擅長，研究其中的原因。", "P02", "P08", 3, 7, 6),
      option("趁著有興趣，繼續挑戰更困難的事情。", "P01", "P07", 31, 16, 38),
      option("想找熟悉的人分享這個發現。", "P05", "P10", 9, 29, 15),
      option("開始想像自己還有哪些意想不到的潛能。", "P06", "P12", 4, 32, 5)
    ]
  },
  {
    title: "如果能留下某種代表自己的印象，你希望是？",
    options: [
      option("聰明可靠，總能在關鍵時刻想出辦法。", "P11", "P02", 19, 0, 35),
      option("熱情勇敢，能帶給別人力量。", "P01", "P05", 25, 38, 16),
      option("溫柔真誠，讓人感到安心。", "P10", "P03", 24, 29, 8),
      option("獨特自由，永遠不被定義。", "P12", "P04", 30, 39, 36)
    ]
  }
];

// ------------------------------------------
// 5. 網站操作與測驗狀態
// ------------------------------------------

let currentQuestion = 0;
let answers = [];
let currentResult = null;

// 每次進入測驗，清空作答紀錄
function startQuiz() {
  currentQuestion = 0;
  answers = Array(questions.length).fill(null);
  currentResult = null;

  showScreen("quiz");
  renderQuestion();
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showHome() {
  showScreen("home");
}

// ------------------------------------------
// 6. 顯示題目
// ------------------------------------------

function renderQuestion() {
  const question = questions[currentQuestion];
  const total = questions.length;
  const progress = ((currentQuestion + 1) / total) * 100;

  document.getElementById("question-number").textContent =
    `QUESTION ${currentQuestion + 1} / ${total}`;

  document.getElementById("progress-percent").textContent =
    `${Math.round(progress)}%`;

  document.getElementById("progress-fill").style.width =
    `${progress}%`;

  document.getElementById("question-title").textContent =
    question.title;

  const optionsContainer = document.getElementById("options");
  optionsContainer.innerHTML = "";

  question.options.forEach((item, index) => {
    const button = document.createElement("button");

    button.className = "option-btn";
    button.textContent =
      `${String.fromCharCode(65 + index)}. ${item.text}`;

    if (answers[currentQuestion] === index) {
      button.classList.add("selected");
    }

    button.addEventListener("click", () => {
      selectOption(index);
    });

    optionsContainer.appendChild(button);
  });

  document.getElementById("prev-btn").style.visibility =
    currentQuestion === 0 ? "hidden" : "visible";
}

// ------------------------------------------
// 7. 選擇答案與切換題目
// ------------------------------------------

function selectOption(optionIndex) {
  answers[currentQuestion] = optionIndex;

  if (currentQuestion < questions.length 
- 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    showResult();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
}

// ------------------------------------------
// 8. 計算人格與關鍵字分數
// ------------------------------------------

function calculateScores() {
  const personalityScores = {};
  const personalityMainCounts = {};
  const keywordScores = {};

  Object.keys(personalities).forEach(id => {
    personalityScores[id] = 0;
    personalityMainCounts[id] = 0;
  });

  keywordNames.forEach((name, index) => {
    keywordScores[index] = 0;
  });

  answers.forEach((answerIndex, questionIndex) => {
    if (answerIndex === null) return;

    const selectedOption =
      questions[questionIndex].options[answerIndex];

    const [mainPersonality, secondaryPersonality] =
      selectedOption.personalityScores;

    // 人格主要傾向 +2，次要傾向 +1
    personalityScores[mainPersonality] += 2;
    personalityScores[secondaryPersonality] += 1;

    personalityMainCounts[mainPersonality]++;

    // 關鍵字主要 +2，另外兩個各 +1
    const [mainKeyword, secondaryKeyword1, secondaryKeyword2] =
      selectedOption.keywordScores;

    keywordScores[mainKeyword] += 2;
    keywordScores[secondaryKeyword1] += 1;
    keywordScores[secondaryKeyword2] += 1;
  });

  return {
    personalityScores,
    personalityMainCounts,
    keywordScores
  };
}

// ------------------------------------------
// 9. 決定唯一主人格
// ------------------------------------------

function getBestPersonality(scores, mainCounts) {
  const personalityOrder = Object.keys(personalities);

  personalityOrder.sort((a, b) => {
    // 第一順位：總分較高
    if (scores[b] !== scores[a]) {
      return scores[b] - scores[a];
    }

    // 第二順位：主要傾向次數較多
    if (mainCounts[b] !== mainCounts[a]) {
    return mainCounts[b] - mainCounts[a];
    }

    // 第三順位：固定人格順序
    return personalityOrder.indexOf(a) -
      personalityOrder.indexOf(b);
  });

  return personalityOrder[0];
}

// ------------------------------------------
// 10. 動態選出 4～6 個關鍵字
// ------------------------------------------

function getDynamicKeywords(scores) {
  const sortedKeywords = Object.keys(scores)
    .map(Number)
    .sort((a, b) => scores[b] 
- scores[a] || a - b);

  // 至少顯示前 4 名
  const selected = sortedKeywords.slice(0, 4);

  const fourthScore = scores[selected[3]];

  // 第 5、6 名若達到第 4 名分數的 80%，也加入
  for (let i = 4; i < Math.min(6, sortedKeywords.length); i++) {
    const score = scores[sortedKeywords[i]];

    if (score >= fourthScore * 0.8) {
      selected.push(sortedKeywords[i]);
    } else {
      break;
    }
  }

  return selected.map(index => keywordNames[index]);
}

// ------------------------------------------
// 11. 顯示測驗結果
// ------------------------------------------

function showResult() {
  const {
    personalityScores,
    personalityMainCounts,
    keywordScores
  } = calculateScores();

  const bestType = getBestPersonality(
    personalityScores,
    personalityMainCounts
  );

  const result = personalities[bestType];
  const dynamicKeywords = getDynamicKeywords(keywordScores);

  // 結果資料
  document.getElementById("result-emoji").textContent =
    result.emoji;

  document.getElementById("result-name").textContent =
    result.name;

  document.getElementById("result-tagline").textContent =
    result.tagline;

  document.getElementById("result-description").textContent =
    result.description;

  document.getElementById("result-strength").textContent =
    result.strength;

  document.getElementById("result-quote").textContent =
    result.quote;

  // 動態關鍵字
  const tags = document.getElementById("result-tags");
  tags.innerHTML = "";

  dynamicKeywords.forEach(tag => {
    const span = document.createElement("span");
    span.textContent = tag;
    tags.appendChild(span);
  });

  // 儲存結果，供分享功能使用
  currentResult = {
    ...result,
    keywords: dynamicKeywords,
    personalityId: bestType
  };

  window.currentResult = currentResult;

  document.getElementById("share-message").textContent = "";

  showScreen("result");
}

// ------------------------------------------
// 12. 重新測驗
// ------------------------------------------

function restartQuiz() {
  startQuiz();
}

// ------------------------------------------
// 13. 分享結果
// ------------------------------------------

async function shareResult() {
  const result = currentResult;

  if (!result) return;

  const text =
    `我的人格是「${result.name}」${result.emoji}\n` +
    `${result.tagline}\n` +
    `我的性格關鍵字：${result.keywords.join("、")}\n` +
    `快來測測你的人格屬性！`;

  try {
    await navigator.clipboard.writeText(text);

    document.getElementById("share-message").textContent =
      "已複製！快去分享給朋友吧 ✨";
  } catch (error) {
    document.getElementById("share-message").textContent =
      "目前無法自動複製，請手動複製結果文字。";
  }
}
// =========================
// 人格圖鑑功能
// =========================

function showEncyclopedia() {
  renderEncyclopedia();
  showScreen("encyclopedia");
}

// 建立十二張人格卡片
function renderEncyclopedia() {
  const grid = document.getElementById("personality-grid");

  grid.innerHTML = "";

  Object.keys(personalities).forEach(id => {
    const person = personalities[id];

    const card = document.createElement("button");
    card.className = "personality-card";

    card.innerHTML = `
      <span class="personality-emoji">${person.emoji}</span>
      <span class="personality-name">${person.name}</span>
      <span class="personality-hint">點擊探索 ✦</span>
    `;

    card.onclick = () => showPersonalityDetail(id);

    grid.appendChild(card);
  });
}

// 顯示單一人格的詳細介紹
function showPersonalityDetail(id) {
  const person = personalities[id];

  if (!person) return;

  document.getElementById("detail-emoji").textContent = person.emoji;
  document.getElementById("detail-name").textContent = person.name;
  document.getElementById("detail-tagline").textContent = person.tagline;
  document.getElementById("detail-description").textContent = person.description;
  document.getElementById("detail-motivation").textContent = person.motivation;
  document.getElementById("detail-strengths").textContent = person.strengths;
  document.getElementById("detail-blindspots").textContent = person.blindspots;
  document.getElementById("detail-relationships").textContent = person.relationships;
  document.getElementById("detail-needs").textContent = person.needs;
  document.getElementById("detail-growth").textContent = person.growth;
  document.getElementById("detail-quote").textContent = person.quote;

  showScreen("personality-detail");
}
