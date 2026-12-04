// ===== Idiomas, filtro de proyectos y habilidades =====
(function () {
  const C = window.CONTENT;
  const STORE = "idioma";
  const select = document.getElementById("lang");
  const filtersEl = document.getElementById("filters");
  const listEl = document.getElementById("project-list");
  const skillsEl = document.getElementById("skills");
  const CATEGORIES = ["all", "web", "bots", "oss"];
  const cmdTabsEl = document.getElementById("cmd-tabs");
  const cmdListEl = document.getElementById("cmd-list");
  const cmdLegendEl = document.getElementById("cmd-legend");

  function getSaved() {
    try { return localStorage.getItem(STORE); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(STORE, value); } catch (e) { /* sigue funcionando sin guardar */ }
  }

  // Idioma guardado > idioma del navegador > inglés
  function detect() {
    const saved = getSaved();
    if (saved && C.LANGS[saved]) return saved;
    const prefs = (navigator.languages || [navigator.language || "en"])
      .map((l) => String(l).slice(0, 2).toLowerCase());
    return prefs.find((l) => C.LANGS[l]) || "en";
  }

  let lang = detect();
  let filter = "all";
  let cmdBot = Object.keys(C.COMMANDS)[0];

  function t(key) {
    const own = C.UI[lang] && C.UI[lang][key];
    return own !== undefined ? own : C.UI.es[key];
  }

  // Textos con singular y plural, por ejemplo "1 bug" / "5 bugs"
  function plural(key, n) {
    const forms = t(key);
    let rule = "other";
    try { rule = new Intl.PluralRules(lang).select(n); } catch (e) { /* usa "other" */ }
    return (forms[rule] || forms.other).replace("{n}", n);
  }

  window.I18N = { get lang() { return lang; }, t, plural };

  // ----- Habilidades (se crean una vez; luego solo cambia el texto) -----
  const skillItems = C.SKILLS.map((s) => {
    const li = document.createElement("li");
    li.setAttribute("data-reveal", "");
    skillsEl.appendChild(li);
    return li;
  });
  function renderSkills() {
    C.SKILLS.forEach((s, i) => {
      skillItems[i].textContent = s.learning ? s.name + " (" + t("learning") + ")" : s.name;
    });
  }

  // ----- Filtro de proyectos -----
  function renderFilters() {
    filtersEl.replaceChildren();
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = t("cat_" + cat);
      btn.setAttribute("aria-pressed", String(cat === filter));
      btn.addEventListener("click", () => {
        filter = cat;
        renderFilters();
        renderProjects(true);
      });
      filtersEl.appendChild(btn);
    });
  }

  function renderProjects(animate) {
    listEl.replaceChildren();
    listEl.classList.toggle("static", !animate);
    C.PROJECTS.filter((p) => filter === "all" || p.cat === filter).forEach((p, i) => {
      const row = document.createElement("article");
      row.className = "proj";
      row.style.setProperty("--i", i);

      const meta = document.createElement("div");
      meta.className = "meta";
      meta.appendChild(document.createTextNode(p.year));
      meta.appendChild(document.createElement("br"));
      meta.appendChild(document.createTextNode(t("status_" + p.status)));

      const body = document.createElement("div");
      const h3 = document.createElement("h3");
      h3.textContent = p.name[lang];
      const desc = document.createElement("p");
      desc.textContent = p.desc[lang];
      if (p.logo) {
        const head = document.createElement("div");
        head.className = "proj-head";
        const img = document.createElement("img");
        img.className = "proj-logo";
        img.src = p.logo;
        img.alt = "";
        img.width = 48;
        img.height = 48;
        img.loading = "lazy";
        head.append(img, h3);
        body.append(head, desc);
      } else {
        body.append(h3, desc);
      }

      if (p.wins) {
        const title = document.createElement("div");
        title.className = "wins-title";
        title.textContent = t("wins_title");
        const ul = document.createElement("ul");
        ul.className = "wins";
        p.wins[lang].forEach((w) => {
          const li = document.createElement("li");
          li.textContent = w;
          ul.appendChild(li);
        });
        body.append(title, ul);
      }

      if (p.since) {
        const clock = document.createElement("div");
        clock.className = "clock";
        clock.dataset.since = p.since.at;
        const titleId = "clock-" + p.id;
        const title = document.createElement("p");
        title.className = "clock-title";
        title.id = titleId;
        title.textContent = t(p.since.key);
        const digits = document.createElement("div");
        digits.className = "clock-digits";
        digits.setAttribute("role", "timer");
        digits.setAttribute("aria-labelledby", titleId);
        [["d", "unit_days"], ["h", "unit_hours"], ["m", "unit_minutes"], ["s", "unit_seconds"]].forEach(([u, key]) => {
          const cell = document.createElement("div");
          const num = document.createElement("strong");
          num.dataset.u = u;
          num.textContent = "0";            // counters.js pone el valor real
          const label = document.createElement("span");
          label.textContent = t(key);
          cell.append(num, label);
          digits.appendChild(cell);
        });
        clock.append(title, digits);
        body.appendChild(clock);
      }

      if (p.shot) {
        const shot = document.createElement("img");
        shot.className = "proj-shot";
        shot.src = p.shot.src;
        shot.alt = p.shot.alt[lang];
        shot.width = p.shot.w || 492;
        shot.height = p.shot.h || 489;
        if (p.shot.wide) shot.classList.add("wide");
        shot.loading = "lazy";
        body.appendChild(shot);
      }

      if (p.links) {
        const links = document.createElement("div");
        links.className = "proj-links";
        p.links.forEach((l) => {
          const a = document.createElement("a");
          a.className = "proj-link";
          a.href = l.url;
          a.target = "_blank";
          a.rel = "noopener noreferrer";
          a.textContent = t(l.key);
          links.appendChild(a);
        });
        body.appendChild(links);
      }

      row.append(meta, body);
      listEl.appendChild(row);
    });
  }

  // ----- Comandos de los bots -----
  function renderCmdTabs() {
    if (!cmdTabsEl) return;
    cmdTabsEl.replaceChildren();
    Object.keys(C.COMMANDS).forEach((id) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = C.COMMANDS[id].name;
      btn.setAttribute("aria-pressed", String(id === cmdBot));
      btn.addEventListener("click", () => {
        cmdBot = id;
        renderCmdTabs();
        renderCommands(true);
      });
      cmdTabsEl.appendChild(btn);
    });
  }

  function renderCommands(animate) {
    if (!cmdListEl) return;
    cmdListEl.replaceChildren();
    cmdListEl.classList.toggle("static", !animate);
    const bot = C.COMMANDS[cmdBot];
    if (cmdLegendEl) cmdLegendEl.textContent = t(bot.legend || "commands_legend");
    bot.items.forEach((it, i) => {
      const row = document.createElement("div");
      row.className = "cmd";
      row.style.setProperty("--i", i);
      const name = document.createElement("code");
      name.className = "cmd-name";
      name.textContent = it.cmd;
      if (it.args) {
        const args = document.createElement("span");
        args.className = "cmd-args";
        args.textContent = " " + it.args;
        name.appendChild(args);
      }
      const desc = document.createElement("p");
      desc.textContent = it.desc[lang];
      row.append(name, desc);
      cmdListEl.appendChild(row);
    });
    if (bot.more) {
      const more = document.createElement("p");
      more.className = "cmd-more";
      more.textContent = t("commands_more");
      cmdListEl.appendChild(more);
    }
  }

  // ----- Aplicar el idioma a toda la página -----
  function apply(animate) {
    document.documentElement.lang = lang;
    document.title = t("doc_title");
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-label]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nLabel)); });
    select.value = lang;
    renderSkills();
    renderFilters();
    renderProjects(animate);
    renderCmdTabs();
    renderCommands(animate);
    window.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
  }

  // Opciones del selector, cada idioma escrito en su propio idioma
  Object.keys(C.LANGS).forEach((code) => {
    const opt = document.createElement("option");
    opt.value = code;
    opt.textContent = C.LANGS[code];
    select.appendChild(opt);
  });
  select.addEventListener("change", () => {
    lang = select.value;
    save(lang);
    apply(false);
  });

  apply(true);
})();
