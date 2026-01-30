/* =========================
   HERO BUTTON INTERACTIONS
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const playBtn = document.querySelector(".primary");
  const communityBtn = document.querySelector(".secondary");

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      window.location.href = "games.html";
    });
  }

  if (communityBtn) {
    communityBtn.addEventListener("click", () => {
      window.location.href = "community.html";
    });
  }
});


/* =========================
   FEATURE CARD ANIMATION
========================= */

const featureCards = document.querySelectorAll(".feature-card");

featureCards.forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "scale(1.05)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "scale(1)";
  });
});


/* =========================
   GAME CARD CLICK EFFECT
========================= */

const gameCards = document.querySelectorAll(".game-card");

gameCards.forEach(card => {
  card.addEventListener("click", () => {
    alert("🎮 Game launching soon!");
  });
});


/* =========================
   LOGIN STATE CHECK
========================= */

const loginBtn = document.querySelector(".login-btn");

if (loginBtn) {
  const user = localStorage.getItem("username");

  if (user) {
    loginBtn.textContent = user;
    loginBtn.href = "#";
    loginBtn.classList.add("logged");

    loginBtn.addEventListener("click", () => {
      if (confirm("Do you want to logout?")) {
        localStorage.removeItem("username");
        localStorage.removeItem("password");
        window.location.reload();
      }
    });
  }
}


/* =========================
   SMOOTH SCROLLING (OPTIONAL)
========================= */

document.querySelectorAll("a[href^='#']").forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href"))
      .scrollIntoView({ behavior: "smooth" });
  });
});

document.querySelectorAll(".games-section button").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("🎮 Game launching soon!");
  });
});

/* =========================
   LOGIN STATUS (NAVBAR)
========================= */

document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.querySelector(".login-btn");
  const username = localStorage.getItem("username");

  if (loginBtn && username) {
    loginBtn.textContent = username;
    loginBtn.href = "#";
    loginBtn.classList.add("logged");

    loginBtn.addEventListener("click", () => {
      if (confirm("Logout from GameZone?")) {
        localStorage.clear();
        window.location.href = "login.html";
      }
    });
  }
});


/* =========================
   COMMUNITY PAGE EFFECTS
========================= */

const communityCards = document.querySelectorAll(".community-card");

communityCards.forEach(card => {
  card.addEventListener("click", () => {
    alert("👥 Community feature coming soon!");
  });
});


/* =========================
   CONTACT FORM HANDLING
========================= */

const contactForm = document.querySelector(".glass-form");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("📨 Message sent successfully!");
    contactForm.reset();
  });
}