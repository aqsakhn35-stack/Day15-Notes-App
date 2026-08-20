// ---------------- NOTES APP (Day 14 functionality) ----------------
const noteTitle = document.getElementById("noteTitle");
const noteText = document.getElementById("noteText");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesContainer = document.getElementById("notesContainer");

let notes = JSON.parse(localStorage.getItem("notes")) || [];

function saveNotes() {
  localStorage.setItem("notes", JSON.stringify(notes));
}

function renderNotes() {
  notesContainer.innerHTML = "";

  notes.forEach((note, index) => {
    const card = document.createElement("div");
    card.classList.add("note-card");

    card.innerHTML = `
      <h3>${note.title}</h3>
      <p>${note.text}</p>
      <div class="note-actions">
        <button class="edit-btn" data-index="${index}">✏️</button>
        <button class="delete-btn" data-index="${index}">🗑️</button>
      </div>
    `;

    notesContainer.appendChild(card);
  });

  document.querySelectorAll(".delete-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      notes.splice(idx, 1);
      saveNotes();
      renderNotes();
    });
  });

  document.querySelectorAll(".edit-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const idx = e.target.dataset.index;
      noteTitle.value = notes[idx].title;
      noteText.value = notes[idx].text;
      notes.splice(idx, 1);
      saveNotes();
      renderNotes();
    });
  });
}

addNoteBtn.addEventListener("click", () => {
  const title = noteTitle.value.trim();
  const text = noteText.value.trim();

  if (title === "" && text === "") return;

  notes.push({ title: title || "Untitled", text });
  saveNotes();
  renderNotes();

  noteTitle.value = "";
  noteText.value = "";
});

renderNotes();

// ---------------- THEME SWITCHER (Day 15 - Session Storage) ----------------
const themeToggle = document.getElementById("themeToggle");

const savedTheme = sessionStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-theme");
  themeToggle.textContent = "☀️ Light Mode";
} else {
  document.body.classList.remove("dark-theme");
  themeToggle.textContent = "🌙 Dark Mode";
}

themeToggle.addEventListener("click", function () {
  const isDark = document.body.classList.toggle("dark-theme");

  if (isDark) {
    sessionStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️ Light Mode";
  } else {
    sessionStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙 Dark Mode";
  }
});