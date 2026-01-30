/* =========================
   REGISTER
========================= */

function register(event) {
  event.preventDefault();

  const username = document.getElementById("regUser").value.trim();
  const password = document.getElementById("regPass").value.trim();

  if (password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  localStorage.setItem("username", username);
  localStorage.setItem("password", password);

  alert("✅ Registration successful!");
  window.location.href = "login.html";
}


/* =========================
   LOGIN
========================= */

function login(event) {
  event.preventDefault();

  const username = document.getElementById("loginUser").value.trim();
  const password = document.getElementById("loginPass").value.trim();

  const storedUser = localStorage.getItem("username");
  const storedPass = localStorage.getItem("password");

  if (username === storedUser && password === storedPass) {
    alert("🎮 Login successful!");
    window.location.href = "index.html";
  } else {
    alert("❌ Invalid username or password");
  }
}