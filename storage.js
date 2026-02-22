function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}
function getTodos() {
  return JSON.parse(localStorage.getItem("todos")) || [];
}
function saveTodos(todos) {
  localStorage.setItem("todos", JSON.stringify(todos));
}
function isLoggedIn() {
  try {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    return user && user.id && user.email;
  } catch {
    return false;
  }
}
