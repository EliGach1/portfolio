const h = React.createElement;
const { useState, useRef, useEffect, useLayoutEffect } = React;

// ---------- content: edit this to change the portfolio ----------
const BINS = ["Experience", "Projects", "Education", "Skills", "About"];

const ITEMS = [
  { bin: 0, label: "Troy Web Consultants", title: "Troy Web Consultants", meta: "Software Developer Intern · May 2024 – Aug 2024 · Troy, NY",
    bullets: ["Contributed to company web applications as part of a collaborative development team.",
              "Developed and maintained features using Laravel, Vue.js and HTML.",
              "Worked across the front-end and back-end stacks to implement new functionality and resolve bugs.",
              "Main project: the Infosec Dashboard, listed under Projects."],
    tags: ["Laravel", "Vue.js", "PHP", "HTML"] },
  { bin: 0, label: "NYSTEC", title: "New York State Technology Enterprise Corporation", meta: "IT Intern · May 2025 – Aug 2025 · Albany, NY",
    bullets: ["Handled helpdesk tickets by troubleshooting day-to-day hardware and software issues, setting up laptops and assisting with local software configuration.",
              "Supported office procurement and shipping operations.",
              "Created documentation to improve team organization and standardize inventory tracking."],
    tags: ["IT support", "ITSM", "Documentation"] },
  { bin: 0, label: "Pitt Summer Camps", title: "Pitt Summer Camps and Conferences", meta: "Student Assistant · May 2026 – Aug 2026 · Pittsburgh, PA",
    bullets: ["Provided on-campus support for dorm check-ins.",
              "Facilitated room and building preparations.",
              "Sent and analyzed customer satisfaction surveys."],
    tags: ["University of Pittsburgh"] },

  { bin: 1, label: "NHL Win Probability", title: "NHL Win Probability Model", meta: "Machine learning course project · Team of four",
    body: ["A model that updates each team's chance of winning minute by minute as the game happens."],
    bullets: ["Pulled nine seasons of play-by-play data from the NHL's public API, covering over 11,000 games, then engineered 53 features and trained on about 712,000 minute-level samples.",
              "Trained and compared four models: logistic regression, XGBoost, a neural network and an ensemble combining them.",
              "Reached a test AUC of about 0.82, against 0.59 for a pregame-only baseline, with probabilities calibrated by Platt scaling.",
              "All the models landed close together, so good features mattered more than model choice."],
    tags: ["Python", "PyTorch", "XGBoost", "NumPy", "Pandas"],
    links: [["Repository", "https://github.com/owenokeeffe/NHL_RealTime"]] },
  { bin: 1, label: "Infosec Dashboard", title: "Infosec Dashboard", meta: "Troy Web Consultants · Team of three",
    body: ["A Laravel web application that displays data from three tables for the Troy Web Infosec department."],
    bullets: ["Implemented table search, sort and filtering, and created forms to edit and create models.",
              "Developed and customized responsive Vue.js components to improve the UI.",
              "Built a dynamic breakdown page for detailed data representation and analysis."],
    tags: ["Vue", "Laravel", "MySQL", "Docker", "Asana"] },
  { bin: 1, label: "Bite The World", title: "Bite The World", meta: "Recipe web app · Back end",
    body: ["A recipe web app that lets users upload recipes and view them on a world map."],
    bullets: ["Built a fully functional back end using Spring Boot.",
              "Integrated Firebase for user authentication.",
              "Applied software engineering and project management practices throughout development."],
    tags: ["React", "Spring Boot", "Firebase", "Trello"] },
  { bin: 1, label: "Neighborhood Analysis", title: "Pittsburgh Neighborhood Analysis", meta: "Data analysis · Group of three",
    body: ["A Jupyter Notebook that ranks Pittsburgh neighborhoods using three sub-metrics built from public data."],
    bullets: ["Scored each neighborhood on crime, availability of parks and affordable housing.",
              "Found that Central Northside came out as the best neighborhood on those measures."],
    tags: ["Python", "GeoPandas"] },
  { bin: 1, label: "Entry-Level Job Classifier", title: "Entry-Level Job Classifier", meta: "NLP course project · Team of five · In progress",
    body: ["A text classifier that reads a job posting and predicts whether it is entry-level, built on a Kaggle dataset of about 8,000 job descriptions."],
    bullets: ["Built an n-gram logistic regression baseline that reached 0.78 F1, against 0.67 for a Naive Bayes baseline.",
              "Ran zero-shot and few-shot classification with Gemma 3 through an LLM API on the full dataset and compared it against the baseline models."],
    tags: ["Python", "scikit-learn", "Gemma 3", "LLM APIs", "NLP"] },
  { bin: 1, label: "Flask Chat App", title: "Multi-User Chat App", meta: "Web development course final project",
    body: ["A multi-user chat application."],
    bullets: ["Flask serves the pages and a small JSON API.",
              "Flask-SQLAlchemy stores users and messages in SQLite.",
              "The browser polls for new messages with fetch and updates the page without reloading."],
    tags: ["Flask", "SQLAlchemy", "SQLite", "JavaScript"] },

  { bin: 2, label: "University of Surrey", title: "University of Surrey", meta: "Incoming · Sept 2027 – Sept 2028 · Guildford, UK",
    body: ["MSc in Computer Vision, Robotics and Machine Learning."],
    tags: ["Computer Vision", "Robotics", "Machine Learning"] },
  { bin: 2, label: "University of Pittsburgh", title: "University of Pittsburgh", meta: "Aug 2023 – Apr 2027 · Pittsburgh, PA",
    body: ["Bachelor of Science in Computer Science and Data Science."],
    tags: ["Computer Science", "Data Science"] },
  { bin: 2, label: "Coursework", title: "Relevant Coursework", meta: "University of Pittsburgh",
    body: ["Completed courses, plus three machine learning electives in progress this semester."],
    tags: ["Data Structures and Algorithms", "Machine Learning", "Linear Algebra", "Probability and Statistics", "Database Systems", "Software QA", "Systems Software", "Software Engineering", "Web Development", "Computer Vision", "Natural Language Processing", "Reinforcement Learning"] },

  { bin: 3, label: "Languages", title: "Languages", meta: "Skills",
    tags: ["Python", "Java", "C", "JavaScript", "HTML/CSS", "R", "PHP", "SQL"] },
  { bin: 3, label: "AI/ML", title: "AI/ML", meta: "Skills",
    tags: ["PyTorch", "scikit-learn", "OpenCV", "NumPy", "Pandas", "LLM APIs", "Prompt Engineering"] },
  { bin: 3, label: "Frameworks", title: "Frameworks", meta: "Skills",
    tags: ["React", "Flask", "Node.js", "Spring Boot", "Laravel", "Vue", "Tailwind"] },
  { bin: 3, label: "Developer Tools", title: "Developer Tools", meta: "Skills",
    tags: ["Git", "Docker", "Linux", "Firebase", "PostgreSQL", "Postman", "Asana"] },
  { bin: 3, label: "Testing Tools", title: "Testing Tools", meta: "Skills",
    tags: ["JUnit", "Playwright", "Gherkin", "GitHub Actions", "VisualVM"] },

  { bin: 4, label: "About Me", title: "About Me", meta: "Pittsburgh, PA",
    body: ["I'm a Computer Science and Data Science student at Pitt. Computer vision is what I care about most, especially for sports analytics and more accurate officiating.",
           "That interest started in high school, where I was assistant programming lead on FIRST Team 2791, Shaker Robotics, and it has carried through my coursework and side projects since.",
           "After graduating, I'm heading to the University of Surrey for an MSc in Computer Vision, Robotics and Machine Learning."],
    tags: ["Computer vision", "Sports analytics", "Machine learning"] },
  { bin: 4, label: "Contact", title: "Contact", meta: "Get in touch",
    body: ["Email: edg59@pitt.edu"],
    links: [["Email", "mailto:edg59@pitt.edu"], ["LinkedIn", "https://www.linkedin.com/in/eli-gach-3a16b11a0"], ["GitHub", "https://github.com/EliGach1"]] },
];
// -----------------------------------------------------------------

const SEVERANCE_NOTE = "The design of this site is based on the Macrodata Refinement terminals in the TV show Severance.";
const N = ITEMS.length;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const pad2 = (n) => String(n).padStart(2, "0");
// cheap repeatable pseudo-random number in [0, 1) from two integers
const rand = (a, b) => { const s = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return s - Math.floor(s); };

function App() {
  const [active, setActive] = useState(null);      // { i, rect } of the open item
  const [binned, setBinned] = useState({});        // item index -> true once filed into its bin
  const [openBin, setOpenBin] = useState(null);    // bin whose lid is open right now
  const [litBin, setLitBin] = useState(null);      // bin whose items are highlighted

  const fieldRef = useRef(null);
  const canvasRef = useRef(null);
  const boxRef = useRef(null);
  const hintRef = useRef(null);
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const els = useRef([]);                          // item DOM nodes
  const binEls = useRef([]);                       // bin DOM nodes
  const sim = useRef(null);                        // positions and velocities, kept out of React state
  const size = useRef({ w: 0, h: 0 });
  const pointer = useRef({ x: -9999, y: -9999 });
  const hits = useRef([]);
  const dragged = useRef(false);
  const paused = useRef(false);

  useEffect(() => { paused.current = active !== null; }, [active]);

  // ----- simulation + background digits -----
  useLayoutEffect(() => {
    const field = fieldRef.current, canvas = canvasRef.current, ctx = canvas.getContext("2d");

    function measure() {
      const s = sim.current;
      els.current.forEach((el, i) => { s[i].w = el.offsetWidth; s[i].h = el.offsetHeight; });
    }
    function resize() {
      const w = field.clientWidth, hgt = field.clientHeight, old = size.current;
      const dpr = window.devicePixelRatio || 1;
      canvas.width = w * dpr; canvas.height = hgt * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (sim.current && old.w) {
        sim.current.forEach((p) => { p.x *= w / old.w; p.y *= hgt / old.h; p.hx *= w / old.w; p.hy *= hgt / old.h; });
      }
      size.current = { w, h: hgt, floor: hintRef.current.offsetHeight + 12 };
      if (sim.current) measure();
    }
    function init() {
      const { w, h: hgt } = size.current;
      const cols = w < 600 ? 2 : w < 1000 ? 3 : 4, rows = Math.ceil(N / cols);
      const cw = w / cols, ch = (hgt - size.current.floor) / rows;
      sim.current = ITEMS.map((_, i) => {
        const slot = (i * 7) % N;                  // mix the categories around the field
        const angle = rand(i, 1) * Math.PI * 2, speed = reduceMotion ? 0 : 10 + rand(i, 2) * 8;
        return { cx: (slot % cols + 0.5) * cw + (rand(i, 3) - 0.5) * cw * 0.2,
                 cy: (Math.floor(slot / cols) + 0.5) * ch,
                 vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
                 phase: rand(i, 4) * 6.28, x: 0, y: 0, w: 0, h: 0, gone: false, boost: 0 };
      });
      measure();
      // hx, hy: the spot an item heads back to when its bin is emptied
      sim.current.forEach((p) => { p.x = p.hx = p.cx - p.w / 2; p.y = p.hy = p.cy - p.h / 2; });
    }

    function step(dt) {
      const s = sim.current, { w, h: hgt } = size.current;
      for (const p of s) {
        const k = 1 + p.boost * 14;                  // extra speed just after leaving a bin
        p.x += p.vx * k * dt; p.y += p.vy * k * dt;
        p.boost *= Math.pow(0.05, dt);
        const maxX = Math.max(4, w - p.w - 4), maxY = Math.max(4, hgt - p.h - size.current.floor);
        if (p.x < 4) { p.x = 4; p.vx = Math.abs(p.vx); }
        if (p.x > maxX) { p.x = maxX; p.vx = -Math.abs(p.vx); }
        if (p.y < 4) { p.y = 4; p.vy = Math.abs(p.vy); }
        if (p.y > maxY) { p.y = maxY; p.vy = -Math.abs(p.vy); }
      }
      // labels that touch bounce off each other
      for (let a = 0; a < N; a++) for (let b = a + 1; b < N; b++) {
        const p = s[a], q = s[b];
        if (p.gone || q.gone) continue;
        const dx = (p.x + p.w / 2) - (q.x + q.w / 2), dy = (p.y + p.h / 2) - (q.y + q.h / 2);
        const ox = (p.w + q.w) / 2 + 10 - Math.abs(dx), oy = (p.h + q.h) / 2 + 6 - Math.abs(dy);
        if (ox > 0 && oy > 0) {
          if (ox < oy) { const d = dx >= 0 ? 1 : -1; p.x += d * ox * 0.1; q.x -= d * ox * 0.1; p.vx = d * Math.abs(p.vx); q.vx = -d * Math.abs(q.vx); }
          else         { const d = dy >= 0 ? 1 : -1; p.y += d * oy * 0.1; q.y -= d * oy * 0.1; p.vy = d * Math.abs(p.vy); q.vy = -d * Math.abs(q.vy); }
        }
      }
    }

    function place(t) {
      const s = sim.current, m = pointer.current;
      for (let i = 0; i < N; i++) {
        const p = s[i], el = els.current[i];
        el.style.visibility = p.gone ? "hidden" : "visible";
        const d = Math.hypot(p.x + p.w / 2 - m.x, p.y + p.h / 2 - m.y);
        let scale = 1 + 0.3 * Math.max(0, 1 - d / 170);        // grow near the cursor
        if (el.hasAttribute("data-hit")) scale = 1.3;
        const bob = reduceMotion ? 0 : Math.sin(t * 0.9 + p.phase) * 3;
        el.style.transform = "translate3d(" + p.x + "px," + (p.y + bob) + "px,0) scale(" + scale + ")";
      }
    }

    function drawDigits(t) {
      const { w, h: hgt } = size.current, m = pointer.current, gap = 46;
      ctx.clearRect(0, 0, w, hgt);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      const bottom = hgt - size.current.floor - 6;   // keep digits clear of the text at the bottom
      for (let r = 0; r * gap + 22 < bottom; r++) for (let c = 0; c * gap < w + gap; c++) {
        const ph = rand(c, r) * 6.28;
        const x = c * gap + 20 + (reduceMotion ? 0 : Math.sin(t * 0.7 + ph) * 2.5);
        const y = r * gap + 22 + (reduceMotion ? 0 : Math.cos(t * 0.6 + ph) * 2.5);
        const near = Math.max(0, 1 - Math.hypot(x - m.x, y - m.y) / 130);
        ctx.font = (16 + near * 16) + "px 'IBM Plex Mono', monospace";
        ctx.fillStyle = "rgba(225,243,255," + (0.62 + near * 0.38) + ")";
        ctx.fillText(Math.floor(rand(r, c + 99) * 10), x, y);
      }
    }

    resize(); init(); place(0); drawDigits(0);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    window.addEventListener("resize", resize);

    let raf, last = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!paused.current) step(dt);
      place(now / 1000); drawDigits(now / 1000);
      raf = requestAnimationFrame(frame);
    }
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);

  // ----- open / close -----
  function open(i) {
    setActive({ i, rect: els.current[i].getBoundingClientRect() });
  }
  // closing an item files it into its bin: the lid opens, the label flies down, the meter fills
  function close() {
    const i = active.i, b = ITEMS[i].bin, from = active.rect;
    const done = () => {
      if (sim.current[i].gone) setBinned((s) => ({ ...s, [i]: true }));
      setOpenBin(null);
    };
    setActive(null);
    sim.current[i].gone = true;
    binEls.current[b].focus({ preventScroll: true });
    if (reduceMotion) { done(); return; }
    const to = binEls.current[b].querySelector(".name").getBoundingClientRect();
    const ghost = els.current[i].cloneNode(true);
    ghost.removeAttribute("data-hit");
    ghost.style.cssText = "position:fixed;left:0;top:0;z-index:6;pointer-events:none;visibility:visible;background:none";
    document.body.appendChild(ghost);
    setOpenBin(b);
    const tx = to.left + to.width / 2 - from.width / 2, ty = to.top + to.height / 2 - from.height / 2;
    ghost.animate(
      [{ transform: "translate(" + from.left + "px," + from.top + "px) scale(1.2)", opacity: 1 },
       { transform: "translate(" + tx + "px," + ty + "px) scale(0.3)", opacity: 0.4 }],
      { duration: 800, easing: "cubic-bezier(.5,0,.9,.6)" }
    ).onfinish = () => { ghost.remove(); done(); };
  }

  // double-clicking a bin sends its items back out onto the screen
  function release(b) {
    const f = fieldRef.current.getBoundingClientRect(), br = binEls.current[b].getBoundingClientRect();
    const { h: hgt, floor } = size.current;
    sim.current.forEach((p, i) => {
      if (ITEMS[i].bin !== b || !p.gone) return;
      p.gone = false;
      if (reduceMotion) { p.x = p.hx; p.y = p.hy; return; }
      p.x = br.left + br.width / 2 - f.left - p.w / 2 + (rand(i, 5) - 0.5) * 80;
      p.y = hgt - p.h - floor;
      const dx = p.hx - p.x, dy = p.hy - p.y, d = Math.hypot(dx, dy) || 1, speed = Math.hypot(p.vx, p.vy) || 12;
      p.vx = dx / d * speed; p.vy = dy / d * speed; p.boost = 1;      // head back toward where it started
    });
    setBinned((s) => { const n = { ...s }; ITEMS.forEach((it, i) => { if (it.bin === b) delete n[i]; }); return n; });
    setOpenBin(b);
    setTimeout(() => setOpenBin(null), 600);
  }

  // zoom the panel out of the item that was selected
  useLayoutEffect(() => {
    if (!active) return;
    closeRef.current.focus({ preventScroll: true });
    if (reduceMotion) return;
    const p = panelRef.current.getBoundingClientRect(), r = active.rect;
    const dx = r.left + r.width / 2 - (p.left + p.width / 2);
    const dy = r.top + r.height / 2 - (p.top + p.height / 2);
    panelRef.current.animate(
      [{ transform: "translate(" + dx + "px," + dy + "px) scale(" + r.width / p.width + ")", opacity: 0.4 },
       { transform: "none", opacity: 1 }],
      { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" });
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const onKey = (e) => { if (e.key === "Escape") close(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // ----- drag-select -----
  function local(e) {
    const r = fieldRef.current.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }
  function onPointerDown(e) {
    if (active || e.button !== 0) return;
    const start = local(e), box = boxRef.current;
    dragged.current = false;
    pointer.current = start;

    function move(ev) {
      const p = local(ev);
      pointer.current = p;
      const x = Math.min(start.x, p.x), y = Math.min(start.y, p.y);
      const w = Math.abs(p.x - start.x), hgt = Math.abs(p.y - start.y);
      if (!dragged.current && Math.hypot(w, hgt) < 6) return;
      dragged.current = true;
      box.style.display = "block";
      box.style.transform = "translate(" + x + "px," + y + "px)";
      box.style.width = w + "px"; box.style.height = hgt + "px";
      hits.current = [];
      sim.current.forEach((q, i) => {
        const hit = !q.gone && q.x < x + w && q.x + q.w > x && q.y < y + hgt && q.y + q.h > y;
        els.current[i].toggleAttribute("data-hit", hit);
        if (hit) hits.current.push({ i, d: Math.hypot(q.x + q.w / 2 - (x + w / 2), q.y + q.h / 2 - (y + hgt / 2)) });
      });
    }
    function up() {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      box.style.display = "none";
      els.current.forEach((el) => el.removeAttribute("data-hit"));
      if (dragged.current && hits.current.length) {
        hits.current.sort((a, b) => a.d - b.d);     // several in the box: take the one nearest its center
        open(hits.current[0].i);
      }
      hits.current = [];
      setTimeout(() => { dragged.current = false; }, 0);   // lets the click after a drag be ignored
    }
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  // ----- render -----
  const doneCount = Object.keys(binned).length;
  const item = active ? ITEMS[active.i] : null;

  return h("div", { className: "app" },
    h("header", { className: "top" },
      h("div", { className: "bar" },
        h("span", { className: "fill", style: { width: (doneCount / N * 100) + "%" } }),
        h("div", { className: "who" },
          h("h1", null, "Eli Gach"),
          h("div", { className: "sub" }, "Computer Science and Data Science · University of Pittsburgh")),
        h("div", { className: "count" }, Math.round(doneCount / N * 100) + "% Complete")),
      h("div", { className: "mark", "aria-hidden": "true" }, "EG"),
      h("button", { className: "switch", type: "button", onClick: () => { location.hash = "plain"; } }, "Plain view")),

    h("main", {
        className: "field" + (active ? " paused" : ""), ref: fieldRef,
        onPointerDown,
        onPointerMove: (e) => { pointer.current = local(e); },
        onPointerLeave: () => { pointer.current = { x: -9999, y: -9999 }; } },
      h("canvas", { ref: canvasRef, "aria-hidden": "true" }),
      ITEMS.map((it, i) => h("button", {
          key: i, type: "button",
          ref: (el) => { els.current[i] = el; },
          className: "item" + (litBin === it.bin ? " lit" : ""),
          tabIndex: active || binned[i] ? -1 : 0,
          onClick: () => { if (!dragged.current && !active) open(i); } },
        h("span", { className: "n" }, pad2(it.bin + 1)), it.label)),
      h("div", { className: "box", ref: boxRef }),
      h("div", { className: "hint", ref: hintRef },
        "Drag a box around an item to open it. When you close it, it goes into its bin. Double-click a bin to put its items back.",
        h("br"), SEVERANCE_NOTE),

      item && h("div", { className: "veil", onPointerDown: (e) => { e.stopPropagation(); if (e.target === e.currentTarget) close(); } },
        h("article", { className: "panel", ref: panelRef, role: "dialog", "aria-modal": "true", "aria-label": item.title },
          h("div", { className: "kicker" },
            h("span", null, pad2(item.bin + 1) + " " + BINS[item.bin]),
            h("span", null, "Esc to close")),
          h("h2", null, item.title),
          h("p", { className: "meta" }, item.meta),
          item.body && item.body.map((p, k) => h("p", { key: k }, p)),
          item.bullets && h("ul", { className: "points" }, item.bullets.map((p, k) => h("li", { key: k }, p))),
          item.tags && h("ul", { className: "tags" }, item.tags.map((t) => h("li", { key: t }, t))),
          item.links && h("div", { className: "links" },
            item.links.map(([text, url]) => h("a", { key: url, href: url, target: "_blank", rel: "noopener" }, text + " ↗"))),
          h("button", { className: "close", type: "button", ref: closeRef, onClick: close }, "Close")))),

    h("footer", { className: "bins" },
      BINS.map((name, b) => {
        const total = ITEMS.filter((it) => it.bin === b).length;
        const done = ITEMS.filter((it, i) => it.bin === b && binned[i]).length;
        const pct = Math.round(done / total * 100);
        return h("button", {
            key: b, type: "button",
            ref: (el) => { binEls.current[b] = el; },
            className: "bin" + (openBin === b ? " open" : ""),
            "aria-pressed": litBin === b,
            title: "Click to highlight " + name + " items. Double-click to put them back on screen.",
            onClick: () => setLitBin(litBin === b ? null : b),
            onDoubleClick: () => release(b) },
          h("span", { className: "name" }, h("span", { className: "t" }, name)),
          h("span", { className: "meter" }, h("i", { style: { width: pct + "%" } }), h("b", null, pct + "%")));
      })));
}

// The same ITEMS, laid out as a normal page.
function Entry({ it }) {
  return h("div", null,
    h("h3", null, it.title),
    h("p", { className: "when" }, it.meta),
    it.body && it.body.map((p, k) => h("p", { key: k }, p)),
    it.bullets && h("ul", null, it.bullets.map((p, k) => h("li", { key: k }, p))),
    it.tags && h("ul", { className: "tags" }, it.tags.map((t) => h("li", { key: t }, t))),
    it.links && h("p", null, it.links.map(([text, url], k) =>
      h("a", { key: url, href: url, target: "_blank", rel: "noopener", style: { marginRight: 14 } }, text))));
}

function Plain() {
  const inBin = (b) => ITEMS.filter((it) => it.bin === b);
  const about = ITEMS.find((it) => it.label === "About Me");
  const contact = ITEMS.find((it) => it.label === "Contact");
  const coursework = ITEMS.find((it) => it.label === "Coursework");
  const schools = inBin(2).filter((it) => it !== coursework);
  return h("div", { className: "plain" },
    h("div", { className: "page" },
      h("header", { className: "top" },
        h("div", { className: "bar" },
          h("div", { className: "who" },
            h("h1", null, "Eli Gach"),
            h("div", { className: "sub" }, "Computer Science and Data Science · University of Pittsburgh")),
          h("div", { className: "count" }, "Class of 2027")),
        h("button", { className: "switch", type: "button", onClick: () => { location.hash = "terminal"; } }, "Terminal view")),
      h("p", { className: "contact" },
        contact.links.map(([text, url], k) => [k ? " · " : "",
          h("a", { key: url, href: url, target: "_blank", rel: "noopener" }, text === "Email" ? "edg59@pitt.edu" : text)])),
      about.body.map((p, k) => h("p", { key: k }, p)),

      h("h2", null, h("span", { className: "n" }, "01"), "Experience"),
      inBin(0).map((it) => h(Entry, { key: it.label, it: { ...it, tags: null } })),

      h("h2", null, h("span", { className: "n" }, "02"), "Projects"),
      inBin(1).map((it) => h(Entry, { key: it.label, it })),

      h("h2", null, h("span", { className: "n" }, "03"), "Education"),
      schools.map((school) => h(React.Fragment, { key: school.label },
        h("h3", null, school.title),
        h("p", { className: "when" }, school.meta),
        school.body.map((p, k) => h("p", { key: k }, p)))),
      h("p", null, "Coursework at Pitt: " + coursework.tags.join(", ") + "."),

      h("h2", null, h("span", { className: "n" }, "04"), "Skills"),
      h("ul", { className: "skills" },
        inBin(3).map((it) => h("li", { key: it.label }, h("strong", null, it.title + ": "), it.tags.join(", ")))),
      h("p", { className: "note" }, SEVERANCE_NOTE)));
}

// #plain shows the normal page, anything else shows the terminal
function Root() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const onHash = () => setHash(location.hash);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);
  return hash === "#plain" ? h(Plain) : h(App);
}

ReactDOM.createRoot(document.getElementById("root")).render(h(Root));
