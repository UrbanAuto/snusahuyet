const stage = document.getElementById("stage");
const panels = [...document.querySelectorAll(".panel")];
const textNodes = [...document.querySelectorAll(".text-reveal")];
const magneticCase = document.getElementById("magneticCase");
const compartmentShowcase = document.getElementById("compartmentShowcase");
const mistRoot = document.getElementById("mistParticles");

function wrapTextForReveal() {
  textNodes.forEach((node) => {
    const content = node.dataset.text || node.textContent || "";
    node.textContent = "";
    [...content].forEach((char, i) => {
      const span = document.createElement("span");
      span.className = "char";
      span.style.setProperty("--i", i);
      span.textContent = char === " " ? "\u00A0" : char;
      node.appendChild(span);
    });
  });
}

function buildMistParticles(count = 24) {
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i += 1) {
    const p = document.createElement("span");
    p.className = "mist-particle";
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = `${56 + Math.random() * 40}%`;
    p.style.setProperty("--x", `${(Math.random() - 0.2) * 60}px`);
    p.style.setProperty("--y", `${50 + Math.random() * 85}px`);
    p.style.setProperty("--delay", `${Math.random() * 1200}ms`);
    p.style.setProperty("--duration", `${1300 + Math.random() * 1600}ms`);
    frag.appendChild(p);
  }
  mistRoot.appendChild(frag);
}

function setActivePanel(target) {
  panels.forEach((panel) => panel.classList.toggle("is-active", panel === target));
  target.querySelectorAll(".text-reveal").forEach((node) => node.classList.add("revealed"));
}

const panelObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
        setActivePanel(entry.target);
      }
    });
  },
  { root: stage, threshold: [0.51] }
);

panels.forEach((panel) => panelObserver.observe(panel));

let magneticTimer;
function startMagneticPulse() {
  if (magneticTimer) window.clearInterval(magneticTimer);
  magneticTimer = window.setInterval(() => {
    magneticCase.classList.add("click");
    window.setTimeout(() => magneticCase.classList.remove("click"), 260);
  }, 3000);
}

let trayOpen = false;
function cycleCompartment() {
  trayOpen = !trayOpen;
  compartmentShowcase.classList.toggle("open", trayOpen);
}
window.setInterval(cycleCompartment, 3200);

function updateParallax() {
  const bounds = stage.getBoundingClientRect();
  const viewportCenter = bounds.top + bounds.height / 2;

  panels.forEach((panel) => {
    const speed = Number(panel.dataset.speed || 0.12);
    const rect = panel.getBoundingClientRect();
    const panelCenter = rect.top + rect.height / 2;
    const offset = (viewportCenter - panelCenter) * speed;
    panel.style.setProperty("--parallax", `${offset}px`);
  });
}

function setInitialTextReveal() {
  const firstPanel = panels[0];
  firstPanel.querySelectorAll(".text-reveal").forEach((node) => node.classList.add("revealed"));
}

let rafTick = false;
stage.addEventListener("scroll", () => {
  if (!rafTick) {
    window.requestAnimationFrame(() => {
      updateParallax();
      rafTick = false;
    });
    rafTick = true;
  }
});

document.addEventListener("DOMContentLoaded", () => {
  wrapTextForReveal();
  buildMistParticles();
  setInitialTextReveal();
  startMagneticPulse();
  updateParallax();
});
