/* Renders the site from window.SITE (content.js).
   Security model:
   - Everything is HTML-escaped by default (esc).
   - Fields meant to hold light formatting (bio, news, descriptions) go through
     an allowlist sanitizer (rich): only b/i/u/em/strong/br/code/sup/sub/a survive,
     every attribute is dropped except a safe href.
   - Every URL passes safeUrl: only http(s), mailto, same-site paths and #anchors.
   - No inline styles or handlers, so the page runs under a strict CSP
     (script-src 'self'; style-src 'self'). */
(function () {
  "use strict";
  const S = window.SITE;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const has = (a) => Array.isArray(a) && a.length > 0;

  if (!S || !S.profile) {
    document.getElementById("sections").textContent = "Content failed to load.";
    return;
  }

  /* ---------- security helpers ---------- */
  const esc = (s) => String(s ?? "").replace(/[&<>"'`]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;", "`": "&#96;" }[c]));

  const safeUrl = (u) => {
    const s = String(u ?? "").trim();
    if (!s) return "";
    if (s.startsWith("#")) return s;
    if (/^[a-z][a-z0-9+.-]*:/i.test(s)) {           // has a scheme
      try {
        const url = new URL(s);
        return ["http:", "https:", "mailto:"].includes(url.protocol) ? url.href : "";
      } catch { return ""; }
    }
    if (s.startsWith("//")) return "";               // protocol-relative: refuse
    return s;                                        // relative same-site path
  };
  const isExternal = (u) => /^https?:/i.test(u);
  const linkAttrs = (u) => {
    const href = safeUrl(u);
    return `href="${esc(href || "#")}"` + (isExternal(href) ? ` target="_blank" rel="noopener noreferrer"` : "");
  };

  const ALLOWED = new Set(["B", "I", "U", "EM", "STRONG", "BR", "CODE", "SUP", "SUB", "A"]);
  const rich = (html) => {
    const doc = new DOMParser().parseFromString(`<body>${String(html ?? "")}</body>`, "text/html"); // inert: no scripts run
    const clean = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) return;                          // text
        if (n.nodeType !== 1 || !ALLOWED.has(n.tagName)) {     // disallowed element/comment: keep its text only
          if (n.nodeType === 1 && !["SCRIPT", "STYLE", "IFRAME", "OBJECT", "TEMPLATE"].includes(n.tagName)) {
            clean(n); n.replaceWith(...n.childNodes);
          } else n.remove();
          return;
        }
        const href = n.tagName === "A" ? safeUrl(n.getAttribute("href")) : "";
        [...n.attributes].forEach((a) => n.removeAttribute(a.name));
        if (n.tagName === "A") {
          n.setAttribute("href", href || "#");
          if (isExternal(href)) { n.setAttribute("target", "_blank"); n.setAttribute("rel", "noopener noreferrer"); }
        }
        clean(n);
      });
    };
    clean(doc.body);
    return doc.body.innerHTML;
  };
  const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const tags = (arr) => has(arr) ? `<div class="tags">${arr.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>` : "";

  /* ---------- icons (static, trusted) ---------- */
  const ICONS = {
    github: '<path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5z"/>',
    linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zM7.1 20.5H3.6V9h3.5v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
    scholar: '<path d="M12 24a7 7 0 1 1 0-14 7 7 0 0 1 0 14zm0-24L0 9.5l4.8 3.9A9 9 0 0 1 12 9a9 9 0 0 1 7.2 4.4L24 9.5z"/>',
    orcid: '<path d="M12 0a12 12 0 1 0 0 24 12 12 0 0 0 0-24zM8.1 17.6H6.6V7.2h1.5v10.4zM7.4 6.3a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm3 1h4c3.8 0 5.5 2.7 5.5 5.2 0 2.7-2.1 5.2-5.5 5.2h-4V7.3zm1.5 1.3v7.7h2.4c3.4 0 4.2-2.6 4.2-3.9 0-2-1.3-3.9-4.2-3.9h-2.4z"/>',
    mail: '<path d="M2 4h20a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6c0-1.1.9-2 2-2zm10 8.5L22 6H2l10 6.5zM2 8v10h20V8l-10 6.5L2 8z"/>',
    download: '<path d="M11 3h2v9.6l3.3-3.3 1.4 1.4L12 16.4l-5.7-5.7 1.4-1.4 3.3 3.3zM4 18h16v2H4z"/>',
    twitter: '<path d="M18.2 2.2h3.4l-7.4 8.5L23 21.8h-6.8l-5.3-7-6.1 7H1.4l7.9-9L.9 2.2h7l4.8 6.4 5.5-6.4zm-1.2 17.6h1.9L7 4.1H5l12 15.7z"/>'
  };
  const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[n] || ICONS.mail}</svg>`;
  const linkPills = (links = {}) =>
    Object.entries(links).filter(([, u]) => safeUrl(u)).map(([k, u]) =>
      `<a class="pill" ${linkAttrs(u)}>${esc(k.toUpperCase())}</a>`).join("");

  /* ---------- hero ---------- */
  const p = S.profile;
  document.title = `${p.name} · ${p.role}`;
  $("#brand").textContent = p.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 3);
  $("#heroAffil").textContent = [p.affiliation, p.location].filter(Boolean).join(" · ");
  $("#heroName").textContent = p.name;
  $("#heroRole").textContent = [p.degrees, p.role].filter(Boolean).join(" · ");
  $("#heroTagline").innerHTML = rich(p.tagline);
  const av = safeUrl(p.avatar);
  if (av) $("#heroAvatar").src = av;
  $("#heroAvatar").alt = `Portrait of ${p.name}`;
  const mail = p.email ? safeUrl("mailto:" + p.email) : "";
  $("#heroCta").innerHTML =
    (safeUrl(p.cv) ? `<a class="btn btn-primary" href="${esc(safeUrl(p.cv))}" download>${icon("download")}Download CV</a>` : "") +
    (has(S.publications) ? `<a class="btn" href="#publications">Publications</a>` : "") +
    (mail ? `<a class="btn" href="${esc(mail)}">Get in touch</a>` : "");
  $("#heroSocials").innerHTML = (p.socials || []).filter((s) => safeUrl(s.url)).map((s) =>
    `<a ${linkAttrs(s.url)} aria-label="${esc(s.label)}" title="${esc(s.label)}">${icon(s.icon)}</a>`).join("");
  $("#footerText").textContent = `© ${new Date().getFullYear()} ${p.name}`;

  /* ---------- sections ---------- */
  const sections = [];
  const add = (id, title, body, nav) => sections.push({ id, title, body, nav: nav || title });

  if (has(S.about))
    add("about", "About", `
      <div class="about-grid">
        <div class="about-text">${S.about.map((t) => `<p>${rich(t)}</p>`).join("")}</div>
        <div>
          ${has(S.interests) ? `<h3 class="list-title">Interests</h3><div class="chips">${S.interests.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div>` : ""}
          ${has(S.education) ? `<h3 class="list-title">Education</h3><ul class="edu">${S.education.map((e) =>
            `<li><b>${esc(e.degree)}</b><span class="muted small">${esc(e.school)} · ${esc(e.year)}${e.note ? " · " + esc(e.note) : ""}</span></li>`).join("")}</ul>` : ""}
        </div>
      </div>`);

  if (has(S.news))
    add("news", "News", `<ul class="news">${S.news.map((n) =>
      `<li class="card"><span class="news-date">${esc(n.date)}</span><span>${rich(n.text)}</span></li>`).join("")}</ul>`);

  /* ---------- publication helpers ---------- */
  const PUBS = (S.publications || []).map((x, i) => ({ ...x, idx: i, links: x.links || {} }));
  const STATUS = {
    published: { label: "Published", cls: "st-pub" },
    major: { label: "Major revision", cls: "st-major" },
    review: { label: "Under review", cls: "st-review" },
    submitted: { label: "Submitted", cls: "st-sub" }
  };
  const st = (x) => STATUS[x.status] || STATUS.submitted;
  const ME = /O\. Wehbi/g;   // your name as written in author lists; it gets highlighted
  const hlAuthors = (a) => esc(a).replace(ME, "<strong class=\"me\">$&</strong>");
  const pubId = (x) => "pub-" + slug(x.short || x.title).slice(0, 60);
  const bibtex = (x) => {
    const last = x.authors.split(",")[0].trim().split(/\s+/).pop().toLowerCase().replace(/[^a-z]/g, "");
    const word = x.title.toLowerCase().replace(/[^a-z0-9 ]/g, "").split(" ").find((w) => w.length > 3) || "paper";
    const authors = x.authors.replace(/,\s*et al\.?/, ", others").split(/,\s*/).join(" and ");
    const journal = x.type === "journal";
    const f = [["title", x.title], ["author", authors],
      [journal ? "journal" : "booktitle", journal ? x.venue : "Proceedings of the " + x.venue],
      ["year", x.year], ["volume", x.volume], ["number", x.number], ["pages", x.pages && x.pages.replace("–", "--")],
      ["doi", x.links.doi && x.links.doi.replace(/^https?:\/\/doi\.org\//, "")],
      ["eprint", x.links.arxiv && x.links.arxiv.split("/").pop()],
      ["note", x.status !== "published" ? st(x).label : ""]].filter(([, v]) => v);
    const w = Math.max(...f.map(([k]) => k.length));
    return `@${journal ? "article" : "inproceedings"}{${last}${x.year}${word},\n` +
      f.map(([k, v]) => {
        const c = String(v).replace(/[{}\\]/g, "");          // strip BibTeX control chars
        return `  ${k.padEnd(w)} = ${k === "title" ? `{{${c}}}` : `{${c}}`}`;
      }).join(",\n") + "\n}";
  };

  if (S.research && has(S.research.stages)) {
    const byShort = Object.fromEntries(PUBS.filter((x) => x.short).map((x) => [x.short, x]));
    add("research", "Research", `
      <p class="lead">${rich(S.research.intro)}</p>
      <ol class="pipeline">${S.research.stages.map((s) => `
        <li class="card stage" data-color="${esc(s.color)}">
          <div class="stage-num">Stage ${esc(s.n)}</div>
          <h3>${esc(s.name)}</h3>
          <p class="muted small">${rich(s.desc)}</p>
          ${has(s.papers) ? `<div class="stage-papers">${s.papers.map((k) => byShort[k]
            ? `<a href="#${pubId(byShort[k])}" class="stage-paper" data-jump="${pubId(byShort[k])}" title="${esc(st(byShort[k]).label)}"><span class="dot ${st(byShort[k]).cls}" aria-hidden="true"></span>${esc(k)}<span class="sr-only"> (${esc(st(byShort[k]).label)})</span></a>`
            : `<span class="stage-paper">${esc(k)}</span>`).join("")}</div>` : ""}
        </li>`).join("")}</ol>`);
  }

  if (has(PUBS)) {
    const pub = PUBS.filter((x) => x.status === "published");
    const pendingCount = PUBS.length - pub.length;
    const journals = PUBS.filter((x) => x.type === "journal").length;
    const firsts = PUBS.filter((x) => x.first).length;
    const awards = PUBS.filter((x) => x.award).length;
    const filters = [["all", "All"], ["first", "First author"]]
      .concat(pendingCount ? [["published", "Published"], ["pending", "Under review"]] : [])
      .concat([["journal", "Journals"], ["conference", "Conferences"]]);
    add("publications", "Publications", `
      <div class="stats">
        <div class="stat stat-dark"><b>${pub.length}</b><span>peer-reviewed papers</span><small>${journals} journals · ${PUBS.length - journals} conferences</small></div>
        <div class="stat"><b>${firsts}</b><span>first-author</span><small>IEEE journals &amp; conferences</small></div>
        <div class="stat"><b>${esc(p.citations || "–")}</b><span>citations</span><small>Google Scholar</small></div>
        <div class="stat"><b>${awards}</b><span>best paper award${awards === 1 ? "" : "s"}</span><small>${PUBS.filter((x) => x.award).map((x) => ((x.venue.match(/\(([^)]+)\)/) || [, ""])[1] + " " + x.year).trim()).map(esc).join(", ") || "&nbsp;"}</small></div>
      </div>
      <div class="filters" role="toolbar" aria-label="Filter publications">
        ${filters.map(([k, l], i) => `<button type="button" class="filter${i ? "" : " active"}" data-f="${k}" aria-pressed="${!i}">${l}</button>`).join("")}
        <input class="search" id="pubSearch" type="search" placeholder="Search papers…" aria-label="Search publications" maxlength="100" autocomplete="off" />
      </div>
      ${pendingCount ? `<div class="legend" aria-hidden="true">${Object.values(STATUS).map((s) => `<span><i class="dot ${s.cls}"></i>${s.label}</span>`).join("")}</div>` : ""}
      <p class="sr-only" id="pubCount" aria-live="polite"></p>
      <div id="pubList"></div>`);
  }

  if (has(S.experience))
    add("experience", "Experience", `<ol class="timeline">${S.experience.map((e) => `
      <li class="tl-item"><div class="card">
        <div class="tl-top">
          <div><h3>${esc(e.role)}</h3>
            <div class="muted small">${safeUrl(e.url) ? `<a ${linkAttrs(e.url)}>${esc(e.org)}</a>` : esc(e.org)}${e.location ? " · " + esc(e.location) : ""}</div></div>
          <span class="tl-date">${esc(e.date)}</span>
        </div>
        ${e.desc ? `<p class="tl-desc">${rich(e.desc)}</p>` : ""}
        ${has(e.points) ? `<ul class="tl-points">${e.points.map((pt) => `<li>${rich(pt)}</li>`).join("")}</ul>` : ""}
        ${tags(e.tags)}
      </div></li>`).join("")}</ol>`);

  if (has(S.projects))
    add("projects", "Open-source projects", `<div class="grid">${S.projects.map((x) => `
      <article class="card proj">
        ${safeUrl(x.image) ? `<div class="proj-img"><img src="${esc(safeUrl(x.image))}" alt="" loading="lazy" decoding="async" /></div>` : ""}
        <h3>${safeUrl(x.url) ? `<a class="proj-link" ${linkAttrs(x.url)}>${esc(x.title)}</a>` : esc(x.title)}</h3>
        <p class="muted small">${rich(x.desc)}</p>
        ${tags(x.tags)}
      </article>`).join("")}</div>`, "Projects");

  if (has(S.talks))
    add("talks", "Talks", `<div class="rows">${S.talks.map((t) => `
      <div class="card row"><div><h3>${esc(t.title)}</h3><span class="muted small">${esc(t.event)} · ${esc(t.date)}</span></div>
      <div class="pub-links m0">${linkPills(t.links)}</div></div>`).join("")}</div>`);

  if (has(S.awards))
    add("awards", "Awards & recognition", `<div class="grid">${S.awards.map((a) => `
      <div class="card award-card"><span class="award-ico" aria-hidden="true">🏆</span><div><h3>${esc(a.title)}</h3><span class="muted small">${esc(a.detail)}</span></div></div>`).join("")}</div>`, "Awards");

  if (has(S.teaching) || has(S.service))
    add("teaching", "Teaching & service", `<div class="two-col">
      ${has(S.teaching) ? `<div class="card"><h3 class="list-title">Teaching</h3><ul class="plain">${S.teaching.map((t) =>
        `<li><b>${esc(t.course)}</b><br><span class="muted small">${esc(t.place)} · ${esc(t.date)}</span></li>`).join("")}</ul></div>` : ""}
      ${has(S.service) ? `<div class="card"><h3 class="list-title">Service</h3><ul class="plain">${S.service.map((s) => `<li>${rich(s)}</li>`).join("")}</ul></div>` : ""}
    </div>`, "Teaching");

  if (has(S.skills))
    add("skills", "Skills", `<div class="grid">${S.skills.map((g) => `
      <div class="card"><h3 class="list-title">${esc(g.group)}</h3><div class="chips m0">${g.items.map((i) => `<span class="chip">${esc(i)}</span>`).join("")}</div></div>`).join("")}</div>`);

  if (has(S.certificates))
    add("certificates", "Certificates", `<div class="grid">${S.certificates.map((c) => `
      <div class="card"><h3>${esc(c.name)}</h3><span class="muted small">${esc(c.issuer)} · ${esc(c.date)}</span>
      ${safeUrl(c.url) ? `<div class="pub-links"><a class="pill" ${linkAttrs(c.url)}>SEE CERTIFICATE</a></div>` : ""}</div>`).join("")}</div>`);

  if (has(S.posts))
    add("posts", "Writing", `<div class="grid">${S.posts.map((x) => `
      <article class="card proj"><span class="muted small">${esc(x.source)} · ${esc(x.date)}</span>
        <h3><a class="proj-link" ${linkAttrs(x.url)}>${esc(x.title)}</a></h3>
        <p class="muted small">${esc(x.summary || "")}</p></article>`).join("")}</div>`);

  if (mail)
    add("contact", "Contact", `<div class="card contact">
      <h3 class="contact-title">Let's work together</h3>
      <p class="muted">I'm open to research collaborations, academic and industry positions, and speaking invitations. The best way to reach me is by email.</p>
      <a class="btn btn-primary" href="${esc(mail)}">${icon("mail")}${esc(p.email)}</a></div>`);

  $("#sections").innerHTML = sections.map((s, i) => `
    <section class="section" id="${s.id}" aria-labelledby="h-${s.id}">
      <div class="container">
        <div class="section-head reveal"><h2 id="h-${s.id}"><span class="num" aria-hidden="true">${String(i + 1).padStart(2, "0")}.</span>${esc(s.title)}</h2></div>
        <div class="reveal">${s.body}</div>
      </div>
    </section>`).join("");
  $("#navLinks").innerHTML = sections.map((s) => `<a href="#${s.id}">${esc(s.nav)}</a>`).join("");

  // stage colours set through the CSSOM (allowed under CSP, unlike style="" attributes)
  $$(".stage[data-color]").forEach((el) => {
    const c = el.dataset.color;
    if (/^#[0-9a-f]{3,8}$/i.test(c)) el.style.setProperty("--stage", c);
  });

  /* ---------- publications: filter + search + cite ---------- */
  if (has(PUBS)) {
    let f = "all", q = "";
    const ORDER = { review: 0, major: 0, submitted: 0, published: 1 };
    const keep = {
      all: () => true, first: (x) => x.first, published: (x) => x.status === "published",
      pending: (x) => x.status !== "published", journal: (x) => x.type === "journal", conference: (x) => x.type === "conference"
    };
    const setFilter = (k) => {
      f = k;
      $$(".filter").forEach((b) => { const on = b.dataset.f === k; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
    };
    const render = () => {
      const list = PUBS.filter(keep[f] || keep.all)
        .filter((x) => !q || [x.title, x.authors, x.venue, x.year, x.short].join(" ").toLowerCase().includes(q))
        .sort((a, b) => (ORDER[a.status] ?? 0) - (ORDER[b.status] ?? 0) || b.year - a.year || (b.first ? 1 : 0) - (a.first ? 1 : 0));
      $("#pubCount").textContent = `${list.length} publication${list.length === 1 ? "" : "s"} shown`;
      if (!list.length) { $("#pubList").innerHTML = `<p class="empty">No matching publications.</p>`; return; }
      let html = "", group = null;
      list.forEach((x) => {
        const g = x.status === "published" ? String(x.year) : "Under review";
        if (g !== group) { if (group) html += "</div>"; group = g; html += `<h3 class="pub-year">${esc(g)}</h3><div class="pub-group">`; }
        const s = st(x);
        html += `<article class="card pub" id="${pubId(x)}" tabindex="-1">
          <div class="pub-side"><span class="badge">${esc(x.type)}</span>${x.first ? `<span class="badge badge-first">1st author</span>` : ""}</div>
          <div>
            <div class="pub-top"><h4>${x.short && !x.title.startsWith(x.short) ? `<span class="pub-short">${esc(x.short)}</span> · ` : ""}${esc(x.title)}</h4>
              ${x.status !== "published" ? `<span class="status ${s.cls}">${s.label}</span>` : ""}</div>
            <p class="authors">${hlAuthors(x.authors)}</p>
            <span class="venue">${esc(x.venue)}, ${esc(x.year)}</span>${x.award ? `<span class="award">🏆 ${esc(x.award)}</span>` : ""}
            <div class="pub-links">${linkPills(x.links)}<button type="button" class="pill" data-cite="${x.idx}" aria-label="Cite: ${esc(x.title)}">CITE</button></div>
          </div></article>`;
      });
      $("#pubList").innerHTML = html + "</div>";
    };
    render();
    $$(".filter").forEach((b) => b.addEventListener("click", () => { setFilter(b.dataset.f); render(); }));
    let t;
    $("#pubSearch").addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => { q = e.target.value.trim().toLowerCase().slice(0, 100); render(); }, 120);
    });

    const modal = $("#citeModal");
    let current = "", opener = null;
    document.addEventListener("click", (e) => {
      // research pipeline -> jump to paper and flash it
      const j = e.target.closest("[data-jump]");
      if (j) {
        e.preventDefault();
        if (f !== "all" || q) { setFilter("all"); q = ""; $("#pubSearch").value = ""; render(); }
        const el = document.getElementById(j.dataset.jump);
        if (el) {
          el.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
          el.focus({ preventScroll: true });
          el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
        }
        return;
      }
      const c = e.target.closest("[data-cite]");
      if (c) {
        const x = PUBS[+c.dataset.cite];
        if (!x) return;
        opener = c; current = bibtex(x);
        $("#citeText").textContent = current;          // textContent: never parsed as HTML
        modal.showModal();
        return;
      }
      if (e.target.closest("[data-close]") || e.target === modal) modal.close();
    });
    modal.addEventListener("close", () => { if (opener) opener.focus(); });
    $("#copyCite").addEventListener("click", async (e) => {
      const b = e.currentTarget;
      try { await navigator.clipboard.writeText(current); b.textContent = "Copied ✓"; }
      catch { b.textContent = "Copy failed"; }
      setTimeout(() => (b.textContent = "Copy BibTeX"), 1500);
    });
    $("#downloadCite").addEventListener("click", () => {
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([current], { type: "text/plain;charset=utf-8" }));
      a.download = ((current.match(/\{([a-z0-9]+),/) || [, "citation"])[1]) + ".bib";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 0);
    });
  }

  /* ---------- theme ---------- */
  const themeBtn = $("#themeToggle");
  const syncTheme = () => themeBtn.setAttribute("aria-pressed", document.documentElement.dataset.theme === "dark");
  syncTheme();
  themeBtn.addEventListener("click", () => {
    const t = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch { /* storage blocked */ }
    syncTheme();
  });

  /* ---------- mobile menu ---------- */
  const links = $("#navLinks"), menuBtn = $("#menuBtn");
  const setMenu = (open) => { links.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); };
  menuBtn.addEventListener("click", () => setMenu(!links.classList.contains("open")));
  links.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && links.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });

  /* ---------- scroll: progress, nav border, active link ---------- */
  const nav = $("#nav"), bar = $("#progress");
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const h = document.documentElement;
      bar.style.transform = `scaleX(${h.scrollTop / (h.scrollHeight - h.clientHeight || 1)})`;
      nav.classList.toggle("scrolled", h.scrollTop > 8);
      ticking = false;
    });
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  const navAs = $$("a", links);
  const spy = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) navAs.forEach((a) => {
      const on = a.getAttribute("href") === "#" + en.target.id;
      a.classList.toggle("active", on);
      on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current");
    });
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("section.section").forEach((s) => spy.observe(s));

  const rev = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); rev.unobserve(en.target); }
  }), { threshold: 0.05 });
  $$(".reveal").forEach((el) => rev.observe(el));
  document.documentElement.classList.add("js-ready");
})();
