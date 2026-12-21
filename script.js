const questions = [
{
title: "如果你意外進入了動漫世界，你會？",
options: [
{ text: "先觀察環境，了解這個世界的規則。", type: "observer" },
{ text: "立刻尋找夥伴，認識新朋友！", type: "energetic" },
{ text: "先找個舒服的地方休息再說。", type: "lazy" },
{ text: "幻想自己會展開什麼樣的冒險。", type: "dreamer" }
]
},
{
title: "朋友突然已讀不回，你會？",
options: [
{ text: "可能在忙吧，先不打擾。", type: "observer" },
{ text: "再傳一個有趣的貼圖！", type: "energetic" },
{ text: "沒關係，我也先去做自己的事。", type: "lazy" },
{ text: "開始思考是不是自己說錯了什麼。", type: "dreamer" }
]
},
{
title: "明天就要交作業，你會？",
options: [
{ text: "早就安排好進度，按計畫完成。", type: "observer" },
{ text: "找朋友一起努力，互相加油！", type: "gentle" },
{ text: "先休息一下，最後再來個極限衝刺。", type: "lazy" },
{ text: "腦中有很多想法，卻不知道從哪開始。", type: "dreamer" }
]
},
{
title: "如果能選擇一種特殊能力，你想要？",
options: [
{ text: "讀取資訊，預測接下來發生的事。", type: "observer" },
{ text: "讓所有人都能感受到快樂。", type: "energetic" },
{ text: "瞬間移動到任何想去的地方。", type: "lazy" },
{ text: "創造夢境，進入想像中的世界。", type: "dreamer" }
]
},
{
title: "在團體合作中，你通常是？",
options: [
{ text: "負責整理資訊、安排事情的人。", type: "observer" },
{ text: "帶動氣氛，讓大家更有幹勁的人。", type: "energetic" },
{ text: "想到新點子，提供不同方向的人。", type: "chaos" },
{ text: "注意大家的感受，協助需要幫忙的人。", type: "gentle" }
]
},
{
title: "原本安排好的計畫突然被打亂，你會？",
options: [
{ text: "重新分析狀況，找出解決方法。", type: "observer" },
{ text: "沒關係！說不定會有新驚喜。", type: "chaos" },
{ text: "有點懶得處理，想先放空一下。", type: "lazy" },
{ text: "雖然有點失落，但會試著接受。", type: "gentle" }
]
},
{
title: "當你和別人意見不同時，你會？",
options: [
{ text: "先聽完對方的想法，再分析利弊。", type: "observer" },
{ text: "直接說出自己的想法，坦率溝通。", type: "chaos" },
{ text: "如果不是很重要，就不特別爭論。", type: "lazy" },
{ text: "希望能找到雙方都舒服的方式。", type: "gentle" }
]
},
{
title: "如果你是故事主角，你希望自己是？",
options: [
{ text: "冷靜可靠、總能看穿真相的角色。", type: "observer" },
{ text: "活力滿滿、能照亮大家的角色。", type: "energetic" },
{ text: "看似隨性，卻總能創造奇蹟的角色。", type: "lazy" },
{ text: "擁有豐富內心世界的神秘角色。", type: "dreamer" }
]
}
];

const personalities = {
observer: {
name: "冰山觀察家",
emoji: "❄️",
tagline: "安靜不是沒有想法，而是你看得比別人更仔細。",
description: "你習慣先觀察再行動，擁有冷靜的思考方式。面對事情時，你不容易被情緒左右，總能注意到別人忽略的小細節。",
tags: ["冷靜理性", "細心", "觀察力強", "可靠"],
strength: "你擅長分析問題，也能在混亂中找到方向。不過偶爾也可以放下思考，讓自己享受當下。",
quote: "「我只是還在觀察，並不代表我什麼都不知道。」"
},
energetic: {
name: "氣氛製造機",
emoji: "☀️",
tagline: "有你在的地方，總是多了一點陽光。",
description: "你充滿活力，喜歡和人交流，也很容易替周圍帶來歡樂。你相信一起分享的快樂，總是比獨自享受更有趣。",
tags: ["活潑開朗", "熱情", "親和力", "行動派"],
strength: "你很懂得帶動氣氛，也能讓別人感受到溫暖。記得有時候也要留一點時間給自己。",
quote: "「今天也要讓世界變得有趣一點！」"
},
lazy: {
name: "拖延系天才",
emoji: "🍮",
tagline: "看起來悠閒，其實自有一套生存法則。",
description: "你不喜歡被過多規則束縛，重視自由與舒適。雖然偶爾會拖延，但遇到真正感興趣的事情時，也能展現驚人的專注力。",
tags: ["隨性自由", "適應力", "有創意", "享受生活"],
strength: "你能用自己的步調面對生活，也懂得尋找輕鬆的方法。適度規劃能讓你的想法更容易實現。",
quote: "「不是我不努力，只是時機還沒成熟。」"
},
dreamer: {
name: "腦內劇場導演",
emoji: "🌙",
tagline: "你的腦海裡，永遠有一個精彩的世界。",
description: "你擁有豐富的想像力，也很容易注意到生活中的細微感受。你喜歡幻想各種可能，內心總是上演著不同的故事。",
tags: ["浪漫感性", "想像力", "敏銳", "有故事"],
strength: "你能從平凡的事物中發現特別之處，也擁有獨特的創造力。別忘了讓想像一步步變成現實。",
quote: "「現實只有一個，但我的想像可以有無限種。」"
},
gentle: {
name: "溫柔型支援角色",
emoji: "🌷",
tagline: "你不一定站在聚光燈下，卻是重要的存在。",
description: "你重視人與人之間的關係，容易察覺他人的情緒，也願意在別人需要時伸出援手。你的溫柔是一種很珍貴的力量。",
tags: ["體貼", "善解人意", "細膩", "有同理心"],
strength: "你擅長理解別人的感受，也能成為值得信任的夥伴。記得照顧別人的同時，也要重視自己的需求。",
quote: "「希望每個努力的人，都能被溫柔以待。」"
},
chaos: {
name: "混沌系主角",
emoji: "⚡",
tagline: "劇情怎麼發展，連你自己都不一定知道！",
description: "你有自己的想法，不喜歡一成不變，也樂於嘗試不同的可能性。偶爾看似難以預測，卻總能帶來意想不到的驚喜。",
tags: ["勇於嘗試", "獨立", "創意", "不按牌理出牌"],
strength: "你有突破框架的勇氣，也不害怕嘗試新事物。若能適時整理想法，你的創意會更容易發揮。",
quote: "「既然沒有人規定劇情，那就由我來決定！」"
}
};

let currentQuestion = 0;
let answers = [];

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

function startQuiz() {
currentQuestion = 0;
answers = Array(questions.length).fill(null);
showScreen("quiz");
renderQuestion();
}

function renderQuestion() {
const question = questions[currentQuestion];
const total = questions.length;
const progress = ((currentQuestion + 1) / total) * 100;

document.getElementById("question-number").textContent =
`QUESTION ${currentQuestion + 1} / ${total}`;

document.getElementById("progress-percent").textContent =
`${Math.round(progress)}%`;

document.getElementById("progress-fill").style.width = `${progress}%`;

document.getElementById("question-title").textContent = question.title;

const optionsContainer = document.getElementById("options");
optionsContainer.innerHTML = "";

question.options.forEach((option, index) => {
const button = document.createElement("button");
button.className = "option-btn";
button.textContent = `${String.fromCharCode(65 + index)}. ${option.text}`;

if (answers[currentQuestion] === option.type) {
button.classList.add("selected");
}

button.addEventListener("click", () => selectOption(option.type));
optionsContainer.appendChild(button);
});

document.getElementById("prev-btn").style.visibility =
currentQuestion === 0 ? "hidden" : "visible";
}

function selectOption(type) {
answers[currentQuestion] = type;

if (currentQuestion < questions.length - 1) {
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

function showResult() {
const scores = {};

Object.keys(personalities).forEach(type => {
scores[type] = 0;
});

answers.forEach(type => {
if (type) scores[type]++;
});

let bestType = Object.keys(scores)[0];

Object.keys(scores).forEach(type => {
if (scores[type] > scores[bestType]) {
bestType = type;
}
});

const result = personalities[bestType];

document.getElementById("result-emoji").textContent = result.emoji;
document.getElementById("result-name").textContent = result.name;
document.getElementById("result-tagline").textContent = result.tagline;
document.getElementById("result-description").textContent = result.description;
document.getElementById("result-strength").textContent = result.strength;
document.getElementById("result-quote").textContent = result.quote;

const tags = document.getElementById("result-tags");
tags.innerHTML = "";

result.tags.forEach(tag => {
const span = document.createElement("span");
span.textContent = tag;
tags.appendChild(span);
});

window.currentResult = result;
document.getElementById("share-message").textContent = "";

showScreen("result");
}

function restartQuiz() {
startQuiz();
}

async function shareResult() {
const result = window.currentResult;
if (!result) return;

const text = `我的動漫人格是「${result.name}」${result.emoji}\n${result.tagline}\n快來測測看你的動漫人格！`;

try {
await navigator.clipboard.writeText(text);
document.getElementById("share-message").textContent = "已複製！快去分享給朋友吧 ✨";
} catch (error) {
document.getElementById("share-message").textContent =
"目前無法自動複製，請手動複製結果文字。";
}
}
