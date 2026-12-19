const STORAGE_KEY = "recall_flashcards_v1";
const starterCards = [
  { id: crypto.randomUUID(), question: "What does HTML stand for?", answer: "HyperText Markup Language. It is used to structure content on web pages." },
  { id: crypto.randomUUID(), question: "What is CSS used for?", answer: "CSS (Cascading Style Sheets) controls the visual presentation and layout of web pages." },
  { id: crypto.randomUUID(), question: "What is JavaScript?", answer: "JavaScript is a programming language used to add interactivity and dynamic behaviour to websites." }
];
let cards = loadCards();
let currentIndex = 0;
let showingAnswer = false;
let editingId = null;

const $ = (id) => document.getElementById(id);
const dialog = $("cardDialog");

function loadCards() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : starterCards;
  } catch { return starterCards; }
}
function persist() { localStorage.setItem(STORAGE_KEY, JSON.stringify(cards)); }
function currentCard() { return cards[currentIndex] || null; }
function render() {
  const card = currentCard();
  $("totalCount").textContent = cards.length;
  $("progressCount").textContent = cards.length ? `${Math.round(((currentIndex + 1) / cards.length) * 100)}%` : "0%";
  $("cardCounter").textContent = cards.length ? `${currentIndex + 1} / ${cards.length}` : "0 / 0";
  $("cardText").textContent = card ? (showingAnswer ? card.answer : card.question) : "Your first question is waiting.";
  $("cardSide").textContent = showingAnswer ? "ANSWER" : "QUESTION";
  $("cardHint").textContent = card ? (showingAnswer ? "Take a moment to understand and remember." : "Think about your answer, then reveal the card.") : "Add a flashcard to begin studying.";
  $("showAnswerBtn").textContent = card ? (showingAnswer ? "Show question ↗" : "Show answer ↗") : "No cards yet";
  $("showAnswerBtn").disabled = !card;
  $("prevBtn").disabled = !card || currentIndex === 0;
  $("nextBtn").disabled = !card || currentIndex === cards.length - 1;
  $("editBtn").disabled = !card;
  $("deleteBtn").disabled = !card;
  renderList();
}
function renderList() {
  const list = $("cardList");
  list.innerHTML = "";
  if (!cards.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.textContent = "No flashcards yet. Tap “Add new” to create your first one.";
    list.appendChild(empty);
    return;
  }
  cards.forEach((card, index) => {
    const item = document.createElement("button");
    item.className = "list-item";
    item.type = "button";
    const number = document.createElement("span");
    number.className = "list-number";
    number.textContent = String(index + 1).padStart(2, "0");
    const question = document.createElement("span");
    question.className = "list-question";
    question.textContent = card.question;
    const arrow = document.createElement("span");
    arrow.className = "list-arrow";
    arrow.textContent = "↗";
    item.append(number, question, arrow);
    item.addEventListener("click", () => { currentIndex = index; showingAnswer = false; render(); window.scrollTo({top: 0, behavior: "smooth"}); });
    list.appendChild(item);
  });
}
function openDialog(card = null) {
  editingId = card?.id || null;
  $("dialogTitle").textContent = card ? "Edit flashcard" : "Create a card";
  $("questionInput").value = card?.question || "";
  $("answerInput").value = card?.answer || "";
  $("formError").textContent = "";
  dialog.showModal();
  setTimeout(() => $("questionInput").focus(), 50);
}
function closeDialog() { dialog.close(); }
function deleteCurrent() {
  if (!currentCard()) return;
  if (!confirm("Delete this flashcard?")) return;
  cards.splice(currentIndex, 1);
  currentIndex = Math.max(0, currentIndex - 1);
  showingAnswer = false;
  persist(); render();
}

$("addTopBtn").addEventListener("click", () => openDialog());
$("addLibraryBtn").addEventListener("click", () => openDialog());
$("closeDialogBtn").addEventListener("click", closeDialog);
$("showAnswerBtn").addEventListener("click", () => { if (!currentCard()) return; showingAnswer = !showingAnswer; render(); });
$("prevBtn").addEventListener("click", () => { if (currentIndex > 0) { currentIndex--; showingAnswer = false; render(); } });
$("nextBtn").addEventListener("click", () => { if (currentIndex < cards.length - 1) { currentIndex++; showingAnswer = false; render(); } });
$("editBtn").addEventListener("click", () => currentCard() && openDialog(currentCard()));
$("deleteBtn").addEventListener("click", deleteCurrent);
$("cardForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = $("questionInput").value.trim();
  const answer = $("answerInput").value.trim();
  if (!question || !answer) { $("formError").textContent = "Please enter both a question and an answer."; return; }
  if (editingId) {
    const index = cards.findIndex(card => card.id === editingId);
    if (index >= 0) cards[index] = {...cards[index], question, answer};
  } else {
    cards.push({id: crypto.randomUUID(), question, answer});
    currentIndex = cards.length - 1;
  }
  showingAnswer = false;
  persist(); closeDialog(); render();
});
render();