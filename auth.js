function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) return alert("Please fill all fields");

  const users = getUsers();
  if (users.find(u => u.email === email)) return alert("Email already registered");

  users.push({ id: Date.now().toString(), email, password });
  saveUsers(users);

  alert("Account created!");
  window.location.href = "index.html";
}

function login() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const user = getUsers().find(u => u.email === email && u.password === password);
  if (!user) return alert("Invalid email or password");

  localStorage.setItem("currentUser", JSON.stringify(user));
  window.location.href = "dashbord.html";
}
