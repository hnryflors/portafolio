// ===== Estado en línea de Oryn y Tickr =====
// Pide el estado a un Worker de Cloudflare y dibuja una tarjeta por bot. Solo LEE: no envía ni guarda nada.
// Si la API no responde, las dos tarjetas muestran «Sin datos» (nunca «Fuera de línea»).
(function () {
  "use strict";

  // ----- Ajustes (cámbialos aquí) -----
  const API_URL = "https://hf-status.hflabs.workers.dev/v1/status";
  const REFRESH_MS = 60000;          // se actualiza cada minuto mientras la sección se ve
  const MAX_ACTIVO_MS = 15 * 60000;  // tras 15 min actualizando sin parar, se pausa (hay un botón para seguir)
  const MIN_MANUAL_MS = 5000;        // el botón no se puede pulsar más de una vez cada 5 s
  const TIMEOUT_MS = 8000;
  const TICK_MS = 5000;              // cada cuánto se revisa si toca actualizar y se refrescan los «hace…»
  const BOTS = ["oryn", "tickr"];
  const ESTADOS = ["ONLINE", "DEGRADED", "OFFLINE", "MAINTENANCE", "NO_DATA"];

  const grid = document.getElementById("estado-grid");
  const section = document.getElementById("estado");
  const refreshBtn = document.getElementById("estado-refresh");
  const pausaEl = document.getElementById("estado-pausa");
  if (!grid || !section || !window.I18N) return;
  const t = (k) => window.I18N.t(k);

  // ----- Lógica sin DOM -----
  function fecha(v) { return v == null ? null : Date.parse(v); }

  // Devuelve null si la respuesta no tiene la forma esperada; un bot mal formado queda como «Sin datos» solo él.
  function validar(j) {
    if (!j || typeof j !== "object" || !j.bots || typeof j.bots !== "object") return null;
    const generado = fecha(j.generated_at);
    if (generado == null || isNaN(generado)) return null;
    const bots = {};
    BOTS.forEach((id) => {
      const b = j.bots[id];
      const since = b && fecha(b.since), updated = b && fecha(b.updated_at);
      const valido = b && ESTADOS.indexOf(b.state) >= 0 && !isNaN(since) && !isNaN(updated);
      bots[id] = valido ? { state: b.state, since, updated } : { state: "NO_DATA", since: null, updated: null };
    });
    return { generado, bots };
  }

  // «Hace X»: la edad se mide con el reloj del servidor (generated_at) más lo que ha pasado aquí desde que llegó.
  function textoRelativo(ms, lang) {
    const s = Math.max(0, Math.floor(ms / 1000));
    let rtf;
    try { rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" }); } catch (e) { return ""; }
    if (s < 10) return rtf.format(0, "second");
    if (s < 60) return rtf.format(-Math.floor(s / 5) * 5, "second");
    const m = Math.floor(s / 60);
    if (m < 60) return rtf.format(-m, "minute");
    const h = Math.floor(m / 60);
    if (h < 24) return rtf.format(-h, "hour");
    return rtf.format(-Math.floor(h / 24), "day");
  }

  function textoFecha(ms, lang) {
    try { return new Intl.DateTimeFormat(lang, { dateStyle: "medium", timeStyle: "short" }).format(new Date(ms)); }
    catch (e) { return new Date(ms).toLocaleString(); }
  }

  // ----- Iconos (el estado nunca se indica solo con color) -----
  const NS = "http://www.w3.org/2000/svg";
  const ICONOS = {
    ONLINE: ["M8 12.5l2.7 2.7L16 9.5"],
    DEGRADED: ["M12 10v4.5", "M12 17.3v.1"],
    OFFLINE: ["M9 9l6 6", "M15 9l-6 6"],
    MAINTENANCE: ["M10 8.5v7", "M14 8.5v7"],
    NO_DATA: ["M9.6 10a2.5 2.5 0 1 1 3.6 2.2c-.7.4-1.1.9-1.1 1.8", "M12 17.2v.1"],
  };
  function dibujarIcono(estado) {
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("focusable", "false");
    const fondo = document.createElementNS(NS, estado === "DEGRADED" ? "path" : "circle");
    if (estado === "DEGRADED") fondo.setAttribute("d", "M12 3.6l9 15.9H3z");
    else { fondo.setAttribute("cx", "12"); fondo.setAttribute("cy", "12"); fondo.setAttribute("r", "9"); }
    svg.appendChild(fondo);
    ICONOS[estado].forEach((d) => {
      const p = document.createElementNS(NS, "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    svg.querySelectorAll("*").forEach((el) => {
      el.setAttribute("fill", "none"); el.setAttribute("stroke", "currentColor");
      el.setAttribute("stroke-width", "2"); el.setAttribute("stroke-linecap", "round"); el.setAttribute("stroke-linejoin", "round");
    });
    return svg;
  }

  // ----- Tarjetas -----
  const tarjetas = {};
  function crearTarjeta(id) {
    const card = document.createElement("article");
    card.className = "estado-card";
    card.setAttribute("aria-labelledby", "estado-n-" + id);
    const head = document.createElement("header");
    const h3 = document.createElement("h3");
    h3.id = "estado-n-" + id;
    h3.textContent = id === "oryn" ? "Oryn" : "Tickr";
    const rol = document.createElement("span");
    rol.className = "estado-rol";
    head.append(h3, rol);
    const badge = document.createElement("p");
    badge.className = "estado-badge";
    badge.setAttribute("role", "status");
    const ayuda = document.createElement("p");
    ayuda.className = "estado-ayuda";
    const meta = document.createElement("dl");
    meta.className = "estado-meta";
    const filas = ["last", "since"].map(() => {
      const row = document.createElement("div");
      const dt = document.createElement("dt");
      const dd = document.createElement("dd");
      row.append(dt, dd);
      meta.appendChild(row);
      return { row, dt, dd };
    });
    card.append(head, badge, ayuda, meta);
    grid.appendChild(card);
    return { card, rol, badge, ayuda, filas, estadoIcono: null, textoBadge: "" };
  }
  BOTS.forEach((id) => { tarjetas[id] = crearTarjeta(id); });

  function poner(el, texto) { if (el.textContent !== texto) el.textContent = texto; }

  // ----- Estado de la pantalla -----
  let datos = null;            // última respuesta válida (si la última petición falló, vuelve a null)
  let recibidoEn = 0;          // Date.now() cuando llegó
  let cargando = true;         // hasta la primera respuesta se muestra «Consultando…»
  let pausado = false;
  let enCurso = false;
  let hizoPrimera = false;
  let ultimaPeticion = 0;
  let activoMs = 0;            // tiempo acumulado con la sección a la vista y la pestaña visible
  let ultimoTick = null;
  let eraVisible = false;
  let seccionVisible = false;

  function render() {
    const lang = window.I18N.lang;
    const ahora = Date.now();
    BOTS.forEach((id) => {
      const c = tarjetas[id];
      const d = datos ? datos.bots[id] : { state: "NO_DATA", since: null, updated: null };
      const estado = d.state;
      c.card.setAttribute("data-estado", estado);
      poner(c.rol, t("bot_role_" + id));
      const textoBadge = cargando && !datos ? t("bot_st_LOADING") : t("bot_st_" + estado);
      if (c.estadoIcono !== estado) {
        const ant = c.badge.querySelector("svg");
        if (ant) ant.remove();
        c.badge.prepend(dibujarIcono(estado));
        c.estadoIcono = estado;
      }
      let span = c.badge.querySelector("span");
      if (!span) { span = document.createElement("span"); c.badge.appendChild(span); }
      poner(span, textoBadge);                 // solo cambia el texto si cambió: el lector de pantalla no repite lo mismo
      poner(c.ayuda, cargando && !datos ? "" : t("bot_help_" + estado));
      const [fila1, fila2] = c.filas;
      poner(fila1.dt, t("bot_last")); poner(fila2.dt, t("bot_since"));
      if (d.updated != null && datos) {
        const edad = datos.generado - d.updated + (ahora - recibidoEn);
        poner(fila1.dd, textoRelativo(edad, lang));
      } else poner(fila1.dd, "—");
      if (d.since != null && datos) poner(fila2.dd, textoFecha(d.since, lang));
      else poner(fila2.dd, "—");
      fila2.row.hidden = !(d.since != null && datos);
    });
    pausaEl.hidden = !pausado;
    refreshBtn.disabled = enCurso;
  }

  // ----- Petición -----
  async function cargar() {
    if (enCurso) return;
    enCurso = true;
    hizoPrimera = true;
    ultimaPeticion = Date.now();
    render();
    const ctl = typeof AbortController === "function" ? new AbortController() : null;
    const temporizador = setTimeout(() => { if (ctl) ctl.abort(); }, TIMEOUT_MS);
    try {
      const r = await fetch(API_URL, { method: "GET", mode: "cors", credentials: "omit", signal: ctl ? ctl.signal : undefined });
      if (!r.ok) throw new Error("http");
      const v = validar(await r.json());
      if (!v) throw new Error("forma");
      datos = v;
      recibidoEn = Date.now();
    } catch (e) {
      datos = null;                              // API caída, sin red, CORS bloqueado (file://)… => «Sin datos»
    } finally {
      clearTimeout(temporizador);
      cargando = false;
      enCurso = false;
      render();
    }
  }

  // ----- Cuándo actualizar -----
  function tick() {
    const ahora = Date.now();
    const visible = seccionVisible && document.visibilityState === "visible";
    if (visible && eraVisible && ultimoTick != null) activoMs += Math.min(ahora - ultimoTick, 2 * TICK_MS);
    ultimoTick = ahora;
    eraVisible = visible;
    if (!visible) return;                        // fuera de pantalla o pestaña oculta: cero peticiones
    if (!pausado && activoMs >= MAX_ACTIVO_MS) pausado = true;
    if (!enCurso && (!hizoPrimera || (!pausado && ahora - ultimaPeticion >= REFRESH_MS))) cargar();
    else render();
  }

  refreshBtn.addEventListener("click", () => {
    const ahora = Date.now();
    if (enCurso || ahora - ultimaPeticion < MIN_MANUAL_MS) return;
    pausado = false;
    activoMs = 0;
    cargar();
  });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entradas) => {
      seccionVisible = entradas[entradas.length - 1].isIntersecting;
      tick();
    }, { rootMargin: "200px 0px" }).observe(section);
  } else {
    seccionVisible = true;                       // navegador muy antiguo: se actualiza como si estuviera a la vista
  }
  document.addEventListener("visibilitychange", tick);
  window.addEventListener("langchange", render);
  setInterval(tick, TICK_MS);
  render();
})();
