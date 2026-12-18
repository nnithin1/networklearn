/* ==========================================================================
   NetSphere Academy - Core Application Controller & Renderers
   ========================================================================== */
(function () {
  const NP = window.NetPortal;
  const STORAGE_KEY = "netsphere_academy_v1";

  const defaultState = {
    theme: "dark",
    view: "dashboard", // dashboard | lesson | labs | scenarios | references | cheatsheets | bookmarks | exam
    activeModuleId: "s1-m1",
    activeLabId: "website_journey",
    activeRefTab: "glossary",
    activeExamId: "final",
    contextTab: "guide",
    collapsedSections: {},
    completed: {}, // moduleId: true
    bookmarks: {}, // moduleId: true
    notes: {},     // key: string
    quizScores: {} // moduleId: { correct, total }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? { ...defaultState, ...JSON.parse(raw) } : { ...defaultState };
    } catch (_) {
      return { ...defaultState };
    }
  }

  let state = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toast(msg) {
    const c = document.getElementById("toast-container");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => { el.remove(); }, 2600);
  }

  // Build combined glossary from all module keyTerms
  function getAllGlossary() {
    const items = [];
    NP.Modules.forEach((m) => {
      (m.keyTerms || []).forEach((kt) => {
        items.push({ term: kt.term, def: kt.def, moduleTitle: m.title, moduleId: m.id });
      });
    });
    return items.sort((a, b) => a.term.localeCompare(b.term));
  }

  // Theme management
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const sun = document.getElementById("icon-sun");
    const moon = document.getElementById("icon-moon");
    if (state.theme === "dark") {
      sun.classList.remove("hidden");
      moon.classList.add("hidden");
    } else {
      sun.classList.add("hidden");
      moon.classList.remove("hidden");
    }
  }

  // Progress computation
  function updateProgressUI() {
    const total = NP.Modules.length;
    const doneCount = NP.Modules.filter((m) => state.completed[m.id]).length;
    const pct = total ? Math.round((doneCount / total) * 100) : 0;
    document.getElementById("global-progress-text").textContent = `${pct}%`;
    document.getElementById("sidebar-completed-count").textContent = `${doneCount} / ${total}`;
    document.getElementById("bookmark-count").textContent = Object.keys(state.bookmarks).filter((k) => state.bookmarks[k]).length;
  }

  // Sidebar Rendering
  function renderSidebar() {
    const tree = document.getElementById("sidebar-tree");
    tree.innerHTML = NP.Sections.map((sec) => {
      const mods = NP.Modules.filter((m) => m.sectionId === sec.id);
      const done = mods.filter((m) => state.completed[m.id]).length;
      const isCollapsed = !!state.collapsedSections[sec.id];
      return `
        <div class="section-group">
          <button class="section-toggle" data-sec="${sec.id}">
            <div>
              <div class="section-toggle-title">${esc(sec.title)}</div>
              <div class="section-toggle-meta">${done}/${mods.length} completed</div>
            </div>
            <span>${isCollapsed ? ">" : "v"}</span>
          </button>
          <div class="section-modules ${isCollapsed ? "collapsed" : ""}">
            ${mods.map((m) => {
              const active = state.view === "lesson" && state.activeModuleId === m.id;
              const isDone = !!state.completed[m.id];
              return `
                <button class="module-link ${active ? "active" : ""}" data-mod="${m.id}">
                  <span class="mod-status-dot ${isDone ? "done" : ""}">${isDone ? "OK" : m.number}</span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(m.title)}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      `;
    }).join("");

    tree.querySelectorAll(".section-toggle").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.getAttribute("data-sec");
        state.collapsedSections[sid] = !state.collapsedSections[sid];
        saveState();
        renderSidebar();
      });
    });

    tree.querySelectorAll(".module-link").forEach((btn) => {
      btn.addEventListener("click", () => {
        openModule(btn.getAttribute("data-mod"));
        closeMobileDrawers();
      });
    });
  }

  // Update top nav active state
  function syncTopNav() {
    document.querySelectorAll(".nav-pill").forEach((p) => {
      p.classList.toggle("active", p.getAttribute("data-view") === state.view);
    });
  }

  // Navigation helpers
  function navigate(view) {
    state.view = view;
    saveState();
    syncTopNav();
    renderSidebar();
    renderMain();
    renderRightPanel();
    document.getElementById("main-content").scrollTo({ top: 0, behavior: "instant" });
  }

  function openModule(moduleId) {
    state.activeModuleId = moduleId;
    state.view = "lesson";
    // Ensure its section is expanded
    const mod = NP.Modules.find((m) => m.id === moduleId);
    if (mod) state.collapsedSections[mod.sectionId] = false;
    saveState();
    syncTopNav();
    renderSidebar();
    renderMain();
    renderRightPanel();
    document.getElementById("main-content").scrollTo({ top: 0, behavior: "instant" });
  }

  function openLab(labId) {
    state.activeLabId = labId;
    navigate("labs");
  }

  // --------------------------------------------------------------------------
  // Main Views
  // --------------------------------------------------------------------------
  function renderDashboard(main) {
    const total = NP.Modules.length;
    const done = NP.Modules.filter((m) => state.completed[m.id]).length;
    const pct = Math.round((done / total) * 100);
    const quizEntries = Object.values(state.quizScores);
    const avgQuiz = quizEntries.length
      ? Math.round((quizEntries.reduce((a, b) => a + b.correct / b.total, 0) / quizEntries.length) * 100) + "%"
      : " - ";

    main.innerHTML = `
      <div class="content-container">
        <section class="hero-banner">
          <div class="hero-eyebrow">Self-Paced Networking &amp; Internet University</div>
          <h1>Understand How Networks &amp; the Internet Actually Work</h1>
          <p>Start from absolute zero with plain-English analogies and everyday home examples, then progress step by step into interactive packet animations, IP addressing, routing, cloud networking, and real-world troubleshooting.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" id="hero-continue">${done > 0 ? "Continue Learning" : "Start From Zero: Module 1"}</button>
            <button class="btn btn-secondary" id="hero-web-journey">Watch How a Website Loads</button>
            <button class="btn btn-secondary" id="hero-labs">Explore All ${Object.keys(NP.Labs).length} Interactive Labs</button>
          </div>
        </section>

        <h2 style="margin:0 0 12px;">Where Should You Start?</h2>
        <div class="paths-grid" style="margin-bottom:24px;">
          <div class="stat-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div class="path-tag" style="color:var(--emerald-400)">New to Networking</div>
              <div style="font-weight:700;font-size:1rem;margin:4px 0;">1. Start at Module 1 (No Prior Knowledge)</div>
              <div style="font-size:0.85rem;color:var(--text-secondary);">Learn what a network is, how Wi-Fi and cables work, and what routers and switches do in plain English.</div>
            </div>
            <button class="btn btn-primary btn-sm open-sec-btn" data-mod="s1-m1">Begin Module 1</button>
          </div>
          <div class="stat-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div class="path-tag" style="color:var(--cyan-400)">Visual &amp; Curious Learner</div>
              <div style="font-weight:700;font-size:1rem;margin:4px 0;">2. Watch a Website Travel the Globe</div>
              <div style="font-size:0.85rem;color:var(--text-secondary);">Press Play to follow a click from your laptop through Wi-Fi, your ISP, and undersea cables to a web server.</div>
            </div>
            <button class="btn btn-secondary btn-sm launch-lab-btn" data-lab="website_journey">Watch Website Journey</button>
          </div>
          <div class="stat-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
            <div>
              <div class="path-tag" style="color:var(--purple-400)">IT Support / Cert Prep</div>
              <div style="font-weight:700;font-size:1rem;margin:4px 0;">3. Practice Subnetting, Routing &amp; CLI</div>
              <div style="font-size:0.85rem;color:var(--text-secondary);">Jump straight into interactive CCNA/CCNP calculators, switch VLAN labs, and troubleshooting tickets.</div>
            </div>
            <button class="btn btn-secondary btn-sm launch-lab-btn" data-lab="subnet_calc">Open Subnetting Lab</button>
          </div>
        </div>

        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-label">Curriculum Progress</div>
            <div class="stat-value" style="color:var(--cyan-400)">${done} / ${total}</div>
            <div class="stat-sub">${pct}% modules mastered</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Interactive Labs</div>
            <div class="stat-value" style="color:var(--blue-400)">${Object.keys(NP.Labs).length}</div>
            <div class="stat-sub">Live SVG simulators &amp; drills</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Avg Quiz Accuracy</div>
            <div class="stat-value" style="color:var(--emerald-400)">${avgQuiz}</div>
            <div class="stat-sub">${quizEntries.length} module quizzes attempted</div>
          </div>
          <div class="stat-card">
            <div class="stat-label">Case Studies &amp; Tools</div>
            <div class="stat-value" style="color:var(--purple-400)">${NP.Scenarios.length} + ${NP.Ports.length}</div>
            <div class="stat-sub">Real scenarios &amp; ports indexed</div>
          </div>
        </div>

        <h2 style="margin:0 0 14px;">Three Core Learning Paths</h2>
        <div class="paths-grid">
          ${NP.Sections.map((sec, idx) => {
            const mods = NP.Modules.filter((m) => m.sectionId === sec.id);
            const secDone = mods.filter((m) => state.completed[m.id]).length;
            const secPct = Math.round((secDone / mods.length) * 100);
            const firstMod = mods.find((m) => !state.completed[m.id]) || mods[0];
            return `
              <div class="path-card sec${idx + 1}">
                <span class="path-tag">${esc(sec.badge)}</span>
                <h3>${esc(sec.title)}</h3>
                <p>${esc(sec.subtitle)}</p>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:5px;">
                    <span>${secDone}/${mods.length} Modules</span>
                    <span>${secPct}%</span>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${secPct}%"></div></div>
                </div>
                <div style="display:flex;gap:8px;margin-top:6px;">
                  <button class="btn btn-primary btn-sm open-sec-btn" data-mod="${firstMod.id}" style="flex:1;">${secDone > 0 ? "Resume Path" : "Start Path"}</button>
                  <button class="btn btn-secondary btn-sm open-exam-btn" data-exam="${sec.id}">Quiz</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>

        <h2 style="margin:0 0 14px;">Featured Interactive Simulators</h2>
        <div class="paths-grid">
          ${["home_office_intro", "website_journey", "osi_explorer", "switch_mac_vlan", "subnet_calc", "noc_troubleshoot"].map((lid) => {
            const lab = NP.Labs[lid];
            return `
              <div class="stat-card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div class="path-tag">${esc(lab.category)}</div>
                  <div style="font-weight:700;font-size:0.98rem;margin-top:4px;">${esc(lab.title)}</div>
                </div>
                <button class="btn btn-secondary btn-sm launch-lab-btn" data-lab="${lid}">Launch Simulator</button>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;

    main.querySelector("#hero-continue").addEventListener("click", () => {
      const nextUnfinished = NP.Modules.find((m) => !state.completed[m.id]) || NP.Modules[0];
      openModule(nextUnfinished.id);
    });
    main.querySelector("#hero-web-journey").addEventListener("click", () => openLab("website_journey"));
    main.querySelector("#hero-labs").addEventListener("click", () => navigate("labs"));
    main.querySelectorAll(".open-sec-btn").forEach((b) => b.addEventListener("click", () => openModule(b.getAttribute("data-mod"))));
    main.querySelectorAll(".open-exam-btn").forEach((b) => {
      b.addEventListener("click", () => { state.activeExamId = b.getAttribute("data-exam"); navigate("exam"); });
    });
    main.querySelectorAll(".launch-lab-btn").forEach((b) => b.addEventListener("click", () => openLab(b.getAttribute("data-lab"))));
  }

  function renderLesson(main) {
    const idx = NP.Modules.findIndex((m) => m.id === state.activeModuleId);
    const mod = NP.Modules[idx] || NP.Modules[0];
    const sec = NP.Sections.find((s) => s.id === mod.sectionId);
    const prevMod = idx > 0 ? NP.Modules[idx - 1] : null;
    const nextMod = idx < NP.Modules.length - 1 ? NP.Modules[idx + 1] : null;
    const isDone = !!state.completed[mod.id];
    const isBookmarked = !!state.bookmarks[mod.id];
    const lvlClass = `level-${mod.level.toLowerCase()}`;

    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">${esc(sec.title)} | Module ${mod.number}</div>
            <h1 class="lesson-title">${esc(mod.title)}</h1>
            <div class="lesson-meta">
              <span class="pill ${lvlClass}">${esc(mod.level)}</span>
              <span class="pill"> ${esc(mod.duration)}</span>
              ${mod.labId ? `<span class="pill" style="color:var(--cyan-400)">Includes Live Lab</span>` : ""}
            </div>
          </div>
          <div class="lesson-actions">
            <button class="btn btn-secondary btn-sm" id="btn-bookmark">${isBookmarked ? "* Bookmarked" : " Bookmark"}</button>
            <button class="btn ${isDone ? "btn-secondary" : "btn-primary"} btn-sm" id="btn-complete">${isDone ? "OK Completed" : "Mark Complete"}</button>
          </div>
        </div>

        <p style="font-size:1rem;color:var(--text-secondary);margin-top:0;">${esc(mod.summary)}</p>

        ${mod.diagramSvg ? `
          <div class="sim-card" style="margin:18px 0;">
            <div class="sim-header">
              <div class="sim-title-wrap">
                <h3>Visual Architecture Diagram</h3>
              </div>
            </div>
            <div class="sim-stage">${mod.diagramSvg}</div>
          </div>
        ` : ""}

        ${mod.labId ? `<div id="embedded-lab-mount"></div>` : ""}

        ${mod.concepts.length > 2 ? `
          <div class="concept-subnav" aria-label="Module sub-topics">
            <span style="font-size:0.78rem;font-weight:700;color:var(--text-muted);align-self:center;margin-right:4px;">Topics:</span>
            ${mod.concepts.map((c, ci) => `<a href="#concept-${ci}" class="sim-btn" style="text-decoration:none;">${ci + 1}. ${esc(c.title)}</a>`).join("")}
          </div>
        ` : ""}

        ${mod.concepts.map((c, ci) => `
          <article class="concept-block" id="concept-${ci}">
            <h2><span class="pkt-badge pkt-ip">Topic ${ci + 1}</span> ${esc(c.title)}</h2>
            <div class="concept-grid">
              <div class="callout analogy">
                <div class="callout-label">Real-World Analogy</div>
                <div>${esc(c.analogy)}</div>
              </div>
              <div class="callout tech">
                <div class="callout-label">What Is It?</div>
                <div>${esc(c.what)}</div>
              </div>
              <div class="callout why">
                <div class="callout-label">Why Do We Need It?</div>
                <div>${esc(c.why)}</div>
              </div>
              <div class="callout behind">
                <div class="callout-label">How It Works Internally</div>
                <div>${esc(c.how)}</div>
              </div>
              <div class="callout realworld">
                <div class="callout-label">Real-World Example</div>
                <div>${esc(c.realWorld)}</div>
              </div>
              <div class="callout warn">
                <div class="callout-label">Common Mistakes &amp; Troubleshooting</div>
                <div>${esc(c.commonMistakes)}</div>
              </div>
            </div>
            ${c.theory ? `
              <div class="theory-prose">
                ${(Array.isArray(c.theory) ? c.theory : [c.theory]).map((p) => `<p>${esc(p)}</p>`).join("")}
              </div>
            ` : ""}
            ${c.subTopics && c.subTopics.length ? `
              <div class="subtopic-panel" data-sub-ci="${ci}">
                <div class="subtopic-tabs">
                  ${c.subTopics.map((st, si) => `<button type="button" class="subtopic-tab ${si === 0 ? "active" : ""}" data-ci="${ci}" data-si="${si}">${esc(st.name)}</button>`).join("")}
                </div>
                <div class="subtopic-body" id="subtopic-body-${ci}"></div>
              </div>
            ` : ""}
            ${c.headerFields ? `
              <div style="margin-top:14px;">
                <div class="cli-label">Protocol Header Layout (Click any field to inspect)</div>
                <div class="packet-header-viz" data-hdr-idx="${ci}">
                  ${c.headerFields.map((hf, fi) => `
                    <button type="button" class="header-field ${hf.detail ? "interactive" : ""} ${fi === 0 && hf.detail ? "active" : ""}" data-ci="${ci}" data-fi="${fi}">
                      <strong>${esc(hf.name)}</strong>
                      <span>${esc(hf.size)}</span>
                    </button>
                  `).join("")}
                </div>
                ${c.headerFields[0] && c.headerFields[0].detail ? `
                  <div class="header-field-detail" id="hdr-detail-${ci}">
                    <strong>${esc(c.headerFields[0].name)} (${esc(c.headerFields[0].size)}):</strong> ${esc(c.headerFields[0].detail)}
                  </div>
                ` : ""}
              </div>
            ` : ""}
            ${c.techDeepDive ? `
              <div class="tech-deep-dive">
                <div class="tech-deep-dive-title">Technical Engineering Deep Dive</div>
                <ul>
                  ${c.techDeepDive.map((pt) => `<li><strong>${esc(pt.label)}:</strong> ${esc(pt.detail)}</li>`).join("")}
                </ul>
              </div>
            ` : ""}
            ${c.workedExample ? `
              <div class="worked-example">
                <div class="worked-example-title">Worked Example: ${esc(c.workedExample.title)}</div>
                <ol class="worked-steps">
                  ${c.workedExample.steps.map((st) => `<li>${esc(st)}</li>`).join("")}
                </ol>
              </div>
            ` : ""}
            ${c.cliExample ? `
              <div class="cli-wrap">
                <div class="cli-label">${esc(c.cliTitle || "CLI / Packet / Configuration Example")}</div>
                <div class="cli-box">${esc(c.cliExample)}</div>
              </div>
            ` : ""}
            ${c.table ? `
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead><tr>${c.table.headers.map((h) => `<th>${esc(h)}</th>`).join("")}</tr></thead>
                  <tbody>
                    ${c.table.rows.map((r) => `<tr>${r.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>`).join("")}
                  </tbody>
                </table>
              </div>
            ` : ""}
          </article>
        `).join("")}

        <section class="quiz-card" id="module-quiz-mount"></section>

        <div class="lesson-nav-footer">
          ${prevMod ? `<button class="btn btn-secondary" id="nav-prev">Prev: ${esc(prevMod.title)}</button>` : `<div></div>`}
          ${nextMod ? `<button class="btn btn-primary" id="nav-next">Next: ${esc(nextMod.title)}</button>` : `<button class="btn btn-primary" id="nav-exam">Take Final Exam</button>`}
        </div>
      </div>
    `;

    // Mount embedded interactive lab
    if (mod.labId && NP.Labs[mod.labId]) {
      NP.Labs[mod.labId].render(main.querySelector("#embedded-lab-mount"));
    }

    // Interactive header field inspector
    main.querySelectorAll(".header-field.interactive").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ci = parseInt(btn.getAttribute("data-ci"), 10);
        const fi = parseInt(btn.getAttribute("data-fi"), 10);
        const hf = mod.concepts[ci] && mod.concepts[ci].headerFields && mod.concepts[ci].headerFields[fi];
        if (!hf) return;
        main.querySelectorAll(`.header-field.interactive[data-ci="${ci}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const box = main.querySelector(`#hdr-detail-${ci}`);
        if (box) box.innerHTML = `<strong>${esc(hf.name)} (${esc(hf.size)}):</strong> ${esc(hf.detail)}`;
      });
    });

    // Interactive sub-topic tabs inside dense modules
    function renderSubTopicBody(ci, si) {
      const c = mod.concepts[ci];
      const st = c && c.subTopics && c.subTopics[si];
      const box = main.querySelector(`#subtopic-body-${ci}`);
      if (!st || !box) return;
      box.innerHTML = `
        <h4>${esc(st.name)}</h4>
        ${(Array.isArray(st.theory) ? st.theory : [st.theory]).map((p) => `<p style="margin:0 0 8px;">${esc(p)}</p>`).join("")}
        <div class="subtopic-meta-grid">
          ${st.analogy ? `<div class="callout analogy"><div class="callout-label">Analogy</div><div>${esc(st.analogy)}</div></div>` : ""}
          ${st.example ? `<div class="callout realworld"><div class="callout-label">Real-World Example</div><div>${esc(st.example)}</div></div>` : ""}
          ${st.exercise ? `<div class="callout tech"><div class="callout-label">Quick Check / Exercise</div><div>${esc(st.exercise)}</div></div>` : ""}
          ${st.troubleshoot ? `<div class="callout warn"><div class="callout-label">Troubleshooting</div><div>${esc(st.troubleshoot)}</div></div>` : ""}
        </div>
      `;
    }
    mod.concepts.forEach((c, ci) => {
      if (c.subTopics && c.subTopics.length) renderSubTopicBody(ci, 0);
    });
    main.querySelectorAll(".subtopic-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ci = parseInt(btn.getAttribute("data-ci"), 10);
        const si = parseInt(btn.getAttribute("data-si"), 10);
        main.querySelectorAll(`.subtopic-tab[data-ci="${ci}"]`).forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderSubTopicBody(ci, si);
      });
    });

    // Mount quiz
    renderQuizBlock(main.querySelector("#module-quiz-mount"), mod.id, "Module Knowledge Check", mod.quiz);

    main.querySelector("#btn-bookmark").addEventListener("click", () => {
      state.bookmarks[mod.id] = !state.bookmarks[mod.id];
      saveState();
      updateProgressUI();
      renderLesson(main);
      toast(state.bookmarks[mod.id] ? "Added to Bookmarks *" : "Removed from Bookmarks");
    });

    main.querySelector("#btn-complete").addEventListener("click", () => {
      state.completed[mod.id] = !state.completed[mod.id];
      saveState();
      updateProgressUI();
      renderSidebar();
      renderLesson(main);
      toast(state.completed[mod.id] ? "Module marked complete OK" : "Module marked incomplete");
    });

    const pBtn = main.querySelector("#nav-prev");
    if (pBtn && prevMod) pBtn.addEventListener("click", () => openModule(prevMod.id));
    const nBtn = main.querySelector("#nav-next");
    if (nBtn && nextMod) nBtn.addEventListener("click", () => openModule(nextMod.id));
    const eBtn = main.querySelector("#nav-exam");
    if (eBtn) eBtn.addEventListener("click", () => navigate("exam"));
  }

  function renderQuizBlock(container, quizKey, title, questions) {
    const answers = {}; // qIdx -> pickedIdx
    function draw() {
      const answeredCount = Object.keys(answers).length;
      const correctCount = Object.entries(answers).filter(([qi, pi]) => questions[qi].correct === pi).length;
      container.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
          <h2 style="margin:0;">${esc(title)}</h2>
          <span class="pill">${answeredCount}/${questions.length} Answered | Score: ${correctCount}/${questions.length}</span>
        </div>
        ${questions.map((q, qi) => {
          const picked = answers[qi];
          const hasPicked = picked !== undefined;
          const isCorrect = picked === q.correct;
          return `
            <div class="quiz-q">
              <div class="quiz-q-header">
                <span class="pill level-${q.level.toLowerCase()}">${esc(q.level)}</span>
                <span style="font-size:0.76rem;color:var(--text-muted)">Ref: ${esc(q.lessonRef)}</span>
              </div>
              <div style="font-weight:600;margin-bottom:10px;">${esc(q.question)}</div>
              <div class="quiz-options">
                ${q.options.map((opt, oi) => {
                  let cls = "";
                  if (hasPicked) {
                    if (oi === q.correct) cls = "correct";
                    else if (oi === picked) cls = "wrong";
                  }
                  return `<button class="quiz-opt ${cls}" data-q="${qi}" data-o="${oi}" ${hasPicked ? "disabled" : ""}>${esc(opt)}</button>`;
                }).join("")}
              </div>
              ${hasPicked ? `
                <div class="quiz-feedback">
                  <strong style="color:${isCorrect ? "var(--emerald-400)" : "var(--rose-400)"}">
                    ${isCorrect ? "OK Correct!" : "X Incorrect."}
                  </strong>
                  <div><strong>Why correct:</strong> ${esc(q.explainCorrect)}</div>
                  ${!isCorrect && q.explainWrong ? `<div style="margin-top:3px;"><strong>Why other options fail:</strong> ${esc(q.explainWrong)}</div>` : ""}
                </div>
              ` : ""}
            </div>
          `;
        }).join("")}
      `;

      container.querySelectorAll(".quiz-opt").forEach((btn) => {
        btn.addEventListener("click", () => {
          const qi = parseInt(btn.getAttribute("data-q"), 10);
          const oi = parseInt(btn.getAttribute("data-o"), 10);
          answers[qi] = oi;
          const totalAnswered = Object.keys(answers).length;
          const corr = Object.entries(answers).filter(([k, v]) => questions[k].correct === v).length;
          state.quizScores[quizKey] = { correct: corr, total: questions.length };
          if (totalAnswered === questions.length && corr === questions.length && quizKey.startsWith("s")) {
            state.completed[quizKey] = true;
            updateProgressUI();
            renderSidebar();
          }
          saveState();
          draw();
        });
      });
    }
    draw();
  }

  function renderLabsStudio(main) {
    const labIds = Object.keys(NP.Labs);
    if (!NP.Labs[state.activeLabId]) state.activeLabId = labIds[0];
    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">Hands-On Engineering Laboratory</div>
            <h1 class="lesson-title">Interactive Networking Labs &amp; Simulators</h1>
          </div>
        </div>
        <div class="tab-strip">
          ${labIds.map((id) => `
            <button class="tab-btn ${state.activeLabId === id ? "active" : ""}" data-lab="${id}">
              ${esc(NP.Labs[id].title)}
            </button>
          `).join("")}
        </div>
        <div id="lab-studio-mount"></div>
      </div>
    `;
    NP.Labs[state.activeLabId].render(main.querySelector("#lab-studio-mount"));
    main.querySelectorAll("[data-lab]").forEach((b) => {
      b.addEventListener("click", () => {
        state.activeLabId = b.getAttribute("data-lab");
        saveState();
        renderLabsStudio(main);
      });
    });
  }

  function renderScenarios(main) {
    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">Real-World Engineering Case Studies</div>
            <h1 class="lesson-title">End-to-End Packet Journeys &amp; Enterprise Scenarios</h1>
          </div>
        </div>
        ${NP.Scenarios.map((sc) => `
          <div class="concept-block">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
              <h2 style="margin:0;">${esc(sc.title)}</h2>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">${sc.tags.map((t) => `<span class="pill">${esc(t)}</span>`).join("")}</div>
            </div>
            <p style="color:var(--text-secondary);margin:0 0 12px;">${esc(sc.summary)}</p>
            <div class="cli-box" style="margin-bottom:12px;">PATH: ${esc(sc.diagram)}</div>
            <ol style="margin:0 0 12px;padding-left:20px;">
              ${sc.steps.map((st) => `<li style="margin-bottom:4px;">${esc(st)}</li>`).join("")}
            </ol>
            <div class="callout warn">
              <div class="callout-label">Troubleshooting Focus</div>
              <div>${esc(sc.troubleshoot)}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderReferences(main) {
    let filter = "";
    function draw() {
      const q = filter.toLowerCase();
      const tab = state.activeRefTab;
      let bodyHtml = "";

      if (tab === "glossary") {
        const list = getAllGlossary().filter((g) => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q));
        bodyHtml = `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Term</th><th>Definition</th><th>Module</th></tr></thead>
            <tbody>${list.map((g) => `<tr><td><strong>${esc(g.term)}</strong></td><td>${esc(g.def)}</td><td><button class="btn btn-secondary btn-sm ref-go-mod" data-mod="${g.moduleId}">${esc(g.moduleTitle)}</button></td></tr>`).join("")}</tbody>
          </table></div>`;
      } else if (tab === "ports") {
        const list = NP.Ports.filter((p) => !q || p.port.includes(q) || p.service.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
        bodyHtml = `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Port</th><th>Transport</th><th>Service</th><th>Encrypted?</th><th>Purpose</th></tr></thead>
            <tbody>${list.map((p) => `<tr><td><code>${esc(p.port)}</code></td><td>${esc(p.proto)}</td><td><strong>${esc(p.service)}</strong></td><td>${esc(p.encrypted)}</td><td>${esc(p.desc)}</td></tr>`).join("")}</tbody>
          </table></div>`;
      } else if (tab === "protocols") {
        const list = NP.Protocols.filter((p) => !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q));
        bodyHtml = `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Protocol</th><th>Layer</th><th>Encapsulation / Port</th><th>Description</th></tr></thead>
            <tbody>${list.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.layer)}</td><td><code>${esc(p.transport)}</code></td><td>${esc(p.desc)}</td></tr>`).join("")}</tbody>
          </table></div>`;
      } else if (tab === "devices") {
        const list = NP.Devices.filter((d) => !q || d.name.toLowerCase().includes(q) || d.purpose.toLowerCase().includes(q));
        bodyHtml = `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Network Device</th><th>OSI Scope</th><th>Engineering Purpose</th></tr></thead>
            <tbody>${list.map((d) => `<tr><td><strong>${esc(d.name)}</strong></td><td>${esc(d.layer)}</td><td>${esc(d.purpose)}</td></tr>`).join("")}</tbody>
          </table></div>`;
      } else {
        const list = NP.TroubleshootingRef.filter((t) => !q || t.symptom.toLowerCase().includes(q) || t.cause.toLowerCase().includes(q));
        bodyHtml = `
          <div class="data-table-wrap"><table class="data-table">
            <thead><tr><th>Symptom</th><th>Layer</th><th>Likely Root Cause</th><th>Diagnostic Commands</th></tr></thead>
            <tbody>${list.map((t) => `<tr><td><strong>${esc(t.symptom)}</strong></td><td>${esc(t.layer)}</td><td>${esc(t.cause)}</td><td><code>${esc(t.commands)}</code></td></tr>`).join("")}</tbody>
          </table></div>`;
      }

      main.innerHTML = `
        <div class="content-container">
          <div class="lesson-header">
            <div>
              <div class="lesson-breadcrumb">Searchable Engineering Reference</div>
              <h1 class="lesson-title">Glossary, Protocols, Ports, Devices &amp; Diagnostics</h1>
            </div>
            <input class="sim-input" id="ref-filter" value="${esc(filter)}" placeholder="Filter current table..." style="min-width:240px;"/>
          </div>
          <div class="tab-strip">
            <button class="tab-btn ${tab === "glossary" ? "active" : ""}" data-rtab="glossary">Glossary</button>
            <button class="tab-btn ${tab === "ports" ? "active" : ""}" data-rtab="ports">TCP/UDP Ports</button>
            <button class="tab-btn ${tab === "protocols" ? "active" : ""}" data-rtab="protocols">Protocols</button>
            <button class="tab-btn ${tab === "devices" ? "active" : ""}" data-rtab="devices">Network Devices</button>
            <button class="tab-btn ${tab === "troubleshoot" ? "active" : ""}" data-rtab="troubleshoot">Troubleshooting Reference</button>
          </div>
          ${bodyHtml}
        </div>
      `;

      main.querySelector("#ref-filter").addEventListener("input", (e) => {
        filter = e.target.value;
        draw();
        const inp = main.querySelector("#ref-filter");
        inp.focus();
        inp.setSelectionRange(filter.length, filter.length);
      });
      main.querySelectorAll("[data-rtab]").forEach((b) => {
        b.addEventListener("click", () => { state.activeRefTab = b.getAttribute("data-rtab"); saveState(); draw(); });
      });
      main.querySelectorAll(".ref-go-mod").forEach((b) => {
        b.addEventListener("click", () => openModule(b.getAttribute("data-mod")));
      });
    }
    draw();
  }

  function renderCheatSheets(main) {
    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">Quick Reference</div>
            <h1 class="lesson-title">Networking Cheat Sheets</h1>
          </div>
        </div>
        ${NP.CheatSheets.map((cs) => `
          <div class="concept-block">
            <h2>${esc(cs.title)}</h2>
            <div class="data-table-wrap">
              <table class="data-table">
                <tbody>
                  ${cs.rows.map((r) => `<tr>${r.map((c) => `<td><code>${esc(c)}</code></td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        `).join("")}
      </div>
    `;
  }

  function renderBookmarks(main) {
    const saved = NP.Modules.filter((m) => state.bookmarks[m.id]);
    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">Personal Study Library</div>
            <h1 class="lesson-title">Bookmarked Modules &amp; Learning Notes</h1>
          </div>
        </div>
        ${saved.length === 0 ? `<div class="callout tech">No modules bookmarked yet. Click <strong> Bookmark</strong> inside any lesson to pin it here.</div>` : `
          <div class="paths-grid">
            ${saved.map((m) => `
              <div class="stat-card">
                <div class="path-tag">Module ${m.number} | ${esc(m.level)}</div>
                <div style="font-weight:700;margin:6px 0;">${esc(m.title)}</div>
                <p style="font-size:0.84rem;color:var(--text-secondary);margin:0 0 10px;">${esc(m.summary)}</p>
                <button class="btn btn-primary btn-sm bm-open" data-mod="${m.id}">Open Lesson</button>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `;
    main.querySelectorAll(".bm-open").forEach((b) => b.addEventListener("click", () => openModule(b.getAttribute("data-mod"))));
  }

  function renderExamView(main) {
    const eid = state.activeExamId || "final";
    const exam = NP.Exams[eid] || NP.Exams.final;
    main.innerHTML = `
      <div class="content-container">
        <div class="lesson-header">
          <div>
            <div class="lesson-breadcrumb">Certification Readiness</div>
            <h1 class="lesson-title">Section Assessments &amp; Comprehensive Final Exam</h1>
          </div>
        </div>
        <div class="tab-strip">
          <button class="tab-btn ${eid === "sec1" ? "active" : ""}" data-ex="sec1">Section 1 Assessment</button>
          <button class="tab-btn ${eid === "sec2" ? "active" : ""}" data-ex="sec2">Section 2 Assessment</button>
          <button class="tab-btn ${eid === "sec3" ? "active" : ""}" data-ex="sec3">Section 3 Assessment</button>
          <button class="tab-btn ${eid === "final" ? "active" : ""}" data-ex="final">* Final Comprehensive Exam</button>
        </div>
        <div class="quiz-card" id="exam-mount"></div>
      </div>
    `;
    renderQuizBlock(main.querySelector("#exam-mount"), `exam_${eid}`, exam.title, exam.questions);
    main.querySelectorAll("[data-ex]").forEach((b) => {
      b.addEventListener("click", () => { state.activeExamId = b.getAttribute("data-ex"); saveState(); renderExamView(main); });
    });
  }

  function renderMain() {
    const main = document.getElementById("main-content");
    switch (state.view) {
      case "lesson": renderLesson(main); break;
      case "labs": renderLabsStudio(main); break;
      case "scenarios": renderScenarios(main); break;
      case "references": renderReferences(main); break;
      case "cheatsheets": renderCheatSheets(main); break;
      case "bookmarks": renderBookmarks(main); break;
      case "exam": renderExamView(main); break;
      default: renderDashboard(main); break;
    }
  }

  // --------------------------------------------------------------------------
  // Right Contextual Panel
  // --------------------------------------------------------------------------
  function renderRightPanel() {
    document.querySelectorAll(".context-tab").forEach((t) => {
      t.classList.toggle("active", t.getAttribute("data-ctx") === state.contextTab);
    });
    const body = document.getElementById("right-panel-body");
    const mod = NP.Modules.find((m) => m.id === state.activeModuleId) || NP.Modules[0];

    if (state.contextTab === "notes") {
      const noteKey = state.view === "lesson" ? mod.id : "general";
      const val = state.notes[noteKey] || "";
      body.innerHTML = `
        <div class="ctx-card">
          <h4>Personal Notes (${state.view === "lesson" ? esc(mod.title) : "General Study Pad"})</h4>
          <textarea class="notes-textarea" id="ctx-notes-area" placeholder="Write your networking commands, subnet shortcuts, or lab observations here (auto-saved locally)...">${esc(val)}</textarea>
          <div style="font-size:0.75rem;color:var(--text-muted);margin-top:6px;">Saved automatically in browser storage.</div>
        </div>
      `;
      body.querySelector("#ctx-notes-area").addEventListener("input", (e) => {
        state.notes[noteKey] = e.target.value;
        saveState();
      });
    } else if (state.contextTab === "packets") {
      body.innerHTML = `
        <div class="ctx-card">
          <h4>Color-Coded Packet Legend</h4>
          <div style="display:flex;flex-direction:column;gap:7px;">
            <div><span class="pkt-badge pkt-eth">Ethernet Frame</span> <span style="font-size:0.8rem;color:var(--text-secondary)">L2 MAC + 802.1Q</span></div>
            <div><span class="pkt-badge pkt-arp">ARP</span> <span style="font-size:0.8rem;color:var(--text-secondary)">L2 IPv4 -&gt; MAC</span></div>
            <div><span class="pkt-badge pkt-ip">IP Packet</span> <span style="font-size:0.8rem;color:var(--text-secondary)">L3 Routing &amp; TTL</span></div>
            <div><span class="pkt-badge pkt-tcp">TCP Segment</span> <span style="font-size:0.8rem;color:var(--text-secondary)">Reliable Seq/ACK</span></div>
            <div><span class="pkt-badge pkt-udp">UDP Datagram</span> <span style="font-size:0.8rem;color:var(--text-secondary)">Low-Latency 8B</span></div>
            <div><span class="pkt-badge pkt-dns">DNS Query</span> <span style="font-size:0.8rem;color:var(--text-secondary)">Name -&gt; IP</span></div>
            <div><span class="pkt-badge pkt-http">HTTP / TLS</span> <span style="font-size:0.8rem;color:var(--text-secondary)">Encrypted Web</span></div>
            <div><span class="pkt-badge pkt-route">Routing Update</span> <span style="font-size:0.8rem;color:var(--text-secondary)">OSPF LSA / BGP</span></div>
            <div><span class="pkt-badge pkt-icmp">ICMP</span> <span style="font-size:0.8rem;color:var(--text-secondary)">Ping / Traceroute</span></div>
          </div>
        </div>
        <div class="ctx-card">
          <h4>OSI 7-Layer Quick Memory</h4>
          <div style="font-size:0.8rem;line-height:1.7;font-family:monospace;">
            7. Application (Data)<br>
            6. Presentation (TLS/Format)<br>
            5. Session (Dialogs)<br>
            4. Transport (Segment/Port)<br>
            3. Network (Packet/IP)<br>
            2. Data Link (Frame/MAC)<br>
            1. Physical (Bits/Fiber/RF)
          </div>
        </div>
      `;
    } else if (state.view === "dashboard") {
      body.innerHTML = `
        <div class="ctx-card">
          <h4>Portal Quick-Start</h4>
          <div style="font-size:0.84rem;color:var(--text-secondary);line-height:1.55;">
            Follow the 3 Learning Paths in order - or jump straight into any interactive simulator, real-world scenario, or the searchable Port &amp; Protocol reference.
          </div>
        </div>
        <div class="ctx-card">
          <h4>Recommended First Steps</h4>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button class="btn btn-primary btn-sm ctx-go-mod" data-mod="s1-m1">1. Intro to Networking</button>
            <button class="btn btn-secondary btn-sm ctx-go-lab" data-lab="website_journey">2. Website Loading Journey</button>
            <button class="btn btn-secondary btn-sm ctx-go-lab" data-lab="subnet_calc">3. Subnetting Calculator</button>
          </div>
        </div>
      `;
      body.querySelector(".ctx-go-mod").addEventListener("click", () => openModule("s1-m1"));
      body.querySelectorAll(".ctx-go-lab").forEach((b) => b.addEventListener("click", () => openLab(b.getAttribute("data-lab"))));
    } else {
      // Contextual guide
      body.innerHTML = `
        <div class="ctx-card">
          <h4>Key Terms - ${esc(mod.title)}</h4>
          ${(mod.keyTerms || []).map((k) => `
            <div style="margin-bottom:9px;font-size:0.83rem;">
              <strong style="color:var(--text-primary);">${esc(k.term)}</strong><br>
              <span style="color:var(--text-secondary);">${esc(k.def)}</span>
            </div>
          `).join("")}
        </div>
        ${mod.labId && NP.Labs[mod.labId] ? `
          <div class="ctx-card">
            <h4>Related Interactive Lab</h4>
            <div style="font-size:0.84rem;margin-bottom:8px;">${esc(NP.Labs[mod.labId].title)}</div>
            <button class="btn btn-primary btn-sm" id="ctx-open-lab" style="width:100%;">Open Full-Screen Lab</button>
          </div>
        ` : ""}
      `;
      const lb = body.querySelector("#ctx-open-lab");
      if (lb) lb.addEventListener("click", () => openLab(mod.labId));
    }
  }

  // --------------------------------------------------------------------------
  // Global Search
  // --------------------------------------------------------------------------
  function setupSearch() {
    const input = document.getElementById("global-search");
    const dropdown = document.getElementById("search-results");

    function runSearch(q) {
      const term = q.trim().toLowerCase();
      if (!term) { dropdown.classList.add("hidden"); dropdown.innerHTML = ""; return; }
      const hits = [];

      NP.Modules.forEach((m) => {
        if (m.title.toLowerCase().includes(term) || m.summary.toLowerCase().includes(term)) {
          hits.push({ title: m.title, meta: `Module | ${m.level}`, action: () => openModule(m.id) });
        }
      });
      Object.entries(NP.Labs).forEach(([id, lab]) => {
        if (lab.title.toLowerCase().includes(term) || lab.category.toLowerCase().includes(term)) {
          hits.push({ title: lab.title, meta: `Interactive Lab | ${lab.category}`, action: () => openLab(id) });
        }
      });
      NP.Ports.forEach((p) => {
        if (p.port.includes(term) || p.service.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term)) {
          hits.push({ title: `Port ${p.port} (${p.service})`, meta: `TCP/UDP Reference`, action: () => { state.activeRefTab = "ports"; navigate("references"); } });
        }
      });
      NP.Protocols.forEach((p) => {
        if (p.name.toLowerCase().includes(term) || p.desc.toLowerCase().includes(term)) {
          hits.push({ title: `Protocol: ${p.name}`, meta: `${p.layer} | ${p.transport}`, action: () => { state.activeRefTab = "protocols"; navigate("references"); } });
        }
      });

      if (hits.length === 0) {
        dropdown.innerHTML = `<div style="padding:10px 12px;color:var(--text-muted);font-size:0.85rem;">No matches found for "${esc(q)}"</div>`;
      } else {
        dropdown.innerHTML = hits.slice(0, 12).map((h, i) => `
          <button class="search-item" data-hit="${i}">
            <span class="search-item-title">${esc(h.title)}</span>
            <span class="search-item-meta">${esc(h.meta)}</span>
          </button>
        `).join("");
        dropdown.querySelectorAll(".search-item").forEach((el) => {
          el.addEventListener("click", () => {
            hits[parseInt(el.getAttribute("data-hit"), 10)].action();
            dropdown.classList.add("hidden");
            input.blur();
          });
        });
      }
      dropdown.classList.remove("hidden");
    }

    input.addEventListener("input", (e) => runSearch(e.target.value));
    input.addEventListener("focus", () => { if (input.value.trim()) runSearch(input.value); });
    document.addEventListener("click", (e) => {
      if (!e.target.closest(".topbar-search")) dropdown.classList.add("hidden");
    });
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        input.focus();
        input.select();
      }
    });
  }

  // Mobile & Panel Toggles
  function closeMobileDrawers() {
    document.getElementById("left-sidebar").classList.remove("mobile-open");
    document.getElementById("right-panel").classList.remove("mobile-open");
    document.getElementById("mobile-backdrop").classList.add("hidden");
  }

  function initEvents() {
    document.getElementById("brand-home").addEventListener("click", (e) => { e.preventDefault(); navigate("dashboard"); });
    document.querySelectorAll(".nav-pill").forEach((b) => {
      b.addEventListener("click", () => { navigate(b.getAttribute("data-view")); closeMobileDrawers(); });
    });
    document.querySelectorAll(".sidebar-util-btn").forEach((b) => {
      b.addEventListener("click", () => { navigate(b.getAttribute("data-view")); closeMobileDrawers(); });
    });
    document.querySelectorAll(".context-tab").forEach((b) => {
      b.addEventListener("click", () => { state.contextTab = b.getAttribute("data-ctx"); saveState(); renderRightPanel(); });
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyTheme();
    });

    document.getElementById("btn-toggle-sidebar").addEventListener("click", () => {
      if (window.innerWidth <= 900) {
        document.getElementById("left-sidebar").classList.toggle("mobile-open");
        document.getElementById("mobile-backdrop").classList.toggle("hidden");
      } else {
        document.querySelector(".workspace-shell").classList.toggle("hide-left");
      }
    });

    document.getElementById("btn-toggle-context").addEventListener("click", () => {
      if (window.innerWidth <= 1180) {
        document.getElementById("right-panel").classList.toggle("mobile-open");
        document.getElementById("mobile-backdrop").classList.toggle("hidden");
      } else {
        document.querySelector(".workspace-shell").classList.toggle("hide-right");
      }
    });

    document.getElementById("mobile-backdrop").addEventListener("click", closeMobileDrawers);
  }

  // Boot
  applyTheme();
  updateProgressUI();
  initEvents();
  setupSearch();
  syncTopNav();
  renderSidebar();
  renderMain();
  renderRightPanel();
})();
