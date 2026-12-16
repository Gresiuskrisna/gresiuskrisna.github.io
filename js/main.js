(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const root = document.documentElement;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  // Default English; pilihan pengunjung diingat.
  let lang = store.get("lang");
  if (!I18N[lang]) lang = "en";
  let filter = "all";
  let view = "home";

  const VIEWS = ["home", "projects", "about", "contact"];
  const NAV_KEY = { home: "nav.home", projects: "nav.projects", about: "nav.about", contact: "nav.contact" };

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.en : v);
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- Bahasa ---------- */
  function applyLang() {
    root.lang = lang;
    $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$("[data-i18n-attr]").forEach((el) => {
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        el.setAttribute(attr, t(key));
      });
    });
    $(".lang-label").textContent = lang === "en" ? "ID" : "EN";
    renderSkills();
    renderFeatured();
    renderProjects();
    renderRepos();
    tickClock();
    setTitle();
  }

  function toggleLang() {
    lang = lang === "id" ? "en" : "id";
    store.set("lang", lang);
    applyLang();
  }

  function toggleTheme() {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("theme", next);
  }

  /* ---------- Pindah halaman (tab) ---------- */
  function showView(name, { push = true } = {}) {
    if (!VIEWS.includes(name)) name = "home";
    const changed = name !== view;
    view = name;
    $$("[data-view]").forEach((el) => {
      const on = el.dataset.view === name;
      el.hidden = !on;
      if (on && changed) {
        el.classList.remove("enter");
        void el.offsetWidth; // restart animasi
        el.classList.add("enter");
      }
    });
    $$("[data-view-link]").forEach((a) => {
      if (a.classList.contains("brand")) return;
      if (a.dataset.viewLink === name) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    if (push && location.hash !== "#" + name) history.pushState(null, "", name === "home" ? location.pathname : "#" + name);
    if (changed) window.scrollTo(0, 0);
    setTitle();
  }

  function setTitle() {
    document.title = view === "home" ? PROFILE.name : `${t(NAV_KEY[view])} — ${PROFILE.name}`;
  }

  function readHash() {
    const h = location.hash.replace(/^#/, "");
    const m = h.match(/^project\/(.+)$/);
    if (m) {
      showView("projects", { push: false });
      openProject(m[1], { push: false });
      return;
    }
    closeSheet();
    showView(h || "home", { push: false });
  }

  /* ---------- Render konten ---------- */
  function renderSkills() {
    $("#skills-list").innerHTML = SKILLS.map((g) => {
      const items = Array.isArray(g.items) ? g.items : pick(g.items);
      return `<div class="skill-group"><h3>${esc(pick(g.group))}</h3><ul>${items
        .map((i) => `<li>${esc(i)}</li>`)
        .join("")}</ul></div>`;
    }).join("");
  }

  // Ikon orang untuk anggota tim. Lingkaran terakhir (berwarna) = aku.
  const PERSON = '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.6"/><path d="M5.5 19.5c.9-3.3 3.5-5 6.5-5s5.6 1.7 6.5 5"/></svg>';
  const avatars = (n, cls = "") =>
    `<span class="avatars ${cls}" aria-hidden="true">${Array.from({ length: n }, (_, i) =>
      `<span class="avatar${i === n - 1 ? " avatar-me" : ""}">${PERSON}</span>`).join("")}</span>`;
  const teamSize = (p) => t("project.teamSize").replace("{n}", p.team.size);

  // Info project tim. compact = versi ringkas untuk beranda.
  function teamBlock(p, compact) {
    if (compact) {
      return `
      <span class="team team-compact">
        ${avatars(p.team.size)}
        <span class="team-text"><b>${esc(teamSize(p))}</b>, ${esc(t("project.teamNote"))}</span>
      </span>`;
    }
    return `
      <span class="team team-full">
        ${avatars(p.team.size, "avatars-lg")}
        <span class="team-size">${esc(teamSize(p))}</span>
        <span class="team-note">${esc(t("project.teamNote"))}</span>
      </span>`;
  }

  // mode "wide" = halaman Projects (project tim jadi kartu besar selebar baris)
  // mode "home" = beranda (lebih ringkas)
  function card(p, mode) {
    const wide = mode === "wide";
    const home = mode === "home";
    const badge = p.team
      ? `<span class="badge badge-team">${esc(t("project.team"))}</span>`
      : p.featured ? `<span class="badge">${esc(t("project.featured"))}</span>` : "";
    return `
      <li class="${p.team && wide ? "wide" : ""}">
        <button class="card${p.team ? " card-team" : ""}" type="button" data-project="${esc(p.slug)}" aria-haspopup="dialog">
          <span class="card-main">
            <span class="card-top mono">
              <span>${esc(p.year)} · ${esc(t("filter." + p.category))}</span>
              ${badge}
            </span>
            <span class="card-title">${esc(p.title)}</span>
            <span class="card-summary">${esc(pick(p.summary))}</span>
            ${home ? "" : `<span class="card-stack mono">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</span>`}
          </span>
          ${p.team ? teamBlock(p, home) : ""}
        </button>
      </li>`;
  }

  // Project tim paling atas, lalu unggulan, lalu sisanya.
  const rank = (p) => (p.team ? 2 : 0) + (p.featured ? 1 : 0);
  function sortedProjects() {
    return PROJECTS.slice().sort((a, b) => rank(b) - rank(a));
  }

  function renderFeatured() {
    $("#featured-list").innerHTML = sortedProjects().filter((p) => p.featured).slice(0, 3).map((p) => card(p, "home")).join("");
  }

  function renderProjects() {
    const list = sortedProjects().filter(
      (p) => filter === "all" || p.category === filter || (filter === "python" && p.stack.includes("Python"))
    );
    $("#project-list").innerHTML = list.length
      ? list.map((p) => card(p, "wide")).join("")
      : `<li class="cards-empty">${esc(t("project.empty"))}</li>`;
    $("#stat-projects").textContent = PROJECTS.length;
  }

  function openProject(slug, { push = true } = {}) {
    const p = PROJECTS.find((x) => x.slug === slug);
    if (!p) return;
    const links = [
      p.repo && `<a class="btn btn-solid" href="${esc(p.repo)}" target="_blank" rel="noopener">${esc(t("project.repo"))} ↗</a>`,
      p.download && `<a class="btn" href="${esc(p.download)}" target="_blank" rel="noopener">${esc(t("project.download"))} ↗</a>`,
      ...(p.extraLinks || []).map(
        (l) => `<a class="btn" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(pick(l.label))} ↗</a>`
      ),
    ].filter(Boolean);

    $("#sheet-body").innerHTML = `
      <div class="sheet-head">
        <div>
          <p class="mono muted" style="margin:0">${esc(p.year)} · ${esc(t("filter." + p.category))}</p>
          <h3 id="sheet-title">${esc(p.title)}</h3>
        </div>
        <button class="sheet-close" type="button" data-action="close-sheet" aria-label="${esc(t("project.close"))}">×</button>
      </div>
      <p class="sheet-summary">${esc(pick(p.summary))}</p>
      ${p.team ? `
      <div class="sheet-team">
        ${avatars(p.team.size, "avatars-lg")}
        <p><b>${esc(teamSize(p))}</b><span>${esc(t("project.teamNote"))}</span></p>
      </div>` : ""}
      <ul class="points">${pick(p.points).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="sheet-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      <div class="sheet-actions">${links.join("")}</div>`;
    const dlg = $("#project-dialog");
    if (!dlg.open) dlg.showModal();
    if (push) history.replaceState(null, "", "#project/" + slug);
  }

  function closeSheet() {
    const dlg = $("#project-dialog");
    if (dlg.open) dlg.close();
  }

  /* ---------- Repo live dari GitHub ---------- */
  const LANG_COLORS = { Python: "#3572A5", JavaScript: "#d9c34a", HTML: "#d4664a", CSS: "#6b5b95", Java: "#b07219" };
  let repos = null;
  let repoError = false;
  let repoRequested = false;

  function timeAgo(iso) {
    const diff = (Date.now() - new Date(iso).getTime()) / 1000;
    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
    const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [u, s] of units) if (diff >= s) return rtf.format(-Math.floor(diff / s), u);
    return rtf.format(0, "minute");
  }

  function renderRepos() {
    const el = $("#repo-list");
    if (repoError) { el.innerHTML = `<li class="muted">${esc(t("activity.error"))}</li>`; return; }
    if (!repos) { el.innerHTML = '<li class="repo-skel"></li>'.repeat(4); return; }
    el.innerHTML = repos
      .map(
        (r) => `
      <li><a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <span class="repo-name">${esc(r.name.replace(/_/g, " "))}</span>
        <span class="repo-desc">${esc(r.description || "")}</span>
        <span class="repo-meta mono">
          ${r.language ? `<span><i class="lang-dot" style="background:${LANG_COLORS[r.language] || "var(--muted)"}"></i>${esc(r.language)}</span>` : ""}
          <span>${esc(timeAgo(r.pushed_at))}</span>
        </span>
      </a></li>`
      )
      .join("");
  }

  async function loadGitHub() {
    if (repoRequested) return;
    repoRequested = true;
    const user = PROFILE.github;
    const cacheKey = "gh-cache-v2";
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.at < 10 * 60 * 1000) return useGitHub(cached.data);
    } catch (e) {}

    try {
      const get = (url) => fetch(url).then((x) => (x.ok ? x.json() : Promise.reject(x.status)));
      const [u, r] = await Promise.all([
        get(`https://api.github.com/users/${user}`),
        get(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=30`),
      ]);
      const data = { user: u, repos: r };
      try { sessionStorage.setItem(cacheKey, JSON.stringify({ at: Date.now(), data })); } catch (e) {}
      useGitHub(data);
    } catch (e) {
      repoError = true;
      renderRepos();
    }
  }

  function useGitHub({ user, repos: list }) {
    if (user && typeof user.public_repos === "number") $("#stat-repos").textContent = user.public_repos;
    if (user && user.created_at) $("#stat-since").textContent = new Date(user.created_at).getFullYear();
    const hidden = new Set([...(PROFILE.hideRepos || []), `${PROFILE.github}.github.io`].map((n) => n.toLowerCase()));
    repos = (list || []).filter((r) => !r.fork && r.size > 0 && !hidden.has(r.name.toLowerCase())).slice(0, 6);
    renderRepos();
  }

  /* ---------- Jam Samarinda ---------- */
  function tickClock() {
    const fmt = new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
      hour: "2-digit", minute: "2-digit", timeZone: PROFILE.timezone,
    });
    $("#clock").textContent = fmt.format(new Date()) + " WITA";
  }

  /* ---------- Toast & salin email ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 1800);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch (e) {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    toast(t("contact.copied"));
  }

  /* ---------- Segment di halaman Project ---------- */
  function showSegment(name) {
    $$("[data-seg]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.seg === name)));
    $$("[data-seg-panel]").forEach((p) => { p.hidden = p.dataset.segPanel !== name; });
    if (name === "activity") loadGitHub();
  }

  /* ---------- Command palette ---------- */
  let paletteItems = [];
  let paletteIndex = 0;

  function buildCommands() {
    return [
      ...VIEWS.map((v) => ({ label: `${t("palette.go")} ${t(NAV_KEY[v])}`, hint: "#" + v, run: () => showView(v) })),
      { label: t("palette.theme"), hint: "theme", run: toggleTheme },
      { label: t("palette.lang"), hint: "lang", run: toggleLang },
      { label: t("palette.copy"), hint: "email", run: copyEmail },
      { label: t("palette.github"), hint: "github", run: () => window.open("https://github.com/" + PROFILE.github, "_blank", "noopener") },
      { label: t("palette.instagram"), hint: "instagram", run: () => window.open("https://instagram.com/" + PROFILE.instagram, "_blank", "noopener") },
      { label: t("palette.links"), hint: "links", run: () => (location.href = "links.html") },
      ...PROJECTS.map((p) => ({
        label: p.title,
        hint: t("nav.projects").toLowerCase(),
        run: () => { showView("projects"); openProject(p.slug); },
      })),
    ];
  }

  function renderPalette() {
    const q = $("#palette-input").value.trim().toLowerCase();
    paletteItems = buildCommands().filter((c) => !q || (c.label + " " + c.hint).toLowerCase().includes(q));
    paletteIndex = Math.min(paletteIndex, Math.max(paletteItems.length - 1, 0));
    const list = $("#palette-list");
    if (!paletteItems.length) { list.innerHTML = `<li class="none">${esc(t("palette.none"))}</li>`; return; }
    list.innerHTML = paletteItems
      .map((c, i) => `<li role="option" data-i="${i}" aria-selected="${i === paletteIndex}"><span>${esc(c.label)}</span><small>${esc(c.hint)}</small></li>`)
      .join("");
    const sel = list.querySelector('[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    const dlg = $("#palette");
    if (dlg.open) return;
    closeSheet();
    $("#palette-input").value = "";
    paletteIndex = 0;
    renderPalette();
    dlg.showModal();
    $("#palette-input").focus();
  }

  function runPalette(i) {
    const cmd = paletteItems[i];
    if (!cmd) return;
    $("#palette").close();
    cmd.run();
  }

  /* ---------- Event ---------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest("[data-view-link]");
    if (link && !e.metaKey && !e.ctrlKey) {
      e.preventDefault();
      showView(link.dataset.viewLink);
      return;
    }

    const action = e.target.closest("[data-action]");
    if (action) {
      const a = action.dataset.action;
      if (a === "theme") toggleTheme();
      else if (a === "lang") toggleLang();
      else if (a === "palette") openPalette();
      else if (a === "copy-email") copyEmail();
      else if (a === "close-sheet") closeSheet();
      return;
    }

    const proj = e.target.closest("[data-project]");
    if (proj) return openProject(proj.dataset.project);

    const seg = e.target.closest("[data-seg]");
    if (seg) return showSegment(seg.dataset.seg);

    const chip = e.target.closest("[data-filter]");
    if (chip) {
      filter = chip.dataset.filter;
      $$("[data-filter]").forEach((c) => c.setAttribute("aria-pressed", String(c === chip)));
      renderProjects();
      return;
    }

    const opt = e.target.closest("#palette-list [data-i]");
    if (opt) return runPalette(Number(opt.dataset.i));

    // klik di luar kotak dialog = tutup
    if (e.target.matches("dialog")) e.target.close();
  });

  $("#project-dialog").addEventListener("close", () => {
    if (location.hash.startsWith("#project/")) history.replaceState(null, "", view === "home" ? location.pathname : "#" + view);
  });

  window.addEventListener("popstate", readHash);

  $("#palette-input").addEventListener("input", () => { paletteIndex = 0; renderPalette(); });
  $("#palette-input").addEventListener("keydown", (e) => {
    const n = Math.max(paletteItems.length, 1);
    if (e.key === "ArrowDown") { e.preventDefault(); paletteIndex = (paletteIndex + 1) % n; renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); paletteIndex = (paletteIndex - 1 + n) % n; renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(paletteIndex); }
  });

  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea/i.test(document.activeElement?.tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); return; }
    if (typing || e.ctrlKey || e.metaKey || e.altKey || document.querySelector("dialog[open]")) return;
    if (e.key === "/") { e.preventDefault(); openPalette(); }
    else if (["1", "2", "3", "4"].includes(e.key)) showView(VIEWS[Number(e.key) - 1]);
  });

  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = String(data.get("name") || "").trim();
    const msg = String(data.get("message") || "").trim();
    location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(t("form.subject"))}&body=${encodeURIComponent(`${msg}\n\n- ${name}`)}`;
  });

  /* ---------- Mulai ---------- */
  $("#year").textContent = new Date().getFullYear();
  applyLang();
  readHash();
  loadGitHub(); // buat angka statistik di beranda
  setInterval(tickClock, 15000);
})();
