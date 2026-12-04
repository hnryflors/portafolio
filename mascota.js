// ===== Oryn en la esquina: saluda, habla un momento y se puede ocultar =====
(function () {
  const box = document.getElementById("mascot");
  if (!box) return;
  const btn = document.getElementById("mascot-btn");
  const close = document.getElementById("mascot-close");
  const img = btn.querySelector("img");
  const KEY = "oryn-oculto";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Si la ocultaste, se queda oculto durante esta visita (vuelve en la siguiente)
  try {
    if (sessionStorage.getItem(KEY) === "1") { box.hidden = true; return; }
  } catch (e) { /* si no se puede leer, se muestra igual */ }

  // Quien prefiere menos movimiento ve la imagen quieta
  if (reduceMotion) img.src = "oryn-quieto.png";

  let timer = null;
  function talk(ms) {
    box.classList.add("talk");
    clearTimeout(timer);
    timer = setTimeout(() => box.classList.remove("talk"), ms);
  }
  function hush() {
    clearTimeout(timer);
    box.classList.remove("talk");
  }

  setTimeout(() => talk(5000), 1500);                    // saluda al llegar
  btn.addEventListener("click", () => (box.classList.contains("talk") ? hush() : talk(4000)));
  if (window.matchMedia("(hover: hover)").matches) {
    btn.addEventListener("mouseenter", () => talk(3000));
  }

  close.addEventListener("click", () => {
    box.hidden = true;
    try { sessionStorage.setItem(KEY, "1"); } catch (e) { /* sin guardar */ }
  });
})();
