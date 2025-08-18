let cards = [
  { question: "What is HTML?", answer: "HTML is a markup language." },
  { question: "What is CSS?", answer: "CSS styles HTML content." },
  { question: "What is JavaScript?", answer: "JavaScript adds interactivity." },
  { question: "What is Figma?", answer: "Figma is a tool used for designing the UI/UX interface."},
  { question: "What is Bootstrap?", answer: "Bootstrap is a front-end framework used to design responsive and mobile-friendly websites quickly and easily."},
  { question: "What is Flutter?", answer: "Flutter is an open-source UI toolkit by Google for building natively compiled applications for mobile, web, and desktop from a single codebase."},
  { question: "What is Cloud computing?", answer: "Cloud computing is the delivery of computing services like storage, servers, databases, and software over the internet on a pay-as-you-go basis."},
  { question: "What is cyber security?", answer: "Cyber security is the practice of protecting systems, networks, and data from cyber threats and attacks."},
  { question: "What are front-end Frameworks?", answer: "Front-End Frameworks React.js,Angular,Vue.js,Bootstrap"},
  { question: "What is AI?", answer: "AI (Artificial Intelligence) is the simulation of human intelligence by machines, especially computer systems, to perform tasks like learning, reasoning, and problem-solving."},
  { question: "What is GitHub?", answer: "GitHub is a platform for hosting and collaborating on code using Git."},
];

let currentCardIndex = 0;
const card = document.getElementById("card");
const front = document.getElementById("card-front");
const back = document.getElementById("card-back");

function renderCard() {
  const current = cards[currentCardIndex];
  front.textContent = current.question;
  back.textContent = current.answer;
  card.classList.remove("flipped");
}

function flipCard() {
  card.classList.toggle("flipped");
}

function nextCard() {
  if (currentCardIndex < cards.length - 1) {
    currentCardIndex++;
    renderCard();
  }
}

function prevCard() {
  if (currentCardIndex > 0) {
    currentCardIndex--;
    renderCard();
  }
}

function addCard() {
  const q = document.getElementById("question").value.trim();
  const a = document.getElementById("answer").value.trim();
  if (q && a) {
    cards.push({ question: q, answer: a });
    currentCardIndex = cards.length - 1;
    renderCard();
  }
}

function editCard() {
  const q = document.getElementById("question").value.trim();
  const a = document.getElementById("answer").value.trim();
  if (q && a) {
    cards[currentCardIndex] = { question: q, answer: a };
    renderCard();
  }
}

function deleteCard() {
  if (cards.length > 0) {
    cards.splice(currentCardIndex, 1);
    currentCardIndex = Math.max(0, currentCardIndex - 1);
    renderCard();
  }
}

// Initialize
renderCard();
