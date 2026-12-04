// ===== Minijuego: atrapa los bugs =====
(function () {
  const ROUND_SECONDS = 30;
  const arena = document.getElementById("arena");
  const bug = document.getElementById("bug");
  const startBtn = document.getElementById("g-start");
  const msgEl = document.getElementById("g-msg");
  const scoreEl = document.getElementById("g-score");
  const timeEl = document.getElementById("g-time");
  const bestEl = document.getElementById("g-best");

  let score = 0;
  let timeLeft = ROUND_SECONDS;
  let best = 0;
  let timerId = null;
  let moveId = null;
  let lastResult = null;   // { score, record } para poder traducir el mensaje

  // Récord guardado en el navegador
  try { best = parseInt(localStorage.getItem("record-bug"), 10) || 0; } catch (e) { best = 0; }
  bestEl.textContent = best;

  // Mueve el bug a un lugar al azar; cada vez dura menos tiempo
  function moveBug() {
    const size = bug.offsetWidth || 50;
    bug.style.left = Math.random() * (arena.clientWidth - size) + "px";
    bug.style.top = Math.random() * (arena.clientHeight - size) + "px";
    bug.classList.remove("pop");
    void bug.offsetWidth;          // reinicia la animación
    bug.classList.add("pop");

    clearTimeout(moveId);
    const life = Math.max(550, 1300 - score * 25);
    moveId = setTimeout(moveBug, life);
  }

  function start() {
    score = 0;
    timeLeft = ROUND_SECONDS;
    lastResult = null;
    scoreEl.textContent = score;
    timeEl.textContent = timeLeft;
    msgEl.textContent = "";
    arena.classList.add("playing");
    moveBug();
    bug.focus({ preventScroll: true });

    clearInterval(timerId);
    timerId = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) finish();
    }, 1000);
  }

  function finish() {
    clearInterval(timerId);
    clearTimeout(moveId);
    arena.classList.remove("playing");

    const record = score > best;
    if (record) {
      best = score;
      bestEl.textContent = best;
      try { localStorage.setItem("record-bug", String(best)); } catch (e) { /* sin guardar */ }
    }
    lastResult = { score, record };
    startBtn.dataset.i18n = "game_again";
    startBtn.textContent = I18N.t("game_again");
    showResult();
  }

  // Mensaje final (se vuelve a escribir si cambia el idioma)
  function showResult() {
    if (!lastResult) { msgEl.textContent = ""; return; }
    let text = I18N.plural("game_result", lastResult.score);
    if (lastResult.record && lastResult.score > 0) text += " " + I18N.t("game_record_new");
    msgEl.textContent = text;
  }

  bug.addEventListener("click", () => {
    if (!arena.classList.contains("playing")) return;
    score += 1;
    scoreEl.textContent = score;
    moveBug();
  });
  startBtn.addEventListener("click", start);
  window.addEventListener("langchange", showResult);
})();
