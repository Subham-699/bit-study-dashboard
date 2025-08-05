// script.js

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  setupThemeToggle();

  setupNavActiveLinks();

  // Pages logic
  if (document.body.classList.contains('home-main') || location.pathname.endsWith('index.html') || location.pathname === '/') {
    // Home page: nothing extra yet
  } else if (location.pathname.endsWith('subjects.html')) {
    setupSubjectsPage();
  } else if (location.pathname.endsWith('exam.html')) {
    setupExamCountdown();
  } else if (location.pathname.endsWith('tools.html')) {
    setupTodoList();
  } else if (location.pathname.endsWith('login.html')) {
    setupLogin();
  }
});

/** THEME & NAV SETUP **/

function initTheme() {
  const theme = localStorage.getItem('theme') || 'light';
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

function setupThemeToggle() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    if (document.body.classList.contains('dark-mode')) {
      localStorage.setItem('theme', 'dark');
    } else {
      localStorage.setItem('theme', 'light');
    }
  });
}

function setupNavActiveLinks() {
  const links = document.querySelectorAll('nav ul li a');
  links.forEach(link => {
    if (link.href === location.href || link.href === location.href.split('#')[0]) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

/** SUBJECTS PAGE LOGIC **/

function setupSubjectsPage() {
  const subjects = [
    { id: 'operating-system', name: 'Operating System' },
    { id: 'java', name: 'Java' },
    { id: 'networking', name: 'Networking' },
    { id: 'math2', name: 'Math II' },
    { id: 'internet', name: 'Internet Fundamental & Application' },
  ];

  subjects.forEach(subject => {
    setupSubjectTasks(subject.id);
  });

  function setupSubjectTasks(subjectId) {
    const taskInput = document.getElementById(`add-task-input-${subjectId}`);
    const addBtn = document.getElementById(`add-task-btn-${subjectId}`);
    const taskList = document.getElementById(`task-list-${subjectId}`);
    const progressFill = document.getElementById(`progress-fill-${subjectId}`);

    // Load tasks from localStorage
    let tasks = loadTasks(subjectId);

    function renderTasks() {
      taskList.innerHTML = '';
      tasks.forEach((task, idx) => {
        const li = document.createElement('li');
        li.classList.toggle('completed', task.completed);

        const label = document.createElement('label');
        label.textContent = task.text;

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => {
          tasks[idx].completed = checkbox.checked;
          saveTasks();
          renderTasks();
          updateProgress();
        });

        label.prepend(checkbox);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = '×';
        removeBtn.className = 'remove-btn';
        removeBtn.addEventListener('click', () => {
          tasks.splice(idx, 1);
          saveTasks();
          renderTasks();
          updateProgress();
        });

        li.appendChild(label);
        li.appendChild(removeBtn);
        taskList.appendChild(li);
      });
    }

    function saveTasks() {
      localStorage.setItem(`tasks_${subjectId}`, JSON.stringify(tasks));
    }

    function loadTasks() {
      const stored = localStorage.getItem(`tasks_${subjectId}`);
      return stored ? JSON.parse(stored) : [];
    }

    function updateProgress() {
      if (tasks.length === 0) {
        progressFill.style.width = '0%';
        return;
      }
      const completedCount = tasks.filter(t => t.completed).length;
      const percent = (completedCount / tasks.length) * 100;
      progressFill.style.width = `${percent}%`;
    }

    addBtn.addEventListener('click', () => {
      addTaskFromInput();
    });

    taskInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        addTaskFromInput();
      }
    });

    function addTaskFromInput() {
      const val = taskInput.value.trim();
      if (!val) return;
      tasks.push({ text: val, completed: false });
      saveTasks();
      renderTasks();
      updateProgress();
      taskInput.value = '';
    }

    renderTasks();
    updateProgress();
  }
}

/** EXAM COUNTDOWN PAGE **/

function setupExamCountdown() {
  const targetDate = new Date('August 22, 2025 00:00:00').getTime();
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');
  const messageEl = document.getElementById('exam-message');

  function updateCountdown() {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      messageEl.textContent = "Good luck! Your exam day has arrived.";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days.toString().padStart(2, '0');
    hoursEl.textContent = hours.toString().padStart(2, '0');
    minutesEl.textContent = minutes.toString().padStart(2, '0');
    secondsEl.textContent = seconds.toString().padStart(2, '0');

    messageEl.textContent = '';
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}

/** TO-DO LIST PAGE **/

function setupTodoList() {
  const todoInput = document.getElementById('todo-input');
  const todoAddBtn = document.getElementById('todo-add-btn');
  const todoList = document.getElementById('todo-list');

  let todos = loadTodos();

  function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, idx) => {
      const li = document.createElement('li');
      li.classList.toggle('completed', todo.completed);

      const label = document.createElement('label');
      label.textContent = todo.text;

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.checked = todo.completed;
      checkbox.addEventListener('change', () => {
        todos[idx].completed = checkbox.checked;
        saveTodos();
        renderTodos();
      });

      label.prepend(checkbox);

      const removeBtn = document.createElement('button');
      removeBtn.textContent = '×';
      removeBtn.className = 'remove-btn';
      removeBtn.addEventListener('click', () => {
        todos.splice(idx, 1);
        saveTodos();
        renderTodos();
      });

      li.appendChild(label);
      li.appendChild(removeBtn);
      todoList.appendChild(li);
    });
  }

  function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
  }

  function loadTodos() {
    const stored = localStorage.getItem('todos');
    return stored ? JSON.parse(stored) : [];
  }

  todoAddBtn.addEventListener('click', () => {
    addTodoFromInput();
  });

  todoInput.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTodoFromInput();
    }
  });

  function addTodoFromInput() {
    const val = todoInput.value.trim();
    if (!val) return;
    todos.push({ text: val, completed: false });
    saveTodos();
    renderTodos();
    todoInput.value = '';
  }

  renderTodos();
}

/** LOGIN PAGE **/

function setupLogin() {
  const loginForm = document.getElementById('login-form');
  const loginMsg = document.getElementById('login-msg');

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = loginForm.username.value.trim();
    const password = loginForm.password.value.trim();

    // Simple demo: accept any username/password with min 3 chars
    if (username.length < 3 || password.length < 3) {
      loginMsg.textContent = 'Username and password must be at least 3 characters.';
      return;
    }

    // Save username for demonstration (in real app, authenticate backend)
    localStorage.setItem('loggedInUser', username);
    loginMsg.style.color = 'green';
    loginMsg.textContent = 'Login successful! Redirecting...';

    setTimeout(() => {
      window.location.href = 'index.html';
    }, 1200);
  });
}
