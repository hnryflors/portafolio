const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ===== 1. Modo claro / oscuro =====
const themeBtn = document.getElementById("theme-btn");

function getSavedTheme() {
  try { return localStorage.getItem("tema"); } catch (e) { return null; }
}
function saveTheme(theme) {
  try { localStorage.setItem("tema", theme); } catch (e) { /* la página funciona igual */ }
}
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeBtn.textContent = I18N.t(theme === "dark" ? "theme_to_light" : "theme_to_dark");
}

const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(getSavedTheme() || (systemDark ? "dark" : "light"));

// Si cambia el idioma, el texto del botón también
window.addEventListener("langchange", () => applyTheme(root.getAttribute("data-theme")));

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

// ===== 2. Barra de progreso al hacer scroll =====
const bar = document.getElementById("progress");
let ticking = false;

function updateBar() {
  const max = root.scrollHeight - window.innerHeight;
  bar.style.transform = "scaleX(" + (max > 0 ? window.scrollY / max : 0) + ")";
  ticking = false;
}
window.addEventListener("scroll", () => {
  if (!ticking) {
    requestAnimationFrame(updateBar);
    ticking = true;
  }
}, { passive: true });
updateBar();

// ===== 3. Nombre: las letras suben una por una =====
const nameEl = document.getElementById("name");
nameEl.setAttribute("aria-label", nameEl.textContent.trim().replace(/\s+/g, " "));
let letterIndex = 0;
nameEl.querySelectorAll(".line").forEach((line) => {
  const text = line.textContent;
  line.textContent = "";
  line.setAttribute("aria-hidden", "true");
  for (const letter of text) {
    const span = document.createElement("span");
    span.className = "ch";
    span.textContent = letter;
    span.style.setProperty("--i", letterIndex++);
    line.appendChild(span);
  }
});

// ===== 4. Texto que se escribe y se borra (cambia con el idioma) =====
const roleEl = document.getElementById("role");
const roles = () => I18N.t("roles");
let wordIndex = 0;
let charCount = 0;
let deleting = false;

if (reduceMotion) {
  roleEl.textContent = roles()[0];
  window.addEventListener("langchange", () => { roleEl.textContent = roles()[0]; });
} else {
  roleEl.textContent = "";

  function typeStep() {
    const list = roles();
    const word = list[wordIndex % list.length];
    charCount += deleting ? -1 : 1;
    roleEl.textContent = word.slice(0, charCount);

    let delay = deleting ? 40 : 90;
    if (!deleting && charCount === word.length) {
      deleting = true;
      delay = 1500;           // pausa con la palabra completa
    } else if (deleting && charCount === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % list.length;
      delay = 350;
    }
    setTimeout(typeStep, delay);
  }
  setTimeout(typeStep, 1200);  // espera a que termine la entrada del nombre

  // Al cambiar de idioma, empieza de nuevo con la primera palabra
  window.addEventListener("langchange", () => {
    wordIndex = 0; charCount = 0; deleting = false;
    roleEl.textContent = "";
  });
}

// ===== 5. Aparición suave al hacer scroll =====
document.querySelectorAll(".skills li").forEach((li, i) => li.style.setProperty("--d", i * 70 + "ms"));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
document.querySelectorAll("[data-reveal]").forEach((el) => revealObserver.observe(el));

// ===== 6. El menú marca la sección donde estás =====
const navLinks = document.querySelectorAll("nav ul a");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.toggleAttribute("aria-current", link.getAttribute("href") === "#" + entry.target.id);
        if (link.hasAttribute("aria-current")) link.setAttribute("aria-current", "true");
      });
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("main section[id]").forEach((section) => sectionObserver.observe(section));

// ===== 7. Luz suave que sigue al mouse en el inicio =====
const hero = document.querySelector(".hero");
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  hero.addEventListener("mousemove", (e) => {
    const rect = hero.getBoundingClientRect();
    hero.style.setProperty("--mx", e.clientX - rect.left + "px");
    hero.style.setProperty("--my", e.clientY - rect.top + "px");
  });
}

// ===== 8. El logo se vuelve a dibujar solo =====
const logo = document.querySelector(".logo");
const logoSvg = logo.querySelector("svg");

function redrawLogo() {
  logoSvg.classList.remove("draw");
  void logoSvg.getBoundingClientRect();   // reinicia la animación
  logoSvg.classList.add("draw");
}
if (!reduceMotion) {
  logo.addEventListener("mouseenter", redrawLogo);  // al pasar el mouse
  setInterval(redrawLogo, 8000);                    // y cada 8 segundos
}
