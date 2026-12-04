// State Management (backed by localStorage)
let currentUser = JSON.parse(localStorage.getItem("replog_user")) || null;
let workouts = JSON.parse(localStorage.getItem("replog_workouts")) || INITIAL_WORKOUTS;

// DOM Elements
const authView = document.getElementById("auth-view");
const appView = document.getElementById("app-view");
const exerciseSelect = document.getElementById("w-exercise");

// Initialize App
function init() {
  document.getElementById("w-date").valueAsDate = new Date();
  populateExerciseDropdown();
  checkAuth();
}

// Auth & Route Protection
function checkAuth() {
  if (currentUser) {
    authView.classList.add("hidden");
    appView.classList.remove("hidden");
    document.getElementById("user-display").textContent = currentUser.name;
    renderAll();
  } else {
    authView.classList.remove("hidden");
    appView.classList.add("hidden");
  }
}

document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  currentUser = {
    name: document.getElementById("username-input").value.trim(),
    email: document.getElementById("email-input").value.trim()
  };
  localStorage.setItem("replog_user", JSON.stringify(currentUser));
  checkAuth();
});

document.getElementById("logout-btn").addEventListener("click", () => {
  localStorage.removeItem("replog_user");
  currentUser = null;
  checkAuth();
});

// Client-Side Routing
document.querySelectorAll(".nav-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.route;
    document.querySelectorAll(".route-section").forEach((sec) => sec.classList.add("hidden"));
    document.getElementById(`route-${target}`).classList.remove("hidden");
  });
});

// Populate Exercise Select
function populateExerciseDropdown() {
  exerciseSelect.innerHTML = MOCK_EXERCISES.map(
    (ex) => `<option value="${ex.name}" data-muscle="${ex.muscle_group}">${ex.name} (${ex.muscle_group})</option>`
  ).join("");
}

// Create Workout (CRUD - Create)
document.getElementById("workout-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const selectedOpt = exerciseSelect.options[exerciseSelect.selectedIndex];
  const newWorkout = {
    id: Date.now(),
    title: document.getElementById("w-title").value.trim(),
    date: document.getElementById("w-date").value,
    duration: Number(document.getElementById("w-duration").value),
    exercise: selectedOpt.value,
    muscle: selectedOpt.dataset.muscle,
    sets: Number(document.getElementById("w-sets").value),
    reps: Number(document.getElementById("w-reps").value),
    weight: Number(document.getElementById("w-weight").value)
  };
  workouts.unshift(newWorkout);
  saveAndRender();
  e.target.reset();
  document.getElementById("w-date").valueAsDate = new Date();
});

// Delete Workout (CRUD - Delete)
function deleteWorkout(id) {
  workouts = workouts.filter((w) => w.id !== id);
  saveAndRender();
}

function saveAndRender() {
  localStorage.setItem("replog_workouts", JSON.stringify(workouts));
  renderAll();
}

// Render Dashboard, Lists & Exercise Library
function renderAll() {
  const totalSets = workouts.reduce((sum, w) => sum + w.sets, 0);
  const totalVolume = workouts.reduce((sum, w) => sum + w.sets * w.reps * w.weight, 0);

  document.getElementById("stat-workouts").textContent = workouts.length;
  document.getElementById("stat-sets").textContent = totalSets;
  document.getElementById("stat-volume").textContent = `${totalVolume} kg`;

  const renderCard = (w) => `
    <div class="workout-item">
      <div>
        <strong>${w.title}</strong> — ${w.exercise} (${w.muscle})
        <div class="meta">${w.date} • ${w.duration} mins • ${w.sets} sets × ${w.reps} reps @ ${w.weight} kg</div>
      </div>
      <button class="btn-danger" onclick="deleteWorkout(${w.id})">Delete</button>
    </div>
  `;

  document.getElementById("recent-list").innerHTML = workouts.slice(0, 3).map(renderCard).join("") || "<p class='meta'>No workouts yet.</p>";
  document.getElementById("workout-list").innerHTML = workouts.map(renderCard).join("") || "<p class='meta'>No workouts logged.</p>";
  renderExercises("All");
}

function renderExercises(filter) {
  const filtered = filter === "All" ? MOCK_EXERCISES : MOCK_EXERCISES.filter((e) => e.muscle_group === filter);
  document.getElementById("exercise-list").innerHTML = filtered
    .map((ex) => `<div class="card"><strong>${ex.name}</strong><div class="meta">${ex.muscle_group} • ${ex.equipment}</div></div>`)
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderExercises(btn.dataset.muscle);
  });
});

init();