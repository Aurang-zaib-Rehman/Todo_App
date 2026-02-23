(function() {
  try {
    var u = JSON.parse(localStorage.getItem("currentUser"));
    if (!u || !u.id || !u.email || typeof u.id !== 'string' || typeof u.email !== 'string') {
      localStorage.removeItem("currentUser");
      window.location.replace("index.html");
    }
  } catch (e) {
    localStorage.removeItem("currentUser");
    window.location.replace("index.html");
  }
})();

const currentUser = JSON.parse(localStorage.getItem("currentUser"));

document.getElementById("userEmail").textContent = currentUser.email;

function logout() {
  localStorage.removeItem("currentUser");
  window.location.replace("index.html");
}

function addTask() {
  const titleInput = document.getElementById("taskTitle");
  const descInput = document.getElementById("taskDesc");
  const title = titleInput.value.trim();
  const description = descInput.value.trim();

  if (!title) return;

  const todos = getTodos();
  todos.push({
    id: Date.now().toString(),
    title,
    description,
    userId: currentUser.id,
    createdAt: Date.now()
  });
  saveTodos(todos);

  titleInput.value = "";
  descInput.value = "";
  render();
}

function deleteTask(id) {
  saveTodos(getTodos().filter(t => t.id !== id));
  render();
}

function render() {
  const todos = getTodos().filter(t => t.userId === currentUser.id);
  const taskList = document.getElementById("taskList");

  if (!todos.length) {
    taskList.innerHTML = `<div class="empty-state">No tasks yet. Add one above.</div>`;
    return;
  }

  // Sort newest first
  todos.sort((a, b) => b.createdAt - a.createdAt);

  taskList.innerHTML = todos.map(task => `
    <div class="task">
      <div class="task-body">
        <span class="task-title">${escapeHtml(task.title)}</span>
        ${task.description ? `<span class="task-desc">${escapeHtml(task.description)}</span>` : ''}
      </div>
      <button class="delete-btn" onclick="deleteTask('${task.id}')">✕</button>
    </div>
  `).join("");
}

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

render();

(function() {
  try {
    var u = JSON.parse(localStorage.getItem("currentUser"));
    if (!u || !u.id || !u.email || typeof u.id !== 'string' || typeof u.email !== 'string') {
      localStorage.removeItem("currentUser"); // clear any corrupted session
      window.location.replace("index.html");
      }
    } catch(e) {
      localStorage.removeItem("currentUser");
      window.location.replace("index.html");
    }
  })();
