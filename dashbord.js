const currentUser = JSON.parse(localStorage.getItem("currentUser"));
if (!currentUser) window.location.href = "index.html";

document.getElementById("userEmail").textContent = currentUser.email;

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

function addTask() {
  const input = document.getElementById("taskTitle");
  const title = input.value.trim();
  if (!title) return;

  const todos = getTodos();
  todos.push({ id: Date.now().toString(), title, userId: currentUser.id });
  saveTodos(todos);

  input.value = "";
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

  taskList.innerHTML = todos.map(task => `
    <div class="task">
      <span class="task-title">${task.title}</span>
      <button class="delete-btn" onclick="deleteTask('${task.id}')">✕</button>
    </div>
  `).join("");
}

render();
