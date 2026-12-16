(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const root = document.documentElement;

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };

  // Default Bahasa Indonesia; pilihan pengunjung diingat di localStorage.
  let lang = store.get("lang");
  if (!I18N[lang]) lang = "id";
  let filter = "all";

  const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.id[key] || key;
  const pick = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.id : v);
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
    $(".lang-label").textContent = lang === "id" ? "EN" : "ID";
    renderSkills();
    renderProjects();
    renderExperience();
    renderAwards();
    renderRepos();
    tickClock();
  }

  function toggleLang() {
    lang = lang === "id" ? "en" : "id";
    store.set("lang", lang);
    applyLang();
  }

  /* ---------- Tema ---------- */
  function toggleTheme() {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    store.set("theme", next);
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

  function sortedProjects() {
    return PROJECTS.slice().sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
  }

  function renderProjects() {
    const list = sortedProjects().filter(
      (p) => filter === "all" || p.category === filter || (filter === "python" && p.stack.includes("Python"))
    );
    const el = $("#project-list");
    if (!list.length) {
      el.innerHTML = `<li class="projects-empty">${esc(t("project.empty"))}</li>`;
      return;
    }
    el.innerHTML = list
      .map(
        (p) => `
      <li class="project">
        <button type="button" data-project="${esc(p.slug)}" aria-haspopup="dialog">
          <span class="project-year mono">${esc(p.year)}</span>
          <span class="project-title">${esc(p.title)}${p.featured ? `<span class="badge">${esc(t("project.featured"))}</span>` : ""}</span>
          <span class="project-arrow" aria-hidden="true">→</span>
          <span class="project-summary">${esc(pick(p.summary))}</span>
          <span class="project-stack mono">${p.stack.map(esc).join("<span aria-hidden='true'>·</span>")}</span>
        </button>
      </li>`
      )
      .join("");
    $("#stat-projects").textContent = PROJECTS.length;
  }

  function openProject(slug) {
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
      ${p.team ? `<p class="sheet-team">${esc(pick(p.team))}</p>` : ""}
      <ul class="points">${pick(p.points).map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      <div class="sheet-stack">${p.stack.map((s) => `<span>${esc(s)}</span>`).join("")}</div>
      <div class="sheet-actions">${links.join("")}</div>`;
    const dlg = $("#project-dialog");
    dlg.showModal();
    history.replaceState(null, "", "#project/" + slug);
  }

  function closeSheet() {
    const dlg = $("#project-dialog");
    if (dlg.open) dlg.close();
  }

  function renderExperience() {
    $("#experience-list").innerHTML = EXPERIENCE.map(
      (e) => `
      <li>
        <span class="tl-period mono">${esc(pick(e.period))}</span>
        <div>
          <p class="tl-role">${esc(e.place)} <span>· ${esc(pick(e.role))}</span></p>
          ${e.desc && pick(e.desc) ? `<p class="tl-desc">${esc(pick(e.desc))}</p>` : ""}
        </div>
      </li>`
    ).join("");
  }

  function renderAwards() {
    const icon =
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M9 20h6"/></svg>';
    $("#award-list").innerHTML = AWARDS.map(
      (a) => `
      <li>
        <span class="award-icon">${icon}</span>
        <div>
          <p class="award-title">${esc(pick(a.title))}</p>
          <p class="award-level">${esc(pick(a.level))}</p>
        </div>
      </li>`
    ).join("");
  }

  /* ---------- Repo live dari GitHub ---------- */
  const LANG_COLORS = { Python: "#3572A5", JavaScript: "#d9c34a", HTML: "#d4664a", CSS: "#6b5b95", Java: "#b07219" };
  let repos = null;
  let repoError = false;

  function timeAgo(iso) {
    const diff = (Date.now() - new Date(iso).getTime()) / 1000;
    const rtf = new Intl.RelativeTimeFormat(lang, { numeric: "auto" });
    const units = [["year", 31536000], ["month", 2592000], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [u, s] of units) if (diff >= s) return rtf.format(-Math.floor(diff / s), u);
    return rtf.format(0, "minute");
  }

  function renderRepos() {
    const el = $("#repo-list");
    if (repoError) {
      el.innerHTML = `<li class="muted">${esc(t("activity.error"))}</li>`;
      return;
    }
    if (!repos) {
      el.innerHTML = '<li class="repo-skel"></li>'.repeat(4);
      return;
    }
    el.innerHTML = repos
      .map(
        (r) => `
      <li><a class="repo" href="${esc(r.html_url)}" target="_blank" rel="noopener">
        <span class="repo-name">${esc(r.name.replace(/_/g, " "))}</span>
        <span class="repo-desc">${esc(r.description || "")}</span>
        <span class="repo-meta mono">
          ${r.language ? `<span><i class="lang-dot" style="background:${LANG_COLORS[r.language] || "var(--muted)"}"></i>${esc(r.language)}</span>` : ""}
          <span>${esc(t("activity.updated"))} ${esc(timeAgo(r.pushed_at))}</span>
        </span>
      </a></li>`
      )
      .join("");
  }

  async function loadGitHub() {
    const user = PROFILE.github;
    const cacheKey = "gh-cache-v1";
    try {
      const cached = JSON.parse(sessionStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.at < 10 * 60 * 1000) return useGitHub(cached.data);
    } catch (e) {}

    try {
      const [u, r] = await Promise.all([
        fetch(`https://api.github.com/users/${user}`).then((x) => (x.ok ? x.json() : Promise.reject(x.status))),
        fetch(`https://api.github.com/users/${user}/repos?sort=pushed&per_page=30`).then((x) =>
          x.ok ? x.json() : Promise.reject(x.status)
        ),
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
    const el = $("#clock");
    if (!el) return;
    const fmt = new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
      hour: "2-digit", minute: "2-digit", timeZone: PROFILE.timezone,
    });
    el.textContent = fmt.format(new Date()) + " WITA";
  }

  /* ---------- Toast ---------- */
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

  /* ---------- Menu mobile ---------- */
  function toggleMenu(force) {
    const nav = $("#nav");
    const btn = $('[data-action="menu"]');
    const open = typeof force === "boolean" ? force : !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
  }

  /* ---------- Command palette ---------- */
  const sections = ["about", "skills", "projects", "activity", "experience", "awards", "contact"];
  let paletteItems = [];
  let paletteIndex = 0;

  function buildCommands() {
    const go = sections.map((id) => ({
      label: `${t("palette.go")} ${t(id + ".label")}`,
      hint: "#" + id,
      run: () => document.getElementById(id).scrollIntoView(),
    }));
    const projects = PROJECTS.map((p) => ({
      label: p.title,
      hint: t("projects.label").toLowerCase(),
      run: () => openProject(p.slug),
    }));
    return [
      ...go,
      { label: t("palette.theme"), hint: "theme", run: toggleTheme },
      { label: t("palette.lang"), hint: "lang", run: toggleLang },
      { label: t("palette.copy"), hint: "email", run: copyEmail },
      { label: t("palette.github"), hint: "github", run: () => window.open("https://github.com/" + PROFILE.github, "_blank", "noopener") },
      { label: t("palette.instagram"), hint: "instagram", run: () => window.open("https://instagram.com/" + PROFILE.instagram, "_blank", "noopener") },
      { label: t("palette.links"), hint: "links", run: () => (location.href = "links.html") },
      ...projects,
    ];
  }

  function renderPalette() {
    const q = $("#palette-input").value.trim().toLowerCase();
    paletteItems = buildCommands().filter((c) => !q || (c.label + " " + c.hint).toLowerCase().includes(q));
    paletteIndex = Math.min(paletteIndex, Math.max(paletteItems.length - 1, 0));
    const list = $("#palette-list");
    if (!paletteItems.length) {
      list.innerHTML = `<li class="none">${esc(t("palette.none"))}</li>`;
      return;
    }
    list.innerHTML = paletteItems
      .map(
        (c, i) =>
          `<li role="option" data-i="${i}" aria-selected="${i === paletteIndex}"><span>${esc(c.label)}</span><small>${esc(c.hint)}</small></li>`
      )
      .join("");
    const sel = list.querySelector('[aria-selected="true"]');
    if (sel) sel.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    const dlg = $("#palette");
    if (dlg.open) return;
    closeSheet();
    toggleMenu(false);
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

  /* ---------- Navigasi aktif saat scroll ---------- */
  function watchSections() {
    const links = $$(".nav a");
    const map = { about: "about", skills: "about", projects: "projects", activity: "projects", experience: "experience", awards: "experience", contact: "contact" };
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const target = "#" + map[en.target.id];
          links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === target));
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((id) => io.observe(document.getElementById(id)));

    const hero = $(".hero");
    new IntersectionObserver(([en]) => {
      if (en.isIntersecting) links.forEach((a) => a.classList.remove("active"));
    }, { rootMargin: "-45% 0px -50% 0px" }).observe(hero);
  }

  function watchReveal() {
    const els = $$(".section .grid > *:not(.label)");
    if (!("IntersectionObserver" in window)) return;
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  /* ---------- Event ---------- */
  document.addEventListener("click", (e) => {
    const action = e.target.closest("[data-action]");
    if (action) {
      const a = action.dataset.action;
      if (a === "theme") toggleTheme();
      else if (a === "lang") toggleLang();
      else if (a === "palette") openPalette();
      else if (a === "menu") toggleMenu();
      else if (a === "copy-email") copyEmail();
      else if (a === "close-sheet") closeSheet();
      return;
    }
    const proj = e.target.closest("[data-project]");
    if (proj) return openProject(proj.dataset.project);

    const chip = e.target.closest("[data-filter]");
    if (chip) {
      filter = chip.dataset.filter;
      $$("[data-filter]").forEach((c) => c.setAttribute("aria-selected", String(c === chip)));
      renderProjects();
      return;
    }

    const opt = e.target.closest("#palette-list [data-i]");
    if (opt) return runPalette(Number(opt.dataset.i));

    if (e.target.closest(".nav a")) toggleMenu(false);

    // klik di luar kotak dialog = tutup
    if (e.target.matches("dialog")) e.target.close();
  });

  $("#project-dialog").addEventListener("close", () => {
    if (location.hash.startsWith("#project/")) history.replaceState(null, "", location.pathname + location.search);
  });

  $("#palette-input").addEventListener("input", () => { paletteIndex = 0; renderPalette(); });
  $("#palette-input").addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); paletteIndex = (paletteIndex + 1) % Math.max(paletteItems.length, 1); renderPalette(); }
    else if (e.key === "ArrowUp") { e.preventDefault(); paletteIndex = (paletteIndex - 1 + paletteItems.length) % Math.max(paletteItems.length, 1); renderPalette(); }
    else if (e.key === "Enter") { e.preventDefault(); runPalette(paletteIndex); }
  });

  document.addEventListener("keydown", (e) => {
    const typing = /input|textarea/i.test(document.activeElement?.tagName || "");
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); }
    else if (e.key === "/" && !typing) { e.preventDefault(); openPalette(); }
  });

  $("#contact-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const name = String(data.get("name") || "").trim();
    const msg = String(data.get("message") || "").trim();
    const body = `${msg}\n\n— ${name}`;
    location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(t("form.subject"))}&body=${encodeURIComponent(body)}`;
  });

  const topbar = $(".topbar");
  const onScroll = () => topbar.classList.toggle("scrolled", window.scrollY > 8);
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Mulai ---------- */
  $("#year").textContent = new Date().getFullYear();
  applyLang();
  onScroll();
  watchSections();
  watchReveal();
  loadGitHub();
  setInterval(tickClock, 15000);

  const m = location.hash.match(/^#project\/(.+)$/);
  if (m) openProject(m[1]);
})();
