
const startBtn = document.getElementById("startBtn");
const hero = document.querySelector(".hero");

let currentGame = [];
let currentIndex = 0;
let score = 0;
let language = "hi";

const categories = [
  { id: "logic", name: "IQ & LOGIC LAB", icon: "🧠" },
  { id: "memory", name: "MEMORY CORE", icon: "🔮" },
  { id: "strategy", name: "STRATEGY ARENA", icon: "♟️" },
  { id: "detective", name: "DETECTIVE MIND", icon: "🔎" },
  { id: "spatial", name: "SPATIAL INTELLIGENCE", icon: "🧊" },
  { id: "focus", name: "FOCUS & REACTION", icon: "🎯" }
];

const text = {
  hi: {
    title: "अपनी चुनौती चुनो",
    score: "स्कोर",
    next: "अगला सवाल →",
    finish: "शानदार! चुनौती पूरी हुई।",
    back: "← वापस",
    correct: "सही जवाब!",
    wrong: "गलत जवाब!",
    answer: "सही उत्तर",
    again: "दोबारा खेलें"
  },
  en: {
    title: "SELECT YOUR CHALLENGE",
    score: "SCORE",
    next: "NEXT QUESTION →",
    finish: "Challenge completed!",
    back: "← BACK",
    correct: "Correct answer!",
    wrong: "Wrong answer!",
    answer: "Correct answer",
    again: "PLAY AGAIN"
  }
};

startBtn.addEventListener("click", showCategories);

function showCategories() {
  hero.innerHTML = `
    <p class="eyebrow">NEUROXIS GAME SYSTEM</p>
    <h1>${text[language].title}</h1>
    <button onclick="toggleLanguage()">
      ${language === "hi" ? "ENGLISH" : "हिन्दी"}
    </button>
    <div id="categoryList" style="
      display:grid;
      grid-template-columns:1fr 1fr;
      gap:12px;
      width:100%;
      max-width:550px;
      margin-top:30px;">
    </div>
  `;

  const list = document.getElementById("categoryList");

  categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category.icon + " " + category.name;
    button.style.minHeight = "95px";
    button.style.padding = "12px";
    button.style.fontSize = "12px";

    button.addEventListener("click", () => {
      openCategory(category.id);
    });

    list.appendChild(button);
  });
}

function toggleLanguage() {
  language = language === "hi" ? "en" : "hi";
  showCategories();
}

function openCategory(id) {
  const saved = JSON.parse(
  localStorage.getItem("NEUROXIS_PROGRESS") || "null"
);

if (saved && saved.categoryId === id) {
  currentIndex = Math.min(saved.currentIndex + 1, window.NEUROXIS_BANK[id].length);
  score = saved.score || 0;
} else {
  currentIndex = 0;
  score = 0;
}

  if (currentGame.length === 0) {
    alert("Challenges coming soon!");
    return;
  }

  showQuestion();
}

function showQuestion() {
  if (currentIndex >= currentGame.length) {
    showResults();
    return;
  }

  const q = currentGame[currentIndex];
  const question = q.question[language];

  hero.innerHTML = `
    <p class="eyebrow">NEUROXIS CHALLENGE</p>
    <h2 style="color:#00d9ff;margin-bottom:15px;">
      ${q.level}
    </h2>

    <p style="color:#aaa9c5;margin-bottom:15px;">
      ${text[language].score}: ${score}
    </p>

    <h2 style="font-size:21px;line-height:1.5;margin:15px 0;">
      ${question}
    </h2>

    <div id="options" style="
      display:grid;
      grid-template-columns:1fr;
      gap:12px;
      width:100%;
      max-width:450px;
      margin:20px auto;">
    </div>

    <p id="feedback" style="margin:15px 0;"></p>

    <button id="nextBtn" style="display:none;">
      ${text[language].next}
    </button>

    <button onclick="showCategories()" style="margin-top:20px;">
      ${text[language].back}
    </button>
  `;

  const options = document.getElementById("options");

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.style.width = "100%";

    button.addEventListener("click", () => {
      checkAnswer(index, button);
    });

    options.appendChild(button);
  });
}

function checkAnswer(selected, selectedButton) {
  const q = currentGame[currentIndex];
  const buttons = document.querySelectorAll("#options button");
  const feedback = document.getElementById("feedback");

  buttons.forEach(button => button.disabled = true);

  if (selected === q.answer) {
    score++;
    feedback.textContent = text[language].correct;
    feedback.style.color = "#00f5b8";
  } else {
    feedback.textContent = text[language].wrong +
      " " + text[language].answer + ": " +
      q.options[q.answer];
    feedback.style.color = "#ff6584";
  }

  feedback.textContent += "\n" + q.explanation[language];
saveProgress();
  document.getElementById("nextBtn").style.display = "inline-block";
  document.getElementById("nextBtn").onclick = () => {
    currentIndex++;
    showQuestion();
  };
}

function showResults() {
  hero.innerHTML = `
    <p class="eyebrow">NEUROXIS REPORT</p>
    <h1>${text[language].finish}</h1>
    <div style="font-size:45px;margin:25px;">
      ${score} / ${currentGame.length}
    </div>
    <button onclick="openCategoryAgain()">
      ${text[language].again}
    </button>
    <button onclick="showCategories()" style="margin-top:15px;">
      ${text[language].back}
    </button>
  `;
}

function openCategoryAgain() {
  const category = categories.find(c =>
    window.NEUROXIS_BANK[c.id] === currentGame
  );

  if (category) openCategory(category.id);
  else showCategories();
}
function saveProgress() {
  const category = categories.find(c =>
    window.NEUROXIS_BANK[c.id] === currentGame
  );

  const progress = {
    score: score,
    currentIndex: currentIndex,
    categoryId: category ? category.id : null,
    language: language
  };

  localStorage.setItem(
    "NEUROXIS_PROGRESS",
    JSON.stringify(progress)
  );
}
