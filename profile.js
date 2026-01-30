/* =========================
   LOAD USER PROFILE
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const profileName = document.getElementById("profileName");
  const username = localStorage.getItem("username");

  if (!username) {
    window.location.href = "login.html";
  } else {
    profileName.textContent = username;
  }
});