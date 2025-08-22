const translations = {
  en: [
    "I’m proud of you.",
    "You did great.",
    "You can breathe and take it easy.",
    "It’s all going to be okay.",
    "I’m going to always be here for you."
  ],
  ar: [
    ".أنا فخور بك",
    ".لقد قمت بعمل رائع.",
    ".يمكنك أن تتنفس وتهدأ",
    ".كل شيء سيكون بخير",
    ".سأكون دائمًا هنا من أجلك"
  ],
  sv: [
    "Jag är stolt över dig.",
    "Du gjorde det bra.",
    "Du kan andas och ta det lugnt.",
    "Allt kommer att bli okej.",
    "Jag kommer alltid att finnas här för dig."
  ],
  pl: [
    "Jestem z ciebie dumny.",
    "Świetnie sobie poradziłeś.",
    "Możesz odetchnąć i wyluzować.",
    "Wszystko będzie dobrze.",
    "Zawsze będę przy tobie."
  ]
};

const writeStage = document.getElementById("write-stage");
const animStage = document.getElementById("anim-stage");
const input = document.getElementById("user-input");
const langSelect = document.getElementById("lang-select");
const releaseBtn = document.getElementById("release-btn");
const tokensContainer = document.getElementById("tokens-container");
const messagesContainer = document.getElementById("messages-container");
const backBtn = document.getElementById("back-btn");

let tokens = [];

input.addEventListener("input", () => {
  releaseBtn.disabled = !input.value.trim();
});

releaseBtn.addEventListener("click", () => {
  const text = input.value.trim();
  if (!text) return;

  prepareTokens(text);
  writeStage.classList.add("hidden");
  animStage.classList.remove("hidden");

  displayMessages();
});

backBtn.addEventListener("click", () => {
  tokensContainer.innerHTML = "";
  messagesContainer.innerHTML = "";
  input.value = "";
  releaseBtn.disabled = true;
  writeStage.classList.remove("hidden");
  animStage.classList.add("hidden");
});

function prepareTokens(text) {
  tokensContainer.innerHTML = "";
  tokens = text.split(/\s+/).filter(Boolean).map((word, i) => {
    const span = document.createElement("div");
    span.className = "token";
    span.textContent = word;

    const W = window.innerWidth;
    const H = window.innerHeight;

    const x = Math.random() * W - W / 2;
    const y = Math.random() * H - H / 2;
    const r = (Math.random() - 0.5) * 60;

    span.style.left = "50%";
    span.style.top = "50%";
    span.style.setProperty("--x", `${x}px`);
    span.style.setProperty("--y", `${y}px`);
    span.style.setProperty("--r", `${r + (Math.random() - 0.5) * 50}deg`);

    tokensContainer.appendChild(span);

    setTimeout(() => {
      span.style.animation = `fall 2s ease-in-out forwards`;
      span.style.animationDelay = `${i * 0.02}s`;
    }, 50);

    return span;
  });
}

function displayMessages() {
  const lang = langSelect.value;
  const msgs = translations[lang];
  messagesContainer.innerHTML = "";

  msgs.forEach((msg, idx) => {
    setTimeout(() => {
      const div = document.createElement("div");
      div.className = "message";
      div.textContent = msg;
      messagesContainer.appendChild(div);
    }, idx * 1000);
  });
}
