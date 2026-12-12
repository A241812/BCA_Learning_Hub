const semesterGrid = document.getElementById("semesterGrid");
const subjectGrid = document.getElementById("subjectGrid");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

semesterGrid.innerHTML = portalData.semesters.map(item => `
  <article class="semester-card">
    <div class="semester-top"><span class="semester-icon">S${item.number}</span><span class="arrow">↗</span></div>
    <h3>Semester ${item.number}</h3>
    <p>${item.status}</p>
    <span class="card-link">Explore subjects <span>→</span></span>
  </article>`).join("");

function renderSubjects(query = "") {
  const q = query.trim().toLowerCase();
  const filtered = portalData.subjects.filter(subject =>
    [subject.name, subject.description, ...subject.topics].join(" ").toLowerCase().includes(q)
  );
  subjectGrid.innerHTML = filtered.map(subject => `
    <article class="subject-card">
      <div class="subject-card-top"><span class="subject-icon">${subject.icon}</span><span class="pill">${subject.status}</span></div>
      <h3>${subject.name}</h3>
      <p>${subject.description}</p>
      <div class="topic-list">${subject.topics.map(topic => `<span>${topic}</span>`).join("")}</div>
      <div class="subject-footer"><span>Resources being organised</span><span>↗</span></div>
    </article>`).join("");
  resultCount.textContent = `${filtered.length} subject area${filtered.length === 1 ? "" : "s"}`;
  emptyState.classList.toggle("hidden", filtered.length !== 0);
}
renderSubjects();
searchInput.addEventListener("input", event => renderSubjects(event.target.value));

const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
quizOptions.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button) return;
  [...quizOptions.children].forEach(option => {
    option.disabled = true;
    if (option.dataset.answer === "1") option.classList.add("correct");
  });
  if (button.dataset.answer === "1") {
    quizFeedback.textContent = "Correct! HTML defines the structure and content of a webpage.";
    quizFeedback.className = "quiz-feedback correct-text";
  } else {
    button.classList.add("incorrect");
    quizFeedback.textContent = "Not quite. The correct answer is HTML. CSS styles a page and JavaScript adds behaviour.";
    quizFeedback.className = "quiz-feedback incorrect-text";
  }
});
document.getElementById("resetQuiz").addEventListener("click", () => {
  [...quizOptions.children].forEach(option => {
    option.disabled = false;
    option.classList.remove("correct", "incorrect");
  });
  quizFeedback.textContent = "Choose an answer to check yourself.";
  quizFeedback.className = "quiz-feedback";
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
document.getElementById("year").textContent = new Date().getFullYear();