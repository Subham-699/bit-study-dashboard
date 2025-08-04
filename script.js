// ============ DARK MODE =============
const toggleTheme = document.getElementById("toggleTheme");
const body = document.body;

// Load dark mode preference
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark");
}

toggleTheme.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");
});

// ============ EXAM COUNTDOWN ============
function updateCountdown() {
  const examDate = new Date("2025-08-22T00:00:00"); // Set your exact exam date here

  const now = new Date();
  const diff = examDate - now;

  if (diff <= 0) {
    document.getElementById("examTimer").textContent = "📢 Exam has started!";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("examTimer").textContent =
    `${days}d ${hours}h ${minutes}m ${seconds}s remaining`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ============ SUBJECT CHECKBOX & PROGRESS ============
document.querySelectorAll(".subject-card").forEach(card => {
  const checkboxes = card.querySelectorAll("input[type='checkbox']");
  const bar = card.querySelector(".bar");
  const subject = card.getAttribute("data-subject");

  // Load saved state
  checkboxes.forEach((checkbox, index) => {
    const key = `${subject}-checkbox-${index}`;
    const saved = localStorage.getItem(key);
    checkbox.checked = saved === "true";
  });

  // Update progress on load
  updateProgress();

  checkboxes.forEach((checkbox, index) => {
    checkbox.addEventListener("change", () => {
      const key = `${subject}-checkbox-${index}`;
      localStorage.setItem(key, checkbox.checked);
      updateProgress();
    });
  });

  function updateProgress() {
    const total = checkboxes.length;
    const checked = [...checkboxes].filter(cb => cb.checked).length;
    const percent = Math.round((checked / total) * 100);
    bar.style.width = `${percent}%`;
  }
});

// ============ TO-DO LIST =============
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
renderTasks();

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  saveTasks();
  taskInput.value = "";
  renderTasks();
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  saveTasks();
  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, i) => {
    const li = document.createElement("li");
    if (task.done) li.classList.add("completed");

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleDone(i));

    const span = document.createElement("span");
    span.textContent = task.text;

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Delete";
    removeBtn.addEventListener("click", () => deleteTask(i));

    label.appendChild(checkbox);
    label.appendChild(span);
    li.appendChild(label);
    li.appendChild(removeBtn);
    taskList.appendChild(li);
  });
}
