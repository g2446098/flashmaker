// FlashMaster 完全版

// 保存されているカードを読み込む or 初期データ
let cards = JSON.parse(localStorage.getItem("flashCards")) || [
  { front: "apple", back: "りんご", known: false },
  { front: "book", back: "本", known: false },
  { front: "cat", back: "ねこ", known: false }
];

let currentIndex = 0;

// HTML要素取得
const front = document.getElementById("front");
const back = document.getElementById("back");
const nextBtn = document.getElementById("next-btn");
const knowBtn = document.getElementById("know-btn");
const dontKnowBtn = document.getElementById("dontknow-btn");
const saveBtn = document.getElementById("save-btn");
const frontInput = document.getElementById("front-input");
const backInput = document.getElementById("back-input");
const status = document.getElementById("status");
const cardInner = document.getElementById("card-inner");

// カード表示更新
function updateCard() {
  const card = cards[currentIndex];
  front.textContent = card.front;
  back.textContent = card.back;
  cardInner.classList.remove("flip");
  status.textContent = `${currentIndex + 1} / ${cards.length} 枚`;
}

// データ保存
function saveData() {
  localStorage.setItem("flashCards", JSON.stringify(cards));
}

// 次のカード
function nextCard() {
  currentIndex = (currentIndex + 1) % cards.length;
  updateCard();
}

// クリックで裏返す
cardInner.addEventListener("click", () => {
  cardInner.classList.toggle("flip");
});

// 「できた」ボタン
knowBtn.addEventListener("click", () => {
  cards[currentIndex].known = true;
  saveData();
  nextCard();
});

// 「できない」ボタン
dontKnowBtn.addEventListener("click", () => {
  cards[currentIndex].known = false;
  saveData();
  nextCard();
});

// 「次へ」ボタン
nextBtn.addEventListener("click", nextCard);

// 新しいカードを追加
saveBtn.addEventListener("click", () => {
  const newFront = frontInput.value.trim();
  const newBack = backInput.value.trim();
  if (!newFront || !newBack) {
    alert("両方の入力欄を埋めてください！");
    return;
  }
  cards.push({ front: newFront, back: newBack, known: false });
  saveData();
  alert("カードを追加しました！");
  frontInput.value = "";
  backInput.value = "";
  updateCard();
});

// 初回表示
updateCard();
