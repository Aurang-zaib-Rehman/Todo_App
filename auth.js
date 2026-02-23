function register() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  if (!email || !password) return alert("Please fill all fields");
  if (password.length < 6) return alert("Password must be at least 6 characters");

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

  if (!email || !password) return alert("Please fill all fields");

  const user = getUsers().find(u => u.email === email && u.password === password);
  if (!user) return alert("Invalid email or password");


  const session = { id: user.id, email: user.email, loginTime: Date.now() };
  localStorage.setItem("currentUser", JSON.stringify(session));
  window.location.href = "dashbord.html";
}

try {
    var u = JSON.parse(localStorage.getItem("currentUser"));
      if (u && u.id && u.email) window.location.replace("dashbord.html");
    } catch(e) {}

// try {
//   var u = JSON.parse(localStorage.getItem("currentUser"));
//   if (u && u.id && u.email) window.location.replace("dashbord.html");
//   } catch(e) {}



