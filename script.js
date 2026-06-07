// Quote collections: exactly 30 quotes per jar category.
const confidenceQuotes = [
  "You are more capable than your doubts suggest.",
  "Confidence grows every time you keep a promise to yourself.",
  "Walk into the room like you belong there, because you do.",
  "Your voice matters, even before it shakes.",
  "Courage is confidence in motion.",
  "You do not need permission to believe in yourself.",
  "Own your story; it is your power source.",
  "Self-trust turns small steps into bold moves.",
  "You are not behind; you are becoming.",
  "Confidence is built, not born.",
  "Speak kindly to yourself; your mind is listening.",
  "You have survived every hard day so far.",
  "Act like the person you are becoming.",
  "Your potential is bigger than this moment.",
  "Great things happen when you stop shrinking.",
  "The way you carry yourself teaches others how to treat you.",
  "Be proud of progress no one else can see.",
  "Your uniqueness is your advantage.",
  "Confidence is quiet consistency.",
  "Show up first, perfect later.",
  "You are allowed to take up space.",
  "Believe in your effort before results appear.",
  "Your future self is cheering for you.",
  "Doubt less, do more.",
  "Trust the strength you earned in silence.",
  "You are enough for the next step.",
  "Your mindset can lift your whole day.",
  "Fear fades when action begins.",
  "Stand tall, even on uncertain days.",
  "You were made to shine, not hide."
];

const growthQuotes = [
  "Growth begins where comfort ends.",
  "Small daily improvements create extraordinary results.",
  "Progress beats perfection every time.",
  "Your habits are writing your future.",
  "Learn, unlearn, and keep moving.",
  "Every mistake can become a map.",
  "You are a work in progress and a masterpiece.",
  "The seed of success is planted in discipline.",
  "Keep watering your goals with consistent effort.",
  "Change feels hard until it feels natural.",
  "Success is a staircase, not an elevator.",
  "Try again, but wiser.",
  "You do not fail when you learn.",
  "Growth is choosing better, one decision at a time.",
  "The person you become is the real win.",
  "One brave choice can change your direction.",
  "You can start over without starting from zero.",
  "Your future is built in today's routines.",
  "Hard seasons grow strong roots.",
  "Level up quietly; results will speak.",
  "A little progress still counts.",
  "Your effort compounds like interest.",
  "Discomfort is often a sign of expansion.",
  "Keep going; clarity comes with action.",
  "You are closer than yesterday.",
  "Dream big, start small, stay consistent.",
  "Growth loves patience and persistence.",
  "You become what you repeatedly do.",
  "Today's challenge is tomorrow's strength.",
  "Evolve with intention."
];

const positivityQuotes = [
  "A grateful heart turns ordinary moments into joy.",
  "You carry sunshine even on cloudy days.",
  "Choose hope; it changes how you see everything.",
  "Good energy starts with kind thoughts.",
  "Breathe in peace, breathe out stress.",
  "There is beauty in this very moment.",
  "A positive mind is a powerful filter.",
  "Let your smile be your daily signature.",
  "Joy is often hidden in small things.",
  "You attract what you practice emotionally.",
  "Be the reason someone feels seen today.",
  "Kindness always comes back around.",
  "Focus on what is working, then build from there.",
  "Light grows where attention goes.",
  "Peace is a daily decision.",
  "You can reset your mood with one deep breath.",
  "Celebrate tiny wins; they become big victories.",
  "Optimism is strength in a softer form.",
  "Look for the lesson, not the loss.",
  "Today can still surprise you in beautiful ways.",
  "Energy flows where gratitude goes.",
  "Protect your peace like a priority.",
  "Speak life over your own day.",
  "Your vibe can uplift a whole room.",
  "Happiness is built from mindful moments.",
  "What you water grows, so water good thoughts.",
  "Choose calm over chaos when you can.",
  "You are allowed to enjoy your life now.",
  "Your presence is a gift.",
  "Find light, then share it."
];

const jars = {
  confidence: {
    title: "Confidence Jar",
    quotes: confidenceQuotes
  },
  growth: {
    title: "Growth Jar",
    quotes: growthQuotes
  },
  positivity: {
    title: "Positivity Jar",
    quotes: positivityQuotes
  }
};

const jarsSection = document.getElementById("jarsSection");
const notesSection = document.getElementById("notesSection");
const notesTitle = document.getElementById("notesTitle");
const numbersGrid = document.getElementById("numbersGrid");
const revealCard = document.getElementById("revealCard");
const quoteText = document.getElementById("quoteText");
const backBtn = document.getElementById("backBtn");
const musicToggle = document.getElementById("musicToggle");
const bgMusic = document.getElementById("bgMusic");

let selectedJarKey = null;
let selectedQuoteIndex = null;
let cardRevealed = false;

function shuffleArray(items) {
  // Fisher-Yates shuffle to randomize 1-30 on each open/refresh.
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function resetRevealCard() {
  cardRevealed = false;
  revealCard.classList.add("d-none");
  revealCard.querySelector(".reveal-front").classList.remove("d-none");
  const revealBack = revealCard.querySelector(".reveal-back");
  revealBack.classList.add("d-none");
  revealBack.classList.remove("revealed");
  quoteText.textContent = "";
}

function showNotesForJar(jarKey) {
  selectedJarKey = jarKey;
  selectedQuoteIndex = null;
  const jarData = jars[jarKey];

  notesTitle.textContent = `${jarData.title} - 30 Notes`;
  numbersGrid.innerHTML = "";
  resetRevealCard();

  const randomizedNumbers = shuffleArray(Array.from({ length: 30 }, (_, i) => i + 1));

  randomizedNumbers.forEach((number) => {
    const btn = document.createElement("button");
    btn.className = "note-btn";
    btn.textContent = number;
    btn.type = "button";
    btn.setAttribute("aria-label", `Open note number ${number}`);

    btn.addEventListener("click", () => {
      document.querySelectorAll(".note-btn").forEach((el) => el.classList.remove("active"));
      btn.classList.add("active");

      // Number 1 maps to quote index 0.
      selectedQuoteIndex = number - 1;
      cardRevealed = false;
      quoteText.textContent = "";

      revealCard.classList.remove("d-none");
      revealCard.querySelector(".reveal-front").classList.remove("d-none");

      const revealBack = revealCard.querySelector(".reveal-back");
      revealBack.classList.add("d-none");
      revealBack.classList.remove("revealed");
      revealCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    numbersGrid.appendChild(btn);
  });

  switchView(jarsSection, notesSection);
}

function switchView(fromEl, toEl) {
  fromEl.classList.remove("active-view");
  fromEl.classList.add("d-none");
  toEl.classList.remove("d-none");
  // Force style recalculation so transition applies when class is added.
  void toEl.offsetWidth;
  toEl.classList.add("active-view");
}

function backToJars() {
  notesSection.classList.remove("active-view");
  notesSection.classList.add("d-none");
  jarsSection.classList.remove("d-none");
  void jarsSection.offsetWidth;
  jarsSection.classList.add("active-view");
  resetRevealCard();
}

function revealQuote() {
  if (!selectedJarKey || selectedQuoteIndex === null || cardRevealed) {
    return;
  }

  const selectedQuote = jars[selectedJarKey].quotes[selectedQuoteIndex];
  quoteText.textContent = `“${selectedQuote}”`;

  revealCard.querySelector(".reveal-front").classList.add("d-none");
  const revealBack = revealCard.querySelector(".reveal-back");
  revealBack.classList.remove("d-none");
  revealBack.classList.add("revealed");
  cardRevealed = true;
}

function initJarClicks() {
  document.querySelectorAll(".jar-card").forEach((jarCard) => {
    jarCard.addEventListener("click", () => {
      showNotesForJar(jarCard.dataset.jar);
    });
  });
}

function initRevealCardEvents() {
  revealCard.addEventListener("click", revealQuote);
  revealCard.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      revealQuote();
    }
  });
}

backBtn.addEventListener("click", backToJars);
initJarClicks();
initRevealCardEvents();
initMusicToggle();
