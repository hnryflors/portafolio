// ===== Contadores: cuánto tiempo hace que se crearon Tickr y Oryn =====
// La fecha de cada uno está en content.js, en el campo "since" del proyecto.
(function () {
  const list = document.getElementById("project-list");
  const pad = (n) => String(n).padStart(2, "0");

  function tick() {
    const now = Date.now();
    document.querySelectorAll(".clock[data-since]").forEach((clock) => {
      const since = Date.parse(clock.dataset.since);
      if (isNaN(since)) return;
      let rest = Math.max(0, Math.floor((now - since) / 1000));
      const d = Math.floor(rest / 86400); rest -= d * 86400;
      const h = Math.floor(rest / 3600);  rest -= h * 3600;
      const m = Math.floor(rest / 60);    rest -= m * 60;
      clock.querySelector('[data-u="d"]').textContent = d;
      clock.querySelector('[data-u="h"]').textContent = pad(h);
      clock.querySelector('[data-u="m"]').textContent = pad(m);
      clock.querySelector('[data-u="s"]').textContent = pad(rest);
    });
  }

  tick();
  setInterval(tick, 1000);
  // Si cambia el idioma o el filtro, la lista se dibuja de nuevo: actualiza al instante
  if (list) new MutationObserver(tick).observe(list, { childList: true });
})();
