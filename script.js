/* ===== 1. DARK / LIGHT SWITCH ===== */
const html = document.documentElement;
const themeBtn = document.getElementById("themeBtn");

let theme = localStorage.getItem("theme") ||
  (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

function applyTheme() {
  html.setAttribute("data-theme", theme);                       // CSS reads this
  themeBtn.setAttribute("aria-checked", theme === "dark");      // for screen readers
}
applyTheme();

themeBtn.addEventListener("click", () => {
  theme = theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", theme);
  applyTheme();
});

/* ===== 2. MOBILE MENU ===== */
const menu = document.getElementById("menu");
document.getElementById("menuBtn").addEventListener("click", () => menu.classList.toggle("open"));
menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));

/* ===== 3. TYPING EFFECT ===== */
const roles = ["Java developer", "Spring Boot developer", "full stack Java developer"];
const typed = document.getElementById("typed");
let roleIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = roles[roleIndex];
  typed.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) { charIndex++; setTimeout(type, 90); }
  else if (!deleting) { deleting = true; setTimeout(type, 1400); }
  else if (charIndex > 0) { charIndex--; setTimeout(type, 45); }
  else { deleting = false; roleIndex = (roleIndex + 1) % roles.length; setTimeout(type, 300); }
}
type();

/* ===== 4. INTERACTIVE API CARD ===== */
// The data each "endpoint" returns. Edit these to change what the card shows.
const api = {
  profile: {
    name: "Ashwin Kumar J",
    role: "Java Backend Developer",
    education: "B.Tech, AI and Data Science",
    location: "Tamil Nadu, India",
    openToWork: true
  },
  skills: {
    languages: ["Java", "Python", "SQL", "JavaScript"],
    backend: ["Spring Boot", "REST APIs", "MySQL"],
    tools: ["Git", "IntelliJ", "VS Code"]
  },
  experience: {
    current: "Technical Trainer and Software Tester",
    internships: ["Code Alpha", "Appin Technology"],
    awards: 2
  }
};

const output = document.getElementById("output");
const endpoint = document.getElementById("endpoint");
const tabs = document.querySelectorAll(".api-tabs button");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let timer;

// Wrap JSON keys and values in tags so CSS can color them
function color(line) {
  return line
    .replace(/"([^"]+)":/g, '<i>"$1"</i>:')
    .replace(/(: |^\s+)("[^"]*"|true|false|\d+)(,?)$/, '$1<b>$2</b>$3');
}

function show(name) {
  clearInterval(timer);                       // stop any reply that is still printing
  endpoint.textContent = "/api/" + name;
  output.innerHTML = "";
  const lines = JSON.stringify(api[name], null, 2).split("\n");
  let i = 0;
  timer = setInterval(() => {                 // print one line every 70 ms
    output.innerHTML += color(lines[i]) + "\n";
    i++;
    if (i >= lines.length) clearInterval(timer);
  }, reduceMotion ? 0 : 70);
}

tabs.forEach(tab => tab.addEventListener("click", () => {
  tabs.forEach(t => t.classList.remove("active"));
  tab.classList.add("active");
  show(tab.dataset.ep);                       // data-ep="skills" -> "skills"
}));
show("profile");                              // first reply when the page loads

/* ===== 5. FOOTER YEAR ===== */
document.getElementById("year").textContent = new Date().getFullYear();
