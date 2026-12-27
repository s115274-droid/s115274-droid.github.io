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
    tagline: "我可以輸一次，但我不會因此停止前進。",
    description: "你擁有強烈的競爭心與行動力，不喜歡輕易認輸。看見別人的成就時，你常會想著自己也要做到，甚至做得更好。",
    strength: "積極主動、好勝、堅持目標，遇到挑戰時通常不輕易放棄。",
    quote: "我可以輸一次，但我不會因此停止前進。",
    motivation: "不想輸給別人，希望透過努力與挑戰證明自己的能力。",
    strengths: "積極主動、果斷、有毅力，擅長為目標付出行動。",
    blindspots: "不容易接受失敗，容易與別人比較，也可能對自己要求過高。",
    relationships: "欣賞認真努力的人，重視直接的交流，也希望自己的付出被看見。",
    needs: "希望自己的努力與能力能獲得肯定。",
    growth: "學會接受不完美，明白一次失敗並不能定義自己的價值。"
  },

  P02: {
    name: "細節解讀者",
    emoji: "🔍",
    tagline: "我想知道事情背後的原因。",
    description: "你習慣觀察與分析周遭事物，對模糊不清的資訊容易產生疑問。比起直接接受答案，你更喜歡自己整理線索、理解事情的原理。",
    strength: "觀察敏銳、邏輯清晰、善於分析，對未知事物充滿求知慾。",
    quote: "我不需要所有事情都有答案，但至少希望知道它為什麼如此。",
    motivation: "不喜歡資訊模糊，希望每件事情都有清楚、合理的解釋。",
    strengths: "觀察敏銳、邏輯清晰、善於分析，擁有強烈求知慾。",
    blindspots: "有時過度理性，容易忽略情緒，也可能因為反覆思考而感到疲累。",
    relationships: "喜歡有內容的交流，重視溝通的清晰度，也樂於理解不同觀點。",
    needs: "需要清楚的資訊、合理的解釋，以及理解事情的空間。",
    growth: "練習理解情緒，也接受有些事情暫時沒有明確答案。"
  },

  P03: {
    name: "可靠支援者",
    emoji: "🛡️",
    tagline: "我希望自己能成為值得依靠的人。",
    description: "你重視承諾與責任，當別人需要幫助時，往往會主動伸出援手。你不一定需要站在最顯眼的位置，但希望自己的存在能帶來實際幫助。",
    strength: "值得信賴、有責任感、樂於助人，擅長用實際行動支持別人。",
    quote: "我會盡力成為你的依靠，但也希望有一天，自己能放心地依靠別人。",
    motivation: "重視承諾與責任，看到別人需要幫助時，也會想伸出援手。",
    strengths: "值得信賴、有責任感、體貼，擅長用實際行動支持別人。",
    blindspots: "習慣自己承受壓力，不容易求助，也可能把責任看得太重。",
    relationships: "重視互相支持，常透過行動表達關心，希望成為可靠的存在。",
    needs: "希望自己的付出被理解，也能在需要時得到別人的支持。",
    growth: "學會接受別人的幫助，明白負責任不代表所有事情都要自己承擔。"
  },

  P04: {
    name: "獨立思考者",
    emoji: "🌙",
    tagline: "我想走自己的路。",
    description: "你重視自主性與個人空間，喜歡按照自己的想法做決定。比起跟隨大多數人的選擇，你更相信自己的判斷。",
    strength: "獨立自主、有主見、不容易受他人影響，擁有自己的判斷標準。",
    quote: "我想走自己的路，不代表我不需要同行的人。",
    motivation: "希望按照自己的想法生活，習慣獨立完成事情並自行做決定。",
    strengths: "獨立自主、有主見、自我要求高，不容易被群體意見左右。",
    blindspots: "有時過度重視個人空間，也可能太堅持自己的想法。",
    relationships: "重視彼此的自由與界線，不喜歡被過度干涉。",
    needs: "希望自己的選擇受到尊重，不必為了迎合別人而改變自己。",
    growth: "在保有自主性的同時，也試著接納不同意見與適度求助。"
  },

  P05: {
    name: "天生表演者",
    emoji: "🎤",
    tagline: "我想讓世界看見自己的光芒。",
    description: "你喜歡表達自己的想法與特色，也享受被注意、被欣賞的感覺。你希望自己的存在能留下印象，讓別人看見獨特的自己。",
    strength: "表達能力佳、富有魅力、充滿活力，擅長帶動氣氛。",
    quote: "我想讓世界看見我的光芒，但也希望有人看見光芒背後的我。",
    motivation: "喜歡成為大家注意的焦點，也享受用不同方式展現自己的特色。",
    strengths: "表達能力佳、富有魅力、創意豐富，擅長帶動氣氛。",
    blindspots: "容易受到他人評價影響，也可能因為被忽略而感到失落。",
    relationships: "喜歡熱鬧的互動與分享，希望自己的表達能得到回應。",
    needs: "希望被注意、被欣賞，也希望別人看見真實的自己。",
    growth: "不要只依靠別人的關注衡量自己，學會肯定自己的價值。"
  },

  P06: {
    name: "靈感製造機",
    emoji: "🎨",
    tagline: "我想創造世界還沒有的可能。",
    description: "你對新鮮事物充滿好奇，腦中經常冒出各種點子。比起遵循既有的方式，你更喜歡探索未知、嘗試不同可能。",
    strength: "創造力豐富、想像力強、思考靈活，經常能提出新點子。",
    quote: "世界已經有很多既定的答案了，我想試著創造新的可能。",
    motivation: "喜歡創造新事物，對新鮮事物充滿好奇，享受探索未知的過程。",
    strengths: "創造力豐富、想像力強、思考靈活，經常能提出新點子。",
    blindspots: "想法太多，容易分心，也可能因為選擇太多而難以決定方向。",
    relationships: "喜歡交流想法與新鮮事物，需要一定的自由與發揮空間。",
    needs: "希望自己的想法受到接納，也有機會將靈感實際完成。",
    growth: "練習整理想法、安排優先順序，讓靈感逐漸變成成果。"
  },

  P07: {
    name: "隨心探索家",
    emoji: "🍃",
    tagline: "我想按照自己的步調探索世界。",
    description: "你重視自由與當下的感受，不喜歡被固定的行程或規則限制。對你來說，生活不一定要事事安排好，保留探索與改變的空間也很重要。",
    strength: "隨和、有彈性、適應力佳，樂於體驗不同的人事物。",
    quote: "我不一定知道下一站在哪裡，但我想按照自己的步調走下去。",
    motivation: "希望生活保有自由，不想被固定行程綁住，也重視當下的感受。",
    strengths: "自由自在、隨性、適應力強，能夠享受不同的生活體驗。",
    blindspots: "容易受到當下心情影響，忽略原本安排，也可能對不感興趣的事情缺乏耐心。",
    relationships: "喜歡自然、輕鬆且沒有太多壓力的互動，不喜歡被過度干涉。",
    needs: "希望能按照自己的步調生活，不必為每個選擇向別人解釋。",
    growth: "在保有自由的同時，也練習完成重要的責任與安排。"
  },

  P08: {
    name: "品質追求者",
    emoji: "💎",
    tagline: "我不想辜負自己投入的每一分心力。",
    description: "你很重視成果的品質與完整度，對細節有自己的標準。完成一件事情時，你希望它不只是完成，而是能呈現出自己真正滿意的樣子。",
    strength: "細心、認真、重視品質，擅長發現細節並持續改善成果。",
    quote: "我不是想把每件事都變得完美，只是不想辜負自己投入的心力。",
    motivation: "希望每件事情都能盡可能完善，重視成果的品質與完成度。",
    strengths: "細心、認真、有標準，擅長改善細節並提升成果品質。",
    blindspots: "容易過度追求完美，可能因為小錯誤否定整體成果，也容易對自己和別人要求過高。",
    relationships: "重視承諾與做事品質，喜歡認真負責的合作方式。",
    needs: "希望自己的用心與堅持被理解，而不是被認為只是在挑剔。",
    growth: "學會接受不完美，並判斷什麼時候已經足夠好。"
  },

  P09: {
    name: "反差系傲嬌",
    emoji: "🍓",
    tagline: "才沒有特別在意……只是剛好記得而已。",
    description: "你的外在表現與內心感受有時不太一樣。對重要的人其實很在乎，卻不習慣直接表達，常常用彆扭的方式或實際行動傳達關心。",
    strength: "情感細膩、重視重要的人，擅長用自己的方式默默關心別人。",
    quote: "我才沒有特別在意……只是剛好記得你的事情而已。",
    motivation: "對重要的人其實很在乎，只是不習慣直接表達，喜歡用行動代替言語。",
    strengths: "重視感情、觀察細膩、外冷內熱，會默默記住重要的細節。",
    blindspots: "不容易坦率承認自己的情緒與需求，明明在意卻習慣逞強。",
    relationships: "對不熟悉的人可能比較有距離，熟悉之後則會展現溫暖與關心。",
    needs: "希望自己的彆扭能被理解，也希望別人尊重自己表達情感的步調。",
    growth: "練習坦率說出自己的感受與需求，不必總是用逞強掩飾在意。"
  },

  P10: {
    name: "情緒共感者",
    emoji: "☁️",
    tagline: "有些情緒不需要說出口，我好像也能感覺得到。",
    description: "你對情緒與氣氛相當敏銳，常能察覺別人沒有說出口的感受。周遭的情緒變化也容易影響你的心情，因此你很重視互動中的氛圍。",
    strength: "富有同理心、情緒敏銳、感受力強，能察覺他人的細微變化。",
    quote: "有些情緒不需要說出口，我好像也能隱約感覺得到。",
    motivation: "容易察覺別人的情緒變化，也容易受到周遭氣氛影響。",
    strengths: "同理心強、情緒敏銳、觀察細膩，重視人與人之間的情感交流。",
    blindspots: "容易受到他人情緒影響，偶爾忽略自己的感受，也可能反覆揣測別人的語氣或態度。",
    relationships: "重視互動氛圍，會留意他人的情緒變化，喜歡真誠的情感交流。",
    needs: "希望自己的敏感與感受力被理解，也需要安心表達情緒的空間。",
    growth: "練習分辨自己的情緒與別人的情緒，不必為所有人的心情負責。"
  },

  P11: {
    name: "長線布局者",
    emoji: "♟️",
    tagline: "我不一定能預測未來，但至少可以做好準備。",
    description: "你習慣提前思考與安排，喜歡讓事情有清楚的方向。比起毫無準備地面對變化，你更傾向先整理資訊、規劃步驟，讓自己安心。",
    strength: "擅長規劃、謹慎、有條理，能夠從長遠角度思考問題。",
    quote: "我不一定能預測未來，但至少可以為它做好準備。",
    motivation: "喜歡提前規劃，做好準備會讓自己更安心，也希望事情能掌握在自己手中。",
    strengths: "擅長規劃、目標導向、有條理，能預先思考可能遇到的問題。",
    blindspots: "習慣自己安排與掌控事情，不容易放心交給別人，也可能過度考慮未來。",
    relationships: "重視可靠與有安排的合作方式，不太喜歡臨時變動。",
    needs: "需要穩定的方向、明確的安排，以及能夠放心信任他人的空間。",
    growth: "練習接受計畫之外的可能，也試著放鬆掌控並相信他人。"
  },

  P12: {
    name: "浪漫幻想家",
    emoji: "🌌",
    tagline: "我期待有一天，能走進自己想像中的世界。",
    description: "你擁有豐富的內心世界，喜歡想像各種可能，也對未來抱有美好的期待。你容易被故事、景色與情感打動，並從想像中找到屬於自己的意義。",
    strength: "想像力豐富、富有理想、感受細膩，能從生活中發現美好。",
    quote: "我想像著世界的各種可能，也期待有一天，能親自走進那個夢想中的未來。",
    motivation: "喜歡幻想各種可能，對未來抱有理想，希望生活能實現心中的美好想像。",
    strengths: "想像力豐富、浪漫、富有憧憬，重視理想與生活中的美好。",
    blindspots: "容易沉浸在想像中，有時忽略現實安排，也可能因為理想與現實的差距而失落。",
    relationships: "喜歡分享故事、想像與理想，重視情感共鳴和精神上的交流。",
    needs: "希望自己的理想受到尊重，也希望生活中保有想像與美好的空間。",
    growth: "在保留想像力的同時，也試著把理想拆解成能逐步實現的小目標。"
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
  
  window.currentResult = currentResult;

  document.getElementById("share-message").textContent = "";

  // 查看詳細人格圖鑑按鈕
  let encyclopediaBtn = document.getElementById("result-encyclopedia-btn");

  if (!encyclopediaBtn) {
    encyclopediaBtn = document.createElement("button");

    encyclopediaBtn.id = "result-encyclopedia-btn";
    encyclopediaBtn.className = "primary-btn";
    encyclopediaBtn.textContent = "📖 查看詳細人格圖鑑";

    encyclopediaBtn.addEventListener("click", showEncyclopedia);

    document.getElementById("result").appendChild(encyclopediaBtn);
  }

  showScreen("result");
}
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
