/*
  Textos de la web: idiomas, proyectos y habilidades.
*/
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.CONTENT = factory();
})(typeof self !== "undefined" ? self : this, function () {

  // Idiomas disponibles (cada uno escrito en su propio idioma)
  const LANGS = { es: "Español", en: "English", de: "Deutsch", it: "Italiano", fr: "Français", pt: "Português" };

  const CONTACT = {
    email: "hnryflorss@gmail.com",
    github: "https://github.com/hnryflors",
    instagram: "https://www.instagram.com/hnryorllana/"
  };

  // Enlace para invitar a Oryn a un servidor. Pégalo entre las comillas
  // (Discord Developer Portal → tu aplicación → OAuth2 → URL Generator).
  // Mientras esté vacío, el botón "Invitar" de Oryn no se muestra.
  const ORYN_INVITE = "https://discord.com/oauth2/authorize?client_id=1578510134194475090&permissions=8&integration_type=0&scope=bot+applications.commands";

  // Comandos de cada bot (la página los muestra en la sección "Comandos").
  // cmd y args no se traducen; desc se escribe una vez por idioma.
  // "more: true" añade la línea "…y más comandos".
  const COMMANDS = {
    tickr: {
      name: "Tickr",
      items: [
      {
        cmd: "/ayuda",
        desc: {
          es: "Muestra la lista de comandos y el enlace a mi portafolio.",
          en: "Shows the list of commands and a link to my portfolio.",
          de: "Zeigt die Liste der Befehle und einen Link zu meinem Portfolio.",
          it: "Mostra l’elenco dei comandi e il link al mio portfolio.",
          fr: "Affiche la liste des commandes et un lien vers mon portfolio.",
          pt: "Mostra a lista de comandos e o link do meu portfólio."
        }
      },
      {
        cmd: "/precio", args: "ticker",
        desc: {
          es: "Cotización actual, variación y rangos. Incluye botones para ver gráficos de 1D, 1M, 6M y 1A.",
          en: "Current quote, change and ranges. Includes buttons to view 1D, 1M, 6M and 1Y charts.",
          de: "Aktueller Kurs, Veränderung und Spannen. Mit Schaltflächen für Diagramme über 1 Tag, 1 Monat, 6 Monate und 1 Jahr.",
          it: "Quotazione attuale, variazione e intervalli. Include pulsanti per i grafici a 1G, 1M, 6M e 1A.",
          fr: "Cours actuel, variation et fourchettes. Avec des boutons pour afficher les graphiques sur 1 jour, 1 mois, 6 mois et 1 an.",
          pt: "Cotação atual, variação e faixas. Inclui botões para ver gráficos de 1D, 1M, 6M e 1A."
        }
      },
      {
        cmd: "/grafico", args: "ticker [periodo] [tipo]",
        desc: {
          es: "Gráfico de línea o de velas con volumen, de 1 día a 5 años.",
          en: "Line or candlestick chart with volume, from 1 day to 5 years.",
          de: "Linien- oder Kerzendiagramm mit Handelsvolumen, von 1 Tag bis 5 Jahre.",
          it: "Grafico a linea o a candele con volumi, da 1 giorno a 5 anni.",
          fr: "Graphique en courbes ou en chandeliers avec volumes, de 1 jour à 5 ans.",
          pt: "Gráfico de linha ou de velas com volume, de 1 dia a 5 anos."
        }
      },
      {
        cmd: "/comparar", args: "t1 t2 [t3] [periodo]",
        desc: {
          es: "Compara el rendimiento porcentual de 2 o 3 activos.",
          en: "Compares the percentage performance of 2 or 3 assets.",
          de: "Vergleicht die prozentuale Entwicklung von 2 oder 3 Werten.",
          it: "Confronta il rendimento percentuale di 2 o 3 titoli.",
          fr: "Compare la performance en pourcentage de 2 ou 3 actifs.",
          pt: "Compara o desempenho percentual de 2 ou 3 ativos."
        }
      },
      {
        cmd: "/buscar", args: "nombre",
        desc: {
          es: "Encuentra el ticker de una empresa por su nombre (por ejemplo, apple).",
          en: "Finds a company’s ticker by its name (for example, apple).",
          de: "Findet das Kürzel (Ticker) eines Unternehmens anhand seines Namens (zum Beispiel apple).",
          it: "Trova il ticker di un’azienda dal suo nome (per esempio, apple).",
          fr: "Trouve le ticker d’une entreprise à partir de son nom (par exemple, apple).",
          pt: "Encontra o ticker de uma empresa pelo nome (por exemplo, apple)."
        }
      },
      {
        cmd: "/mercado",
        desc: {
          es: "Resumen de índices, bitcoin, oro y petróleo.",
          en: "Summary of indices, bitcoin, gold and oil.",
          de: "Überblick über Indizes, Bitcoin, Gold und Öl.",
          it: "Riepilogo di indici, bitcoin, oro e petrolio.",
          fr: "Résumé des indices, du bitcoin, de l’or et du pétrole.",
          pt: "Resumo de índices, bitcoin, ouro e petróleo."
        }
      },
      {
        cmd: "/top",
        desc: {
          es: "Las acciones que más suben y más bajan hoy (mercado de EE. UU.).",
          en: "The stocks rising and falling the most today (US market).",
          de: "Die Aktien mit den größten Gewinnen und Verlusten heute (US-Markt).",
          it: "Le azioni che salgono e scendono di più oggi (mercato USA).",
          fr: "Les actions qui montent et baissent le plus aujourd’hui (marché américain).",
          pt: "As ações que mais sobem e mais caem hoje (mercado dos EUA)."
        }
      }
      ]
    },
    oryn: {
      name: "Oryn",
      more: true,
      legend: "commands_legend_oryn",
      items: [
      {
        cmd: "!ayuda",
        desc: {
          es: "Muestra la lista de comandos de Oryn.",
          en: "Shows Oryn’s list of commands.",
          de: "Zeigt die Liste der Befehle von Oryn.",
          it: "Mostra l’elenco dei comandi di Oryn.",
          fr: "Affiche la liste des commandes d’Oryn.",
          pt: "Mostra a lista de comandos do Oryn."
        }
      },
      {
        cmd: "!kick", args: "[usuario] [motivo]",
        desc: {
          es: "Expulsa a un miembro del servidor.",
          en: "Kicks a member out of the server.",
          de: "Wirft ein Mitglied aus dem Server.",
          it: "Espelle un membro dal server.",
          fr: "Expulse un membre du serveur.",
          pt: "Expulsa um membro do servidor."
        }
      },
      {
        cmd: "!ban", args: "[usuario] [motivo]",
        desc: {
          es: "Banea a un miembro del servidor.",
          en: "Bans a member from the server.",
          de: "Sperrt ein Mitglied vom Server.",
          it: "Banna un membro dal server.",
          fr: "Bannit un membre du serveur.",
          pt: "Bane um membro do servidor."
        }
      },
      {
        cmd: "!timeout", args: "[usuario] [tiempo] [motivo]",
        desc: {
          es: "Silencia a un miembro por un tiempo.",
          en: "Mutes a member for a set time.",
          de: "Schaltet ein Mitglied für eine bestimmte Zeit stumm.",
          it: "Silenzia un membro per un certo tempo.",
          fr: "Rend un membre muet pendant un certain temps.",
          pt: "Silencia um membro por um tempo."
        }
      },
      {
        cmd: "!warn", args: "[usuario] [motivo]",
        desc: {
          es: "Le pone una advertencia a un miembro. Queda en su historial y, al llegar a 3, se le silencia automáticamente.",
          en: "Gives a member a warning. It’s saved in their history and, at 3, they’re muted automatically.",
          de: "Verwarnt ein Mitglied. Die Verwarnung landet in seinem Verlauf, und bei 3 wird es automatisch stummgeschaltet.",
          it: "Dà un avvertimento a un membro. Resta nel suo storico e, al terzo, viene silenziato automaticamente.",
          fr: "Donne un avertissement à un membre. Il est conservé dans son historique et, au 3e, le membre est mis en sourdine automatiquement.",
          pt: "Dá uma advertência a um membro. Fica no histórico dele e, na 3ª, ele é silenciado automaticamente."
        }
      }
      ]
    }
  };

  const SKILLS = [
    { name: "HTML" },
    { name: "CSS" },
    { name: "JavaScript" },
    { name: "Python" },
    { name: "TypeScript", learning: true },
    { name: "Rust", learning: true }
  ];

  const UI = {
    es: {
      nav_estado: "Estado",
      estado_title: "Estado",
      estado_intro: "El estado en vivo de mis bots, Oryn y Tickr.",
      bot_role_oryn: "Bot de moderación",
      bot_role_tickr: "Bot de bolsa",
      bot_st_ONLINE: "En línea",
      bot_st_DEGRADED: "Degradado",
      bot_st_OFFLINE: "Fuera de línea",
      bot_st_MAINTENANCE: "Mantenimiento",
      bot_st_NO_DATA: "Sin datos",
      bot_st_LOADING: "Consultando…",
      bot_help_ONLINE: "Funciona con normalidad.",
      bot_help_DEGRADED: "Funciona, pero con problemas de conexión o lentitud.",
      bot_help_OFFLINE: "Sin señal: puede estar apagado o sin internet.",
      bot_help_MAINTENANCE: "En mantenimiento o reiniciándose. Vuelve pronto.",
      bot_help_NO_DATA: "No se pudo consultar el estado ahora mismo.",
      bot_last: "Última señal",
      bot_since: "Desde",
      bot_refresh: "Actualizar",
      bot_paused: "Actualización automática en pausa",
      doc_title: "Henry Flores – Portafolio",
      nav_projects: "Proyectos", nav_about: "Sobre mí", nav_game: "Juego", nav_contact: "Contacto",
      theme_to_dark: "Modo oscuro", theme_to_light: "Modo claro", lang_label: "Idioma",
      hero_tagline: "Mis proyectos, mi bot de Discord y un minijuego.",
      hero_lead: "Aprendo a crear páginas web claras, simples y fáciles de usar.",
      hero_cta: "Ver mis proyectos",
      filter_label: "Filtrar proyectos",
      cat_all: "Todos", cat_web: "Web", cat_bots: "Bots", cat_oss: "Código abierto",
      status_progress: "En desarrollo", status_planned: "Planeado", status_done: "Terminado",
      wins_title: "Lo logrado",
      learning: "aprendiendo",
      link_invite: "Invitar a tu servidor",
      nav_commands: "Comandos",
      commands_title: "Comandos",
      commands_intro: "Todo lo que pueden hacer mis bots. Tickr usa comandos slash (/) y Oryn usa el prefijo (!).",
      commands_legend: "Lo que va entre [corchetes] es opcional.",
      commands_legend_oryn: "Lo que va entre [corchetes] lo escribes tú, por ejemplo el usuario o el motivo.",
      commands_more: "…y más comandos de moderación.",
      cmd_tabs_label: "Elegir bot",
      mascot_hi: "¡Hola! Soy Oryn.",
      mascot_label: "Oryn, la mascota del bot de moderación",
      mascot_close: "Ocultar a Oryn",
      clock_tickr: "Tickr fue creado hace", clock_oryn: "Oryn fue creado hace",
      unit_days: "días", unit_hours: "horas", unit_minutes: "min", unit_seconds: "seg",
      about_p1: "Soy Henry Flores, tengo 17 años y soy salvadoreño y estadounidense. Estudio bachillerato y me apasiona la programación.",
      about_p2: "Programo en JavaScript, CSS y Python, y estoy aprendiendo TypeScript, Rust y otros lenguajes. Ya creé a Tickr, un bot de Discord para seguir la bolsa, y ahora me preparo para crear proyectos con bases de datos.",
      game_title: "Minijuego",
      game_intro: "Atrapa todos los bugs que puedas en 30 segundos. Cada vez aparecen más rápido.",
      game_score: "Puntos", game_time: "Tiempo", game_best: "Récord",
      game_start: "Empezar", game_again: "Jugar de nuevo", game_record_new: "¡Nuevo récord!",
      game_result: { one: "¡Tiempo! Atrapaste {n} bug.", other: "¡Tiempo! Atrapaste {n} bugs." }
    },
    en: {
      nav_estado: "Status",
      estado_title: "Status",
      estado_intro: "The live status of my bots, Oryn and Tickr.",
      bot_role_oryn: "Moderation bot",
      bot_role_tickr: "Stock market bot",
      bot_st_ONLINE: "Online",
      bot_st_DEGRADED: "Degraded",
      bot_st_OFFLINE: "Offline",
      bot_st_MAINTENANCE: "Maintenance",
      bot_st_NO_DATA: "No data",
      bot_st_LOADING: "Checking…",
      bot_help_ONLINE: "Working normally.",
      bot_help_DEGRADED: "Running, but with connection problems or slowness.",
      bot_help_OFFLINE: "No signal: it may be turned off or offline.",
      bot_help_MAINTENANCE: "Under maintenance or restarting. Back soon.",
      bot_help_NO_DATA: "Couldn’t check the status right now.",
      bot_last: "Last signal",
      bot_since: "Since",
      bot_refresh: "Refresh",
      bot_paused: "Auto-refresh paused",
      doc_title: "Henry Flores – Portfolio",
      nav_projects: "Projects", nav_about: "About me", nav_game: "Game", nav_contact: "Contact",
      theme_to_dark: "Dark mode", theme_to_light: "Light mode", lang_label: "Language",
      hero_tagline: "My projects, my Discord bot and a mini game.",
      hero_lead: "I’m learning to build websites that are clear, simple and easy to use.",
      hero_cta: "See my projects",
      filter_label: "Filter projects",
      cat_all: "All", cat_web: "Web", cat_bots: "Bots", cat_oss: "Open source",
      status_progress: "In progress", status_planned: "Planned", status_done: "Completed",
      wins_title: "What’s done so far",
      learning: "learning",
      link_invite: "Add to your server",
      nav_commands: "Commands",
      commands_title: "Commands",
      commands_intro: "Everything my bots can do. Tickr uses slash commands (/) and Oryn uses a prefix (!).",
      commands_legend: "Anything in [brackets] is optional.",
      commands_legend_oryn: "Whatever is in [brackets] is what you type, such as the user or the reason.",
      commands_more: "…and more moderation commands.",
      cmd_tabs_label: "Choose a bot",
      mascot_hi: "Hi! I’m Oryn.",
      mascot_label: "Oryn, the moderation bot’s mascot",
      mascot_close: "Hide Oryn",
      clock_tickr: "Tickr was created this long ago", clock_oryn: "Oryn was created this long ago",
      unit_days: "days", unit_hours: "hours", unit_minutes: "min", unit_seconds: "sec",
      about_p1: "I’m Henry Flores, I’m 17 years old, and I’m Salvadoran and American. I’m in high school and I’m passionate about programming.",
      about_p2: "I code in JavaScript, CSS and Python, and I’m learning TypeScript, Rust and other languages. I’ve already built Tickr, a Discord bot for following the stock market, and now I’m getting ready to build projects with databases.",
      game_title: "Mini game",
      game_intro: "Catch as many bugs as you can in 30 seconds. They show up faster and faster.",
      game_score: "Score", game_time: "Time", game_best: "Best",
      game_start: "Start", game_again: "Play again", game_record_new: "New record!",
      game_result: { one: "Time’s up! You caught {n} bug.", other: "Time’s up! You caught {n} bugs." }
    },
    de: {
      nav_estado: "Status",
      estado_title: "Status",
      estado_intro: "Der Live-Status meiner Bots Oryn und Tickr.",
      bot_role_oryn: "Moderations-Bot",
      bot_role_tickr: "Börsen-Bot",
      bot_st_ONLINE: "Online",
      bot_st_DEGRADED: "Eingeschränkt",
      bot_st_OFFLINE: "Offline",
      bot_st_MAINTENANCE: "Wartung",
      bot_st_NO_DATA: "Keine Daten",
      bot_st_LOADING: "Wird abgefragt…",
      bot_help_ONLINE: "Funktioniert normal.",
      bot_help_DEGRADED: "Läuft, aber mit Verbindungsproblemen oder Verzögerungen.",
      bot_help_OFFLINE: "Kein Signal: möglicherweise ausgeschaltet oder ohne Internet.",
      bot_help_MAINTENANCE: "In Wartung oder wird neu gestartet. Gleich wieder da.",
      bot_help_NO_DATA: "Der Status konnte gerade nicht abgerufen werden.",
      bot_last: "Letztes Signal",
      bot_since: "Seit",
      bot_refresh: "Aktualisieren",
      bot_paused: "Automatische Aktualisierung pausiert",
      doc_title: "Henry Flores – Portfolio",
      nav_projects: "Projekte", nav_about: "Über mich", nav_game: "Spiel", nav_contact: "Kontakt",
      theme_to_dark: "Dunkelmodus", theme_to_light: "Hellmodus", lang_label: "Sprache",
      hero_tagline: "Meine Projekte, mein Discord-Bot und ein Minispiel.",
      hero_lead: "Ich lerne, Websites zu entwickeln, die klar, einfach und leicht zu bedienen sind.",
      hero_cta: "Meine Projekte ansehen",
      filter_label: "Projekte filtern",
      cat_all: "Alle", cat_web: "Web", cat_bots: "Bots", cat_oss: "Open Source",
      status_progress: "In Arbeit", status_planned: "Geplant", status_done: "Abgeschlossen",
      wins_title: "Bisher erreicht",
      learning: "im Lernprozess",
      link_invite: "Zu deinem Server hinzufügen",
      nav_commands: "Befehle",
      commands_title: "Befehle",
      commands_intro: "Alles, was meine Bots können. Tickr nutzt Slash-Befehle (/), Oryn ein Präfix (!).",
      commands_legend: "Alles in [eckigen Klammern] ist optional.",
      commands_legend_oryn: "Was in [eckigen Klammern] steht, gibst du selbst ein, zum Beispiel den Nutzer oder den Grund.",
      commands_more: "…und weitere Moderationsbefehle.",
      cmd_tabs_label: "Bot auswählen",
      mascot_hi: "Hallo! Ich bin Oryn.",
      mascot_label: "Oryn, das Maskottchen des Moderations-Bots",
      mascot_close: "Oryn ausblenden",
      clock_tickr: "Seit der Erstellung von Tickr vergangen", clock_oryn: "Seit der Erstellung von Oryn vergangen",
      unit_days: "Tage", unit_hours: "Std.", unit_minutes: "Min.", unit_seconds: "Sek.",
      about_p1: "Ich bin Henry Flores, 17 Jahre alt, Salvadorianer und US-Amerikaner. Ich besuche die Oberstufe und programmiere mit Leidenschaft.",
      about_p2: "Ich programmiere in JavaScript, CSS und Python und lerne gerade TypeScript, Rust und weitere Sprachen. Mit Tickr, einem Discord-Bot zum Verfolgen der Börse, habe ich bereits ein Projekt umgesetzt, und jetzt bereite ich mich auf Projekte mit Datenbanken vor.",
      game_title: "Minispiel",
      game_intro: "Fange in 30 Sekunden so viele Bugs wie möglich. Sie tauchen immer schneller auf.",
      game_score: "Punkte", game_time: "Zeit", game_best: "Rekord",
      game_start: "Starten", game_again: "Nochmal spielen", game_record_new: "Neuer Rekord!",
      game_result: { one: "Zeit abgelaufen! Du hast {n} Bug gefangen.", other: "Zeit abgelaufen! Du hast {n} Bugs gefangen." }
    },
    it: {
      nav_estado: "Stato",
      estado_title: "Stato",
      estado_intro: "Lo stato in tempo reale dei miei bot, Oryn e Tickr.",
      bot_role_oryn: "Bot di moderazione",
      bot_role_tickr: "Bot per la borsa",
      bot_st_ONLINE: "Online",
      bot_st_DEGRADED: "Degradato",
      bot_st_OFFLINE: "Offline",
      bot_st_MAINTENANCE: "Manutenzione",
      bot_st_NO_DATA: "Nessun dato",
      bot_st_LOADING: "Controllo in corso…",
      bot_help_ONLINE: "Funziona normalmente.",
      bot_help_DEGRADED: "Funziona, ma con problemi di connessione o lentezza.",
      bot_help_OFFLINE: "Nessun segnale: potrebbe essere spento o senza internet.",
      bot_help_MAINTENANCE: "In manutenzione o in riavvio. Torna presto.",
      bot_help_NO_DATA: "Impossibile controllare lo stato in questo momento.",
      bot_last: "Ultimo segnale",
      bot_since: "Da",
      bot_refresh: "Aggiorna",
      bot_paused: "Aggiornamento automatico in pausa",
      doc_title: "Henry Flores – Portfolio",
      nav_projects: "Progetti", nav_about: "Chi sono", nav_game: "Gioco", nav_contact: "Contatti",
      theme_to_dark: "Modalità scura", theme_to_light: "Modalità chiara", lang_label: "Lingua",
      hero_tagline: "I miei progetti, il mio bot di Discord e un minigioco.",
      hero_lead: "Sto imparando a creare siti web chiari, semplici e facili da usare.",
      hero_cta: "Vedi i miei progetti",
      filter_label: "Filtra i progetti",
      cat_all: "Tutti", cat_web: "Web", cat_bots: "Bot", cat_oss: "Open source",
      status_progress: "In corso", status_planned: "Pianificato", status_done: "Completato",
      wins_title: "Fatto finora",
      learning: "in apprendimento",
      link_invite: "Aggiungi al tuo server",
      nav_commands: "Comandi",
      commands_title: "Comandi",
      commands_intro: "Tutto quello che sanno fare i miei bot. Tickr usa i comandi slash (/) e Oryn usa un prefisso (!).",
      commands_legend: "Ciò che è tra [parentesi quadre] è facoltativo.",
      commands_legend_oryn: "Ciò che è tra [parentesi quadre] lo scrivi tu, ad esempio l’utente o il motivo.",
      commands_more: "…e altri comandi di moderazione.",
      cmd_tabs_label: "Scegli un bot",
      mascot_hi: "Ciao! Sono Oryn.",
      mascot_label: "Oryn, la mascotte del bot di moderazione",
      mascot_close: "Nascondi Oryn",
      clock_tickr: "Tempo trascorso dalla creazione di Tickr", clock_oryn: "Tempo trascorso dalla creazione di Oryn",
      unit_days: "giorni", unit_hours: "ore", unit_minutes: "min", unit_seconds: "sec",
      about_p1: "Sono Henry Flores, ho 17 anni e sono salvadoregno e statunitense. Frequento le scuole superiori e sono appassionato di programmazione.",
      about_p2: "Programmo in JavaScript, CSS e Python e sto imparando TypeScript, Rust e altri linguaggi. Ho già realizzato Tickr, un bot di Discord per seguire la borsa, e ora mi preparo a creare progetti con database.",
      game_title: "Minigioco",
      game_intro: "Cattura più bug che puoi in 30 secondi. Compaiono sempre più velocemente.",
      game_score: "Punti", game_time: "Tempo", game_best: "Record",
      game_start: "Inizia", game_again: "Gioca ancora", game_record_new: "Nuovo record!",
      game_result: { one: "Tempo scaduto! Hai catturato {n} bug.", other: "Tempo scaduto! Hai catturato {n} bug." }
    },
    fr: {
      nav_estado: "État",
      estado_title: "État",
      estado_intro: "L’état en direct de mes bots, Oryn et Tickr.",
      bot_role_oryn: "Bot de modération",
      bot_role_tickr: "Bot boursier",
      bot_st_ONLINE: "En ligne",
      bot_st_DEGRADED: "Dégradé",
      bot_st_OFFLINE: "Hors ligne",
      bot_st_MAINTENANCE: "Maintenance",
      bot_st_NO_DATA: "Aucune donnée",
      bot_st_LOADING: "Vérification…",
      bot_help_ONLINE: "Fonctionne normalement.",
      bot_help_DEGRADED: "Fonctionne, mais avec des problèmes de connexion ou des lenteurs.",
      bot_help_OFFLINE: "Aucun signal : il est peut-être éteint ou sans internet.",
      bot_help_MAINTENANCE: "En maintenance ou en redémarrage. De retour bientôt.",
      bot_help_NO_DATA: "Impossible de vérifier l’état pour le moment.",
      bot_last: "Dernier signal",
      bot_since: "Depuis",
      bot_refresh: "Actualiser",
      bot_paused: "Actualisation automatique en pause",
      doc_title: "Henry Flores – Portfolio",
      nav_projects: "Projets", nav_about: "À propos", nav_game: "Jeu", nav_contact: "Contact",
      theme_to_dark: "Mode sombre", theme_to_light: "Mode clair", lang_label: "Langue",
      hero_tagline: "Mes projets, mon bot Discord et un mini-jeu.",
      hero_lead: "J’apprends à créer des sites web clairs, simples et faciles à utiliser.",
      hero_cta: "Voir mes projets",
      filter_label: "Filtrer les projets",
      cat_all: "Tous", cat_web: "Web", cat_bots: "Bots", cat_oss: "Open source",
      status_progress: "En cours", status_planned: "Prévu", status_done: "Terminé",
      wins_title: "Réalisé jusqu’ici",
      learning: "en apprentissage",
      link_invite: "Ajouter à ton serveur",
      nav_commands: "Commandes",
      commands_title: "Commandes",
      commands_intro: "Tout ce que mes bots savent faire. Tickr utilise des commandes slash (/) et Oryn un préfixe (!).",
      commands_legend: "Ce qui est entre [crochets] est facultatif.",
      commands_legend_oryn: "Ce qui est entre [crochets] est à saisir par toi, par exemple l’utilisateur ou le motif.",
      commands_more: "…et d’autres commandes de modération.",
      cmd_tabs_label: "Choisir un bot",
      mascot_hi: "Salut\u00a0! Je suis Oryn.",
      mascot_label: "Oryn, la mascotte du bot de modération",
      mascot_close: "Masquer Oryn",
      clock_tickr: "Tickr a été créé il y a", clock_oryn: "Oryn a été créé il y a",
      unit_days: "jours", unit_hours: "heures", unit_minutes: "min", unit_seconds: "s",
      about_p1: "Je suis Henry Flores, j’ai 17 ans et je suis salvadorien et américain. Je suis lycéen et passionné de programmation.",
      about_p2: "Je programme en JavaScript, en CSS et en Python, et j’apprends TypeScript, Rust et d’autres langages. J’ai déjà créé Tickr, un bot Discord pour suivre la bourse, et je me prépare maintenant à créer des projets avec des bases de données.",
      game_title: "Mini-jeu",
      game_intro: "Attrape un maximum de bugs en 30 secondes. Ils apparaissent de plus en plus vite.",
      game_score: "Score", game_time: "Temps", game_best: "Record",
      game_start: "Commencer", game_again: "Rejouer", game_record_new: "Nouveau record\u00a0!",
      game_result: { one: "Temps écoulé\u00a0! Tu as attrapé {n} bug.", other: "Temps écoulé\u00a0! Tu as attrapé {n} bugs." }
    },
    pt: {
      nav_estado: "Status",
      estado_title: "Status",
      estado_intro: "O status ao vivo dos meus bots, Oryn e Tickr.",
      bot_role_oryn: "Bot de moderação",
      bot_role_tickr: "Bot da bolsa",
      bot_st_ONLINE: "Online",
      bot_st_DEGRADED: "Degradado",
      bot_st_OFFLINE: "Offline",
      bot_st_MAINTENANCE: "Manutenção",
      bot_st_NO_DATA: "Sem dados",
      bot_st_LOADING: "Consultando…",
      bot_help_ONLINE: "Funcionando normalmente.",
      bot_help_DEGRADED: "Funcionando, mas com problemas de conexão ou lentidão.",
      bot_help_OFFLINE: "Sem sinal: pode estar desligado ou sem internet.",
      bot_help_MAINTENANCE: "Em manutenção ou reiniciando. Volta em breve.",
      bot_help_NO_DATA: "Não foi possível consultar o status agora.",
      bot_last: "Último sinal",
      bot_since: "Desde",
      bot_refresh: "Atualizar",
      bot_paused: "Atualização automática em pausa",
      doc_title: "Henry Flores – Portfólio",
      nav_projects: "Projetos", nav_about: "Sobre mim", nav_game: "Jogo", nav_contact: "Contato",
      theme_to_dark: "Modo escuro", theme_to_light: "Modo claro", lang_label: "Idioma",
      hero_tagline: "Meus projetos, meu bot do Discord e um minijogo.",
      hero_lead: "Estou aprendendo a criar sites claros, simples e fáceis de usar.",
      hero_cta: "Ver meus projetos",
      filter_label: "Filtrar projetos",
      cat_all: "Todos", cat_web: "Web", cat_bots: "Bots", cat_oss: "Código aberto",
      status_progress: "Em andamento", status_planned: "Planejado", status_done: "Concluído",
      wins_title: "Já concluído",
      learning: "aprendendo",
      link_invite: "Adicionar ao seu servidor",
      nav_commands: "Comandos",
      commands_title: "Comandos",
      commands_intro: "Tudo o que meus bots sabem fazer. O Tickr usa comandos slash (/) e o Oryn usa um prefixo (!).",
      commands_legend: "O que está entre [colchetes] é opcional.",
      commands_legend_oryn: "O que está entre [colchetes] é o que você escreve, como o usuário ou o motivo.",
      commands_more: "…e mais comandos de moderação.",
      cmd_tabs_label: "Escolher um bot",
      mascot_hi: "Olá! Eu sou o Oryn.",
      mascot_label: "Oryn, a mascote do bot de moderação",
      mascot_close: "Ocultar o Oryn",
      clock_tickr: "Tickr foi criado há", clock_oryn: "Oryn foi criado há",
      unit_days: "dias", unit_hours: "horas", unit_minutes: "min", unit_seconds: "seg",
      about_p1: "Sou Henry Flores, tenho 17 anos e sou salvadorenho e norte-americano. Estudo no ensino médio e sou apaixonado por programação.",
      about_p2: "Programo em JavaScript, CSS e Python e estou aprendendo TypeScript, Rust e outras linguagens. Já criei o Tickr, um bot do Discord para acompanhar a bolsa, e agora estou me preparando para criar projetos com bancos de dados.",
      game_title: "Minijogo",
      game_intro: "Pegue o máximo de bugs que conseguir em 30 segundos. Eles aparecem cada vez mais rápido.",
      game_score: "Pontos", game_time: "Tempo", game_best: "Recorde",
      game_start: "Começar", game_again: "Jogar novamente", game_record_new: "Novo recorde!",
      game_result: { one: "O tempo acabou! Você pegou {n} bug.", other: "O tempo acabou! Você pegou {n} bugs." }
    }
  };

  // cat: web | bots | oss      status: progress | planned | done
  const PROJECTS = [
    {
      id: "portfolio", year: "2026", cat: "web", status: "progress",
      name: {
        es: "Mi portafolio", en: "My portfolio", de: "Mein Portfolio",
        it: "Il mio portfolio", fr: "Mon portfolio", pt: "Meu portfólio"
      },
      desc: {
        es: "Esta misma página: la diseñé con HTML, CSS y JavaScript para presentar quién soy y lo que estoy aprendiendo.",
        en: "This very page: I built it with HTML, CSS and JavaScript to show who I am and what I’m learning.",
        de: "Genau diese Seite: Ich habe sie mit HTML, CSS und JavaScript gebaut, um zu zeigen, wer ich bin und was ich lerne.",
        it: "Questa stessa pagina: l’ho realizzata con HTML, CSS e JavaScript per mostrare chi sono e che cosa sto imparando.",
        fr: "Cette page même\u00a0: je l’ai créée avec HTML, CSS et JavaScript pour présenter qui je suis et ce que j’apprends.",
        pt: "Esta mesma página: eu a criei com HTML, CSS e JavaScript para mostrar quem sou e o que estou aprendendo."
      }
    },
    {
      id: "bot", year: "2026", cat: "bots", status: "progress", logo: "tickr.png",
      since: { at: "2026-12-04T03:16:50Z", key: "clock_tickr" },   // creado hace ~18 h al montar esto
      shot: {
        src: "tickr-ayuda.png",
        alt: {
          es: "Captura de Discord con la respuesta del comando /ayuda de Tickr: la lista de comandos y el botón Ver portafolio",
          en: "Discord screenshot of Tickr’s /ayuda command reply: the list of commands and the View portfolio button",
          de: "Discord-Screenshot der Antwort auf Tickrs Befehl /ayuda: die Befehlsliste und die Schaltfläche „Portfolio ansehen“",
          it: "Schermata di Discord con la risposta al comando /ayuda di Tickr: l’elenco dei comandi e il pulsante Vedi portfolio",
          fr: "Capture d’écran de Discord montrant la réponse à la commande /ayuda de Tickr : la liste des commandes et le bouton Voir le portfolio",
          pt: "Captura de tela do Discord com a resposta do comando /ayuda do Tickr: a lista de comandos e o botão Ver portfólio"
        }
      },
      links: [{ key: "link_invite", url: "https://discord.com/oauth2/authorize?client_id=1578180438617489538&permissions=8&integration_type=0&scope=bot+applications.commands" }],
      name: {
        es: "Tickr, bot de bolsa de valores", en: "Tickr, a stock market bot", de: "Tickr, ein Börsen-Bot",
        it: "Tickr, il bot per la borsa", fr: "Tickr, un bot de bourse", pt: "Tickr, um bot de bolsa de valores"
      },
      desc: {
        es: "Un bot de Discord para seguir la bolsa sin salir del servidor: muestra precios en vivo y gráficos de línea y de velas, y compara el rendimiento de varios activos. Lo programé en Python con discord.py y datos de Yahoo Finance; con él aprendo a trabajar con APIs, eventos y datos del mercado.",
        en: "A Discord bot for following the stock market without leaving the server: it shows live prices, line and candlestick charts, and compares the performance of several assets. I wrote it in Python with discord.py and Yahoo Finance data; it’s how I’m learning to work with APIs, events and market data.",
        de: "Ein Discord-Bot, mit dem man die Börse verfolgen kann, ohne den Server zu verlassen: Er zeigt aktuelle Kurse sowie Linien- und Kerzendiagramme und vergleicht die Entwicklung mehrerer Werte. Ich habe ihn in Python mit discord.py und Daten von Yahoo Finance programmiert; damit lerne ich, mit APIs, Ereignissen und Marktdaten zu arbeiten.",
        it: "Un bot di Discord per seguire la borsa senza uscire dal server: mostra prezzi in tempo reale, grafici a linea e a candele e confronta il rendimento di più titoli. L’ho programmato in Python con discord.py e dati di Yahoo Finance; con questo progetto imparo a lavorare con le API, gli eventi e i dati di mercato.",
        fr: "Un bot Discord pour suivre la bourse sans quitter le serveur\u00a0: il affiche les cours en direct, des graphiques en courbes et en chandeliers, et compare la performance de plusieurs actifs. Je l’ai programmé en Python avec discord.py et les données de Yahoo Finance\u00a0; il me permet d’apprendre à travailler avec les API, les événements et les données de marché.",
        pt: "Um bot do Discord para acompanhar a bolsa sem sair do servidor: mostra preços em tempo real, gráficos de linha e de velas e compara o desempenho de vários ativos. Eu o programei em Python com discord.py e dados do Yahoo Finance; com ele aprendo a trabalhar com APIs, eventos e dados de mercado."
      },
      wins: {
        es: [
          "7 comandos slash: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado y /top",
          "Gráficos de línea y de velas con volumen, desde 1 día hasta 5 años",
          "Comparación del rendimiento de 2 o 3 acciones, criptomonedas o ETFs",
          "Botones y menús interactivos en los mensajes"
        ],
        en: [
          "7 slash commands: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado and /top",
          "Line and candlestick charts with volume, from 1 day to 5 years",
          "Performance comparison of 2 or 3 stocks, cryptocurrencies or ETFs",
          "Interactive buttons and menus in the messages"
        ],
        de: [
          "7 Slash-Befehle: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado und /top",
          "Linien- und Kerzendiagramme mit Handelsvolumen, von 1 Tag bis 5 Jahre",
          "Vergleich der Entwicklung von 2 oder 3 Aktien, Kryptowährungen oder ETFs",
          "Interaktive Schaltflächen und Menüs in den Nachrichten"
        ],
        it: [
          "7 slash command: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado e /top",
          "Grafici a linea e a candele con volumi, da 1 giorno a 5 anni",
          "Confronto del rendimento di 2 o 3 azioni, criptovalute o ETF",
          "Pulsanti e menu interattivi nei messaggi"
        ],
        fr: [
          "7 commandes slash\u00a0: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado et /top",
          "Graphiques en courbes et en chandeliers avec volumes, de 1 jour à 5 ans",
          "Comparaison de la performance de 2 ou 3 actions, cryptomonnaies ou ETF",
          "Boutons et menus interactifs dans les messages"
        ],
        pt: [
          "7 comandos slash: /ayuda, /precio, /grafico, /comparar, /buscar, /mercado e /top",
          "Gráficos de linha e de velas com volume, de 1 dia a 5 anos",
          "Comparação do desempenho de 2 ou 3 ações, criptomoedas ou ETFs",
          "Botões e menus interativos nas mensagens"
        ]
      }
    },
    {
      id: "oryn", year: "2026", cat: "bots", status: "progress", logo: "oryn.png",
      since: { at: "2026-12-04T21:16:50Z", key: "clock_oryn" },   // creado en ese momento
      links: ORYN_INVITE ? [{ key: "link_invite", url: ORYN_INVITE }] : undefined,
      shot: {
        src: "oryn-banner.png", wide: true, w: 1400, h: 494,
        alt: {
          es: "Banner de Oryn: el robot mascota haciendo un saludo, junto al logo y la palabra “Moderación”, con estrellas y una luna",
          en: "Oryn banner: the robot mascot giving a salute, next to the logo and the word “Moderation”, with stars and a moon",
          de: "Oryn-Banner: das Roboter-Maskottchen salutiert neben dem Logo und dem Wort „Moderation“, mit Sternen und einem Mond",
          it: "Banner di Oryn: la mascotte robot che fa il saluto, accanto al logo e alla parola «Moderazione», con stelle e una luna",
          fr: "Bannière d’Oryn\u00a0: le robot mascotte faisant un salut, à côté du logo et du mot «\u00a0Modération\u00a0», avec des étoiles et une lune",
          pt: "Banner do Oryn: o robô mascote fazendo continência, ao lado do logo e da palavra “Moderação”, com estrelas e uma lua"
        }
      },
      name: {
        es: "Oryn, bot de moderación", en: "Oryn, a moderation bot", de: "Oryn, ein Moderations-Bot",
        it: "Oryn, il bot di moderazione", fr: "Oryn, un bot de modération", pt: "Oryn, um bot de moderação"
      },
      desc: {
        es: "Un bot de moderación para Discord: expulsa, banea y silencia a quien rompa las reglas, guarda el historial de advertencias de cada miembro y frena el spam y las palabras prohibidas por su cuenta. Lo programé en Python con discord.py y SQLite; con él aprendo sobre bases de datos, permisos y eventos de Discord. Su mascota, un pequeño robot, acompaña todos sus mensajes.",
        en: "A moderation bot for Discord: it kicks, bans and mutes rule-breakers, keeps each member’s warning history, and stops spam and banned words on its own. I wrote it in Python with discord.py and SQLite; it’s how I’m learning about databases, permissions and Discord events. Its mascot, a small robot, goes along with all of its messages.",
        de: "Ein Moderations-Bot für Discord: Er wirft Regelbrecher raus, sperrt oder stummschaltet sie, speichert den Verwarnungsverlauf jedes Mitglieds und stoppt Spam und verbotene Wörter von selbst. Ich habe ihn in Python mit discord.py und SQLite programmiert; damit lerne ich etwas über Datenbanken, Berechtigungen und Discord-Ereignisse. Sein Maskottchen, ein kleiner Roboter, begleitet alle seine Nachrichten.",
        it: "Un bot di moderazione per Discord: espelle, banna e silenzia chi infrange le regole, tiene lo storico degli avvertimenti di ogni membro e blocca da solo spam e parole vietate. L’ho programmato in Python con discord.py e SQLite; con questo progetto imparo database, permessi ed eventi di Discord. La sua mascotte, un piccolo robot, accompagna tutti i suoi messaggi.",
        fr: "Un bot de modération pour Discord\u00a0: il expulse, bannit et rend muets ceux qui enfreignent les règles, garde l’historique des avertissements de chaque membre et bloque de lui-même le spam et les mots interdits. Je l’ai programmé en Python avec discord.py et SQLite\u00a0; il me permet d’apprendre les bases de données, les permissions et les événements de Discord. Sa mascotte, un petit robot, accompagne tous ses messages.",
        pt: "Um bot de moderação para o Discord: expulsa, bane e silencia quem quebra as regras, guarda o histórico de advertências de cada membro e barra spam e palavras proibidas por conta própria. Eu o programei em Python com discord.py e SQLite; com ele aprendo sobre bancos de dados, permissões e eventos do Discord. Sua mascote, um pequeno robô, acompanha todas as suas mensagens."
      },
      wins: {
        es: [
          "Comandos de moderación con prefijo: !kick, !ban, !timeout, !warn y más",
          "Warns con historial guardado en SQLite y silencio automático al llegar a 3",
          "Filtro de palabras y anti-spam que actúan solos",
          "Registro de cada acción en un canal de logs, más bienvenidas y despedidas"
        ],
        en: [
          "Prefix moderation commands: !kick, !ban, !timeout, !warn and more",
          "Warnings with history stored in SQLite and an automatic mute at 3",
          "Word filter and anti-spam that act on their own",
          "Every action logged in a log channel, plus welcome and goodbye messages"
        ],
        de: [
          "Moderationsbefehle mit Präfix: !kick, !ban, !timeout, !warn und mehr",
          "Verwarnungen mit Verlauf in SQLite und automatischer Stummschaltung ab 3",
          "Wortfilter und Anti-Spam, die von selbst eingreifen",
          "Jede Aktion wird in einem Log-Kanal protokolliert, dazu Begrüßungs- und Abschiedsnachrichten"
        ],
        it: [
          "Comandi di moderazione con prefisso: !kick, !ban, !timeout, !warn e altri",
          "Avvertimenti con storico salvato in SQLite e silenziamento automatico al terzo",
          "Filtro parole e anti-spam che agiscono da soli",
          "Ogni azione registrata in un canale di log, più messaggi di benvenuto e addio"
        ],
        fr: [
          "Commandes de modération avec préfixe\u00a0: !kick, !ban, !timeout, !warn et d’autres",
          "Avertissements avec historique enregistré dans SQLite et mise en sourdine automatique au 3e",
          "Filtre de mots et anti-spam qui agissent seuls",
          "Chaque action consignée dans un salon de logs, avec des messages de bienvenue et d’au revoir"
        ],
        pt: [
          "Comandos de moderação com prefixo: !kick, !ban, !timeout, !warn e outros",
          "Advertências com histórico salvo em SQLite e silenciamento automático na 3ª",
          "Filtro de palavras e antispam que agem sozinhos",
          "Cada ação registrada em um canal de logs, além de mensagens de boas-vindas e despedida"
        ]
      }
    },
    {
      id: "business", year: "2028", cat: "web", status: "planned",
      name: {
        es: "Plataforma web para un negocio", en: "Web platform for a business", de: "Webplattform für ein Unternehmen",
        it: "Piattaforma web per un’attività", fr: "Plateforme web pour une entreprise", pt: "Plataforma web para um negócio"
      },
      desc: {
        es: "Desarrollaré una web completa para un negocio real, con servidor, base de datos y cuentas de usuario con inicio de sesión. Para lograrlo, dominaré TypeScript y empezaré a programar en Rust.",
        en: "I’ll build a complete website for a real business, with a server, a database and user accounts with login. To get there, I’ll master TypeScript and start programming in Rust.",
        de: "Ich werde eine vollständige Website für ein echtes Unternehmen entwickeln, mit Server, Datenbank und Benutzerkonten mit Login. Dafür werde ich TypeScript meistern und anfangen, in Rust zu programmieren.",
        it: "Svilupperò un sito web completo per un’attività reale, con server, database e account utente con accesso. Per riuscirci, padroneggerò TypeScript e comincerò a programmare in Rust.",
        fr: "Je développerai un site web complet pour une entreprise réelle, avec serveur, base de données et comptes utilisateurs avec connexion. Pour y parvenir, je maîtriserai TypeScript et je commencerai à programmer en Rust.",
        pt: "Vou desenvolver um site completo para um negócio real, com servidor, banco de dados e contas de usuário com login. Para isso, vou dominar o TypeScript e começar a programar em Rust."
      }
    },
    {
      id: "opensource", year: "2029", cat: "oss", status: "planned",
      name: {
        es: "Código abierto, webs y servidores", en: "Open source, websites and servers", de: "Open Source, Websites und Server",
        it: "Open source, siti web e server", fr: "Open source, sites web et serveurs", pt: "Código aberto, sites e servidores"
      },
      desc: {
        es: "Colaboraré en proyectos de código abierto junto a otros desarrolladores, y seguiré construyendo y publicando webs y servidores que otras personas puedan usar.",
        en: "I’ll contribute to open-source projects alongside other developers, and keep building and publishing websites and servers that other people can use.",
        de: "Ich werde gemeinsam mit anderen Entwicklern an Open-Source-Projekten mitarbeiten und weiterhin Websites und Server bauen und veröffentlichen, die andere Menschen nutzen können.",
        it: "Collaborerò a progetti open source insieme ad altri sviluppatori e continuerò a creare e pubblicare siti web e server che altre persone possano usare.",
        fr: "Je contribuerai à des projets open source aux côtés d’autres développeurs, et je continuerai à créer et à publier des sites web et des serveurs que d’autres personnes pourront utiliser.",
        pt: "Vou colaborar em projetos de código aberto junto com outros desenvolvedores e continuar criando e publicando sites e servidores que outras pessoas possam usar."
      }
    }
  ];

  return { LANGS, UI, PROJECTS, COMMANDS, SKILLS, CONTACT };
});
