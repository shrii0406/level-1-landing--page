// ---------- 📧 Form Validation ----------
const form = document.querySelector(".form-section form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailInput = form.querySelector("input");
    const email = emailInput.value.trim();
    let message = "";

    if (email === "") {
      message = "⚠️ Please enter your email address!";
      alert(message);
    } 
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      message = "❌ Invalid email format! Please check again.";
      alert(message);
    } else {
      message = "✅ Thank you for subscribing!";
      alert(message);
      emailInput.value = "";
    }
  });
}

// ---------- 🌙 Light/Dark Mode Toggle ----------
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "🌙 Dark Mode";
toggleBtn.style.position = "fixed";
toggleBtn.style.bottom = "20px";
toggleBtn.style.right = "20px";
toggleBtn.style.padding = "10px 20px";
toggleBtn.style.borderRadius = "25px";
toggleBtn.style.border = "none";
toggleBtn.style.background = "linear-gradient(90deg, #ff4b91, #ff9a9e)";
toggleBtn.style.color = "#fff";
toggleBtn.style.fontWeight = "600";
toggleBtn.style.cursor = "pointer";
toggleBtn.style.zIndex = "999";
document.body.appendChild(toggleBtn);

let darkMode = true;
toggleBtn.addEventListener("click", () => {
  darkMode = !darkMode;

  if (darkMode) {
    document.body.style.background = "linear-gradient(135deg, #0d0221, #1E003B)";
    document.body.style.color = "#fff";
    toggleBtn.textContent = "🌙 Dark Mode";
  } else {
    document.body.style.background = "linear-gradient(135deg, #f8d7e0, #ffe6ec)";
    document.body.style.color = "#222";
    toggleBtn.textContent = "☀️ Light Mode";
  }
});

// ---------- 💫 Button Hover Sound ----------
const buttons = document.querySelectorAll("button");
const hoverSound = new Audio(
  "https://cdn.pixabay.com/audio/2022/03/15/audio_5398a6f6c7.mp3"
);
buttons.forEach((btn) => {
  btn.addEventListener("mouseenter", () => {
    hoverSound.currentTime = 0;
    hoverSound.play();
  });
});

// ---------- ➕ Basic Calculator ----------
const addBtn = document.getElementById("addBtn");
if (addBtn) {
  addBtn.addEventListener("click", () => {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultTag = document.getElementById("result");

    if (isNaN(num1) || isNaN(num2)) {
      resultTag.textContent = "⚠️ Please enter both numbers!";
      resultTag.style.color = "#ff9a9e";
    } else {
      const sum = num1 + num2;
      resultTag.textContent = `✅ Result: ${sum}`;
      resultTag.style.color = "#fff";
    }
  });
}
