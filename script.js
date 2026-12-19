/* ================= Settings ================= */
// Your GitHub username: turns on the contribution heatmap and GitHub links.
const GITHUB_USERNAME = "manjilasingh";
// Your email address: turns on every email link. Hidden while empty.
const EMAIL = "";

const ROLES = ["CI/CD pipelines", "GitHub Actions", "geospatial visualizers", "open-source tools", "flood map emulator", "cost guardrails on AWS"];

const ICON_CDN = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
// Each group is one scrolling row in the Skills section. mono icons are black and get inverted in dark mode.
const SKILL_GROUPS = [
  { title: "Cloud & DevOps", items: [
    { label: "AWS", icon: "amazonwebservices/amazonwebservices-original", mono: true },
    { label: "Google Cloud", icon: "googlecloud/googlecloud-original" },
    { label: "Docker", icon: "docker/docker-original" },
    { label: "GitHub Actions", icon: "githubactions/githubactions-original" },
    { label: "SLURM" },
    { label: "Nginx", icon: "nginx/nginx-original" },
    { label: "Linux", icon: "linux/linux-original" },
  ]},
  { title: "Languages", items: [
    { label: "Python", icon: "python/python-original" },
    { label: "JavaScript", icon: "javascript/javascript-original" },
    { label: "TypeScript", icon: "typescript/typescript-original" },
    { label: "C/C++", icon: "cplusplus/cplusplus-original" },
    { label: "C#", icon: "csharp/csharp-original" },
    { label: "Java", icon: "java/java-original" },
    { label: "SQL", icon: "azuresqldatabase/azuresqldatabase-original" },
    { label: "HTML/CSS", icon: "html5/html5-original" },
  ]},
  { title: "Frameworks", items: [
    { label: "React", icon: "react/react-original" },
    { label: "Next.js", icon: "nextjs/nextjs-original", mono: true },
    { label: "Django", icon: "django/django-plain", mono: true },
    { label: "Express.js", icon: "express/express-original", mono: true },
    { label: "Node.js", icon: "nodejs/nodejs-original" },
    { label: "PyTorch", icon: "pytorch/pytorch-original" },
    { label: "ASP.NET", icon: "dotnetcore/dotnetcore-original" },
    { label: "jQuery", icon: "jquery/jquery-original" },
    { label: "MapLibre GL" },
  ]},
  { title: "Tools", items: [
    { label: "Git", icon: "git/git-original" },
    { label: "PostgreSQL", icon: "postgresql/postgresql-original" },
    { label: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original" },
    { label: "Vite", icon: "vitejs/vitejs-original" },
    { label: "Bootstrap", icon: "bootstrap/bootstrap-original" },
    { label: "Markdown", icon: "markdown/markdown-original", mono: true },
    { label: "GitHub", icon: "github/github-original", mono: true },
    { label: "WordPress", icon: "wordpress/wordpress-plain", mono: true },
  ]},
];

/* ================= Helpers ================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const root = document.documentElement;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isMac = /Mac|iPhone|iPad/.test(navigator.platform);
const esc = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const githubUrl = GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : "";
const RESUME = "assets/Manjila_Singh_Resume.pdf";

function toast(msg) {
  const t = $("[data-toast]");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
}

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(EMAIL);
    toast("Email copied to clipboard");
  } catch {
    toast(EMAIL);
  }
}

function goTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
}

function toggleTheme() {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  localStorage.setItem("theme", root.dataset.theme);
  syncTheme();
}

/* ================= Basics ================= */
$("#year").textContent = new Date().getFullYear();
if (!isMac) $$(".mod-key").forEach((k) => (k.textContent = "Ctrl K"));

const themeBtn = $(".theme-toggle");
function syncTheme() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  themeBtn.setAttribute("aria-label", `Switch to ${next} theme`);
  $('meta[name="theme-color"]').content = root.dataset.theme === "dark" ? "#0a0a0a" : "#f4e9dc";
}
themeBtn.addEventListener("click", toggleTheme);
syncTheme();

// Email and GitHub links are filled from the settings above, or removed when unset.
if (EMAIL) {
  $$("[data-email-link]").forEach((a) => (a.href = `mailto:${EMAIL}`));
  $$("[data-email-text]").forEach((el) => (el.textContent = EMAIL));
  $$("[data-copy-email]").forEach((b) => b.addEventListener("click", copyEmail));
} else {
  $$("[data-email-only]").forEach((el) => el.remove());
}
if (GITHUB_USERNAME) {
  $$("[data-github-link]").forEach((a) => (a.href = githubUrl));
  $$(".gh-user").forEach((el) => (el.textContent = `github.com/${GITHUB_USERNAME}`));
} else {
  $$("[data-github-only]").forEach((el) => el.remove());
}

/* Mobile menu */
const menuBtn = $(".menu-toggle");
const navLinks = $("#nav-links");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  navLinks.classList.toggle("open", open);
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
navLinks.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));

/* Active nav link + top bar border */
const linkFor = new Map($$("a", navLinks).map((a) => [a.hash.slice(1), a]));
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    linkFor.forEach((a) => a.classList.remove("active"));
    linkFor.get(entry.target.id)?.classList.add("active");
  });
}, { rootMargin: "-45% 0px -50% 0px" });
["home", ...linkFor.keys()].forEach((id) => { const el = document.getElementById(id); if (el) sectionObserver.observe(el); });

const topbar = $(".topbar");
addEventListener("scroll", () => topbar.classList.toggle("scrolled", scrollY > 10), { passive: true });

/* Reveal on scroll */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach((el) => revealObserver.observe(el));

/* Cursor spotlight on cards */
document.addEventListener("pointermove", (e) => {
  const card = e.target.closest?.(".spotlight");
  if (!card) return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--mx", `${e.clientX - r.left}px`);
  card.style.setProperty("--my", `${e.clientY - r.top}px`);
});

/* ================= Role rotator ================= */
(function rotator() {
  const el = $(".rotator-text");
  if (reduceMotion) return;
  let i = 0, j = ROLES[0].length, deleting = true;
  const tick = () => {
    const word = ROLES[i];
    if (deleting) {
      j--;
      if (j === 0) { deleting = false; i = (i + 1) % ROLES.length; }
    } else {
      j++;
      if (j === ROLES[i].length) { deleting = true; el.textContent = ROLES[i]; return setTimeout(tick, 2200); }
    }
    el.textContent = (deleting ? word : ROLES[i]).slice(0, j);
    setTimeout(tick, deleting ? 35 : 70);
  };
  setTimeout(tick, 2400);
})();

/* ================= Terminal ================= */
const term = {
  body: $("[data-term-body]"),
  out: $("[data-term-out]"),
  form: $("[data-term-form]"),
  input: $("[data-term-input]"),
  history: [],
  index: 0,
};

const PS = '<span class="ps"><span class="u">manjila</span>@us-east-1<span class="c">:~$</span></span>';
const SECTIONS = ["experience", "projects", "skills", "education", "contact"];

const COMMANDS = {
  help: () => [
    "Available commands:",
    "  <span class='t'>whoami</span>       who I am",
    "  <span class='t'>about</span>        a little more",
    "  <span class='t'>experience</span>   where I've worked",
    "  <span class='t'>projects</span>     things I've built",
    "  <span class='t'>skills</span>       my toolkit",
    "  <span class='t'>education</span>    degree and coursework",
    "  <span class='t'>contact</span>      how to reach me",
    "  <span class='t'>resume</span>       open my résumé",
    "  <span class='t'>cd</span> &lt;section&gt;  scroll to a section",
    "  <span class='t'>theme</span>        toggle light/dark",
    "  <span class='t'>clear</span>        clear the screen",
  ].join("\n"),
  whoami: () => "<b>Manjila Singh</b>: DevOps engineer at the Alabama Water Institute, helping hydrologists and researchers get their apps onto the cloud.",
  about: () => "I take research tools from a laptop to production: containerize them, deploy them\nto AWS, automate the pipelines, and keep the cloud bill in check. Lately: an\nemulator of NOAA's flood map, scaled on EC2 for a 1,000+ person study.",
  experience: () => [
    "<span class='a'>e51d0b7</span> <span class='t'>(HEAD → main)</span> DevOps Engineer I · Alabama Water Institute · 2026–now",
    "<span class='a'>a3f9c21</span> Graduate Research Assistant · UA · 2024–2026",
    "<span class='a'>7be04d8</span> Web Developer Student Assistant · UA · 2023–2024",
    "\nRun <span class='t'>cd experience</span> for details.",
  ].join("\n"),
  projects: () => [
    "<b>nwps-emulator/</b>       NOAA flood map replica, auto-scaled on EC2",
    "<b>sar-segmentation/</b>    U-Net + ResNet on Gaofen SAR imagery",
    "<b>ngiab-website/</b>       React site with staging → prod CI/CD",
    "<b>mentor-system/</b>       Express.js + Django + PostgreSQL in Docker",
    "<b>benchmarks/</b>          NGIAB timed on four platforms",
    "\nRun <span class='t'>cd projects</span> to see them.",
  ].join("\n"),
  skills: () => SKILL_GROUPS.map((g) => `<b>${g.title.padEnd(15)}</b>${g.items.map((s) => s.label).join(", ")}`).join("\n"),
  education: () => [
    "<b>M.S. Computer Science</b>  The University of Alabama · May 2026 · GPA 3.90/4.00",
    "<b>B.S. Computer Science</b>  The University of Alabama · May 2025 · GPA 4.00/4.00",
    "<b>Certified</b>              AWS Cloud Practitioner (2026)",
  ].join("\n"),
  contact: () => [
    EMAIL && `email     <a href="mailto:${EMAIL}">${EMAIL}</a>`,
    `linkedin  <a href="https://www.linkedin.com/in/manjilasingh" target="_blank" rel="noopener">in/manjilasingh</a>`,
    githubUrl && `github    <a href="${githubUrl}" target="_blank" rel="noopener">${GITHUB_USERNAME}</a>`,
  ].filter(Boolean).join("\n"),
  resume: () => { window.open(RESUME, "_blank", "noopener"); return `Opening <a href="${RESUME}" target="_blank" rel="noopener">resume.pdf</a>…`; },
  github: () => githubUrl ? `<a href="${githubUrl}" target="_blank" rel="noopener">${githubUrl}</a>` : "GitHub link not set yet.",
  ls: () => SECTIONS.map((s) => `<span class='t'>${s}/</span>`).join("  ") + "  resume.pdf",
  cd: (arg) => {
    const target = (arg || "").replace(/\/$/, "");
    if (!target || target === "~") return "";
    if (!SECTIONS.includes(target)) return `cd: no such directory: ${esc(target)}`;
    goTo(target);
    return `→ ${target}`;
  },
  cat: (arg) => (arg === "resume.pdf" ? COMMANDS.resume() : `cat: ${esc(arg || "")}: try <span class='t'>cat resume.pdf</span>`),
  theme: () => { toggleTheme(); return `Switched to ${root.dataset.theme} theme.`; },
  date: () => new Date().toString(),
  echo: (arg) => esc(arg || ""),
  sudo: () => "manjila is not in the sudoers file. This incident will be reported. 🙂",
  pwd: () => "/home/manjila",
  clear: () => { term.out.innerHTML = ""; return null; },
};

function print(cmd, html) {
  const line = document.createElement("div");
  line.innerHTML = `<div class="cmd">${PS} ${esc(cmd)}</div>` + (html ? `<div class="res">${html}</div>` : "");
  term.out.append(line);
  term.body.scrollTop = term.body.scrollHeight;
}

function run(raw) {
  const cmdline = raw.trim();
  if (!cmdline) return print("", "");
  term.history.push(cmdline);
  term.index = term.history.length;
  const [name, ...rest] = cmdline.split(/\s+/);
  const fn = COMMANDS[name.toLowerCase()];
  const result = fn ? fn(rest.join(" ")) : `command not found: ${esc(name)}. Type <span class='t'>help</span> to see what I can do.`;
  if (result !== null) print(cmdline, result);
}

term.form.addEventListener("submit", (e) => {
  e.preventDefault();
  run(term.input.value);
  term.input.value = "";
});
term.input.addEventListener("keydown", (e) => {
  if (e.key === "ArrowUp" || e.key === "ArrowDown") {
    e.preventDefault();
    term.index = Math.max(0, Math.min(term.history.length, term.index + (e.key === "ArrowUp" ? -1 : 1)));
    term.input.value = term.history[term.index] || "";
  } else if (e.key === "Tab") {
    const v = term.input.value;
    const [name, arg] = v.split(/\s+/);
    const pool = arg !== undefined ? SECTIONS.map((s) => `${name} ${s}`) : Object.keys(COMMANDS);
    const match = pool.find((c) => c.startsWith(v) && v);
    if (match) { e.preventDefault(); term.input.value = match; }
  }
});
term.body.addEventListener("click", () => { if (!getSelection().toString()) term.input.focus({ preventScroll: true }); });

print("", "Type <span class='t'>help</span> to see what this terminal can do.");
term.out.lastElementChild.querySelector(".cmd").remove();

/* ================= Skills ================= */
const marquees = $("[data-marquees]");
SKILL_GROUPS.forEach((group, i) => {
  const row = document.createElement("div");
  row.className = "marquee" + (i % 2 ? " reverse" : "");
  row.setAttribute("aria-label", group.title);
  // Two identical tracks make the loop seamless; the copy is hidden from screen readers.
  for (let copy = 0; copy < 2; copy++) {
    const track = document.createElement("ul");
    track.className = "marquee-track";
    track.style.setProperty("--dur", `${38 + i * 6}s`);
    if (copy) track.setAttribute("aria-hidden", "true");
    group.items.forEach((s) => {
      const li = document.createElement("li");
      li.className = "chip";
      li.innerHTML = s.icon
        ? `<img src="${ICON_CDN}/${s.icon}.svg" alt="" loading="lazy"${s.mono ? ' class="mono"' : ""}>`
        : `<span class="txt-icon">${s.label.slice(0, 2)}</span>`;
      li.append(s.label);
      track.append(li);
    });
    row.append(track);
  }
  marquees.append(row);
});

/* ================= GitHub heatmap ================= */
async function loadHeatmap() {
  const section = $("#github-activity");
  if (!GITHUB_USERNAME || !section) return;
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(GITHUB_USERNAME)}?y=last`);
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    renderHeatmap(data.contributions);
    $(".gh-total", section).textContent = `${data.total.lastYear.toLocaleString()} contributions in the last year`;
    section.hidden = false;
    const scroller = $(".heatmap-scroll", section);
    scroller.scrollLeft = scroller.scrollWidth;
  } catch {
    section.remove();
  }
}

function renderHeatmap(days) {
  const grid = $(".heatmap");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const first = new Date(days[0].date + "T00:00:00");
  const padded = [...Array(first.getDay()).fill(null), ...days];
  let lastMonth = -1;
  for (let w = 0; w < Math.ceil(padded.length / 7); w++) {
    const week = padded.slice(w * 7, w * 7 + 7);
    const label = document.createElement("span");
    label.className = "m";
    label.style.gridColumn = w + 1;
    const firstReal = week.find(Boolean);
    if (firstReal) {
      const m = new Date(firstReal.date + "T00:00:00").getMonth();
      if (m !== lastMonth && w > 0) label.textContent = months[m];
      lastMonth = m;
    }
    grid.append(label);
    week.forEach((day, d) => {
      const cell = document.createElement("span");
      cell.className = day ? `d l${day.level}` : "d empty";
      cell.style.gridColumn = w + 1;
      cell.style.gridRow = d + 2;
      if (day) cell.title = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`;
      grid.append(cell);
    });
  }
}
loadHeatmap();

/* ================= Command palette ================= */
const palette = $("[data-palette]");
const pInput = $("[data-palette-input]");
const pList = $("[data-palette-list]");
let pItems = [];
let pIndex = 0;
let lastFocus = null;

const ACTIONS = [
  ...[["home", "Home"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["education", "Education"], ["contact", "Contact"]]
    .map(([id, label]) => ({ group: "Go to", label, ic: "→", run: () => goTo(id) })),
  { group: "Actions", label: "Toggle light / dark theme", ic: "◐", run: toggleTheme },
  { group: "Actions", label: "Open résumé (PDF)", ic: "↗", run: () => window.open(RESUME, "_blank", "noopener") },
  EMAIL && { group: "Actions", label: "Copy email address", ic: "@", run: copyEmail },
  { group: "Actions", label: "Focus the terminal", ic: ">_", run: () => { goTo("home"); setTimeout(() => term.input.focus(), 300); } },
  { group: "Links", label: "LinkedIn", ic: "in", run: () => window.open("https://www.linkedin.com/in/manjilasingh", "_blank", "noopener") },
  githubUrl && { group: "Links", label: "GitHub", ic: "gh", run: () => window.open(githubUrl, "_blank", "noopener") },
].filter(Boolean);

function renderPalette() {
  const q = pInput.value.trim().toLowerCase();
  pItems = ACTIONS.filter((a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q));
  pIndex = Math.min(pIndex, Math.max(pItems.length - 1, 0));
  pList.innerHTML = "";
  if (!pItems.length) {
    pList.innerHTML = '<li class="palette-empty">No matches</li>';
    pInput.removeAttribute("aria-activedescendant");
    return;
  }
  let group = "";
  pItems.forEach((a, i) => {
    if (a.group !== group) {
      group = a.group;
      const g = document.createElement("li");
      g.className = "group";
      g.setAttribute("role", "presentation");
      g.textContent = group;
      pList.append(g);
    }
    const li = document.createElement("li");
    li.id = `p-opt-${i}`;
    li.setAttribute("role", "option");
    li.setAttribute("aria-selected", String(i === pIndex));
    li.innerHTML = `<span class="ic">${a.ic}</span><span>${a.label}</span>${i === pIndex ? '<span class="hint">↵</span>' : ""}`;
    li.addEventListener("click", () => choose(i));
    li.addEventListener("mousemove", () => { if (pIndex !== i) { pIndex = i; renderPalette(); } });
    pList.append(li);
  });
  pInput.setAttribute("aria-activedescendant", `p-opt-${pIndex}`);
  $(`#p-opt-${pIndex}`)?.scrollIntoView({ block: "nearest" });
}

function openPalette() {
  lastFocus = document.activeElement;
  palette.hidden = false;
  pInput.value = "";
  pIndex = 0;
  renderPalette();
  pInput.focus();
}
function closePalette() {
  palette.hidden = true;
  lastFocus?.focus?.({ preventScroll: true });
}
function choose(i) {
  const action = pItems[i];
  closePalette();
  action?.run();
}

$$("[data-open-palette]").forEach((b) => b.addEventListener("click", openPalette));
$("[data-close-palette]").addEventListener("click", closePalette);
pInput.addEventListener("input", () => { pIndex = 0; renderPalette(); });
pInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") { e.preventDefault(); pIndex = (pIndex + 1) % pItems.length; renderPalette(); }
  else if (e.key === "ArrowUp") { e.preventDefault(); pIndex = (pIndex - 1 + pItems.length) % pItems.length; renderPalette(); }
  else if (e.key === "Enter") { e.preventDefault(); choose(pIndex); }
  else if (e.key === "Tab") { e.preventDefault(); }
});
document.addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    palette.hidden ? openPalette() : closePalette();
  } else if (e.key === "Escape" && !palette.hidden) {
    closePalette();
  } else if (e.key === "/" && palette.hidden && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) {
    e.preventDefault();
    openPalette();
  }
});

/* ================= Name in Devanagari ================= */
// Typed one unit at a time. न्जि stays a single unit: splitting it would break the conjunct and its vowel sign.
const NAME_EN = ["M", "a", "n", "j", "i", "l", "a"];
const NAME_NE = ["म", "न्जि", "ला"];
const nameSwap = $(".name-swap");
if (nameSwap) {
  const typed = $(".typed", nameSwap);
  const text = $(".typed-text", nameSwap);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let shown = NAME_EN.slice();
  let wantNe = false;
  let run = 0;
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  const render = () => {
    text.textContent = shown.join("");
    const ne = shown.length ? NAME_NE.includes(shown[0]) : wantNe;
    typed.classList.toggle("is-ne", ne);
    typed.lang = ne ? "ne" : "en";
  };

  // Deletes back to what the two spellings share (nothing), then types the target; a newer call cancels this one.
  async function typeTo(ne) {
    wantNe = ne;
    const id = ++run;
    const target = ne ? NAME_NE : NAME_EN;
    if (reduceMotion) { shown = target.slice(); render(); return; }
    nameSwap.classList.add("typing");
    let same = 0;
    while (same < shown.length && shown[same] === target[same]) same++;
    while (shown.length > same) {
      shown.pop(); render();
      await wait(55);
      if (id !== run) return;
    }
    await wait(shown.length ? 0 : 200);
    if (id !== run) return;
    while (shown.length < target.length) {
      shown.push(target[shown.length]); render();
      await wait(ne ? 190 : 95);
      if (id !== run) return;
    }
    await wait(900);
    if (id === run) nameSwap.classList.remove("typing");
  }

  // The page opens on मन्जिला and holds it for 10 seconds (and until the Devanagari font is in),
  // then retypes itself in English, unless the visitor has already started playing with it.
  const INTRO_HOLD = 2000;
  shown = NAME_NE.slice();
  wantNe = true;
  render();
  nameSwap.classList.remove("intro");
  const fontsIn = Promise.race([document.fonts.ready, wait(2500)]);
  Promise.all([fontsIn, wait(INTRO_HOLD)]).then(() => {
    if (wantNe && run === 0 && !nameSwap.matches(":hover")) typeTo(false);
  });

  // Hover intent: the pointer has to rest on the name before it types, and a brief exit is forgiven,
  // so sweeping across it or quickly hovering in and out doesn't make it stutter.
  const HOVER_IN = 450;
  const HOVER_OUT = 350;
  let enterTimer = 0;
  let leaveTimer = 0;
  const settle = (ne, delay) => {
    clearTimeout(enterTimer);
    clearTimeout(leaveTimer);
    const timer = setTimeout(() => { if (wantNe !== ne) typeTo(ne); }, delay);
    if (ne) enterTimer = timer; else leaveTimer = timer;
  };

  const hoverable = matchMedia("(hover: hover)").matches;
  if (hoverable) {
    nameSwap.addEventListener("mouseenter", () => settle(true, HOVER_IN));
    nameSwap.addEventListener("mouseleave", () => settle(false, HOVER_OUT));
  } else {
    nameSwap.addEventListener("click", () => typeTo(!wantNe));
  }
  // Keyboard focus only: a tap also focuses the name, and its click already toggles it.
  nameSwap.addEventListener("focus", () => { if (nameSwap.matches(":focus-visible")) typeTo(true); });
  nameSwap.addEventListener("blur", () => { if (wantNe && hoverable) typeTo(false); });
}

// Contact photo: cut a ragged hole in the paper sheet (even-odd path: the whole sheet, then the hole).
const sheet = document.querySelector(".cutout-sheet");
if (sheet && "ResizeObserver" in window) {
  const tear = () => {
    const W = sheet.offsetWidth, H = sheet.offsetHeight, m = 22;
    if (!W || !H) return;
    let seed = 7;
    const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const edge = (x0, y0, x1, y1) => {
      const steps = Math.max(12, Math.round(Math.hypot(x1 - x0, y1 - y0) / 7));
      const len = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / len, ny = (x1 - x0) / len;
      return Array.from({ length: steps }, (_, i) => {
        const t = i / steps, j = (rand() - 0.5) * 7;
        return `${(x0 + (x1 - x0) * t + nx * j).toFixed(1)} ${(y0 + (y1 - y0) * t + ny * j).toFixed(1)}`;
      });
    };
    const a = m, b = W - m, c = m, d = H - m;
    const hole = [...edge(a, c, b, c), ...edge(b, c, b, d), ...edge(b, d, a, d), ...edge(a, d, a, c)];
    sheet.style.clipPath = `path(evenodd, "M0 0 H${W} V${H} H0 Z M${hole.join(" L")} Z")`;
    sheet.classList.add("torn");
  };
  new ResizeObserver(tear).observe(sheet);
}
