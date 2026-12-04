const btn = document.getElementById("toggle");

// theme toggle
btn.onclick = () => {
  const dark = document.documentElement.dataset.theme === "dark";
  document.documentElement.dataset.theme = dark ? "light" : "dark";
  btn.textContent = dark ? "Dark mode" : "Light mode";
};

// card entrance animation
setTimeout(() => {
  document.querySelectorAll(".card").forEach(c => c.classList.add("show"));
}, 100);