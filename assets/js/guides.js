// Security pages: remember ticked controls, the target level and each walk-through's and the
// checklist's answers in this browser (localStorage, nothing is sent anywhere), filter the checklist and the walk-throughs, and copy snippets.
(() => {
  const KEY = "hasc-done", TKEY = "hasc-target", AKEY = "hasc-answers";
  const LEVELS = ["1", "2", "3"], KINDS = ["integration", "card", "app"];
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  };
  let done = {};
  try { done = JSON.parse(store.get(KEY) || "{}"); } catch (e) { done = {}; }
  const save = () => store.set(KEY, JSON.stringify(done));
  // Answers per page ("kind=card&home=org"), so coming back from the sidebar shows your own steps.
  // An address that carries answers, such as a shared link, wins over what's saved.
  let answers = {};
  try { answers = JSON.parse(store.get(AKEY) || "{}"); } catch (e) { answers = {}; }
  const saveAnswers = q => { answers[location.pathname] = q.toString(); store.set(AKEY, JSON.stringify(answers)); };
  const savedAnswers = () => new URLSearchParams(answers[location.pathname] || "");
  const boxes = () => document.querySelectorAll("input[data-step]");
  const root = document.documentElement;
  root.classList.add("js");

  // Every control's level, from its "Level N" badge, as data-level for the CSS.
  function labelLevels(scope) {
    scope.querySelectorAll("ol.steps > li:not([data-level])").forEach(li => {
      const m = (li.querySelector(".lvl") || {}).textContent?.match(/Level (\d)/);
      if (m) li.dataset.level = m[1];
    });
  }
  labelLevels(document);

  // The target level: picked in the bar at the top of every Security page, or by a link with
  // ?level=N. With none picked, every level shows and the bar says so.
  const bar = document.getElementById("target");
  const clear = document.querySelector(".t-clear");
  let target = LEVELS.includes(store.get(TKEY)) ? store.get(TKEY) : null;
  const urlLevel = new URLSearchParams(location.search).get("level");
  if (LEVELS.includes(urlLevel)) { target = urlLevel; store.set(TKEY, target); }

  // The checklist: the kind of project lives in the address, so a link opens the same view, and in
  // this browser, so coming back opens it too.
  const path = document.getElementById("path");
  const picked = name => (path.querySelector(`input[name="${name}"]:checked`) || {}).value;
  function readAddress() {
    let q = new URLSearchParams(location.search);
    if (!q.has("kind")) q = savedAnswers();
    const k = q.get("kind");
    if (KINDS.includes(k)) path.querySelector(`#k-${k}`).checked = true;
    path.querySelector("#k-org").checked = q.get("org") === "1";
  }
  function writeAddress() {
    const q = new URLSearchParams({ level: picked("level"), kind: picked("kind") });
    if (path.querySelector("#k-org").checked) q.set("org", "1");
    history.replaceState(null, "", `${location.pathname}?${q}`);
    q.delete("level"); saveAnswers(q);
  }
  function counts() {
    const kind = picked("kind"), org = path.querySelector("#k-org").checked;
    path.querySelectorAll(".lv").forEach(lv => {
      const rows = [...lv.querySelectorAll(".cl-item")].filter(r =>
        (!r.dataset.kind || r.dataset.kind.split(" ").includes(kind)) &&
        (org || !r.closest(".stage[data-org]")));
      const n = rows.filter(r => done[r.querySelector("input").dataset.step]).length;
      lv.querySelector("[data-prog]").textContent = `${n} of ${rows.length} done`;
      lv.classList.toggle("done", rows.length > 0 && n === rows.length);
    });
  }

  // Walk-throughs: the answers live in the address (?kind=card), and only a question's own
  // answers count. A step shows when its `when` matches and it's at or below the target level;
  // a phase with no steps left is hidden, and each phase counts only the steps it shows.
  const journey = document.getElementById("journey");
  const whenOK = el => !el.dataset.when || el.dataset.when.split(" ").some(pair => {
    const [q, v] = pair.split(":");
    const r = journey.querySelector(`#q-${CSS.escape(q)}-${CSS.escape(v)}`);
    return r && r.checked;
  });
  const levelOK = li => !target || !li.dataset.level || +li.dataset.level <= +target;
  function phaseCounts() {
    if (!journey) return;
    journey.querySelectorAll(".phase").forEach(ph => {
      const ids = whenOK(ph) ? [...ph.querySelectorAll("ol.steps > li")].filter(li => whenOK(li) && levelOK(li))
        .map(li => li.querySelector("input[data-step]").dataset.step) : [];
      ph.classList.toggle("empty", ids.length === 0);
      ph.querySelector("[data-count]").textContent = `${ids.filter(id => done[id]).length} of ${ids.length} done`;
    });
    const out = bar && bar.querySelector(".t-answers");
    if (out) {
      const labels = [...journey.querySelectorAll(".pick input[type=radio]:checked")]
        .map(r => journey.querySelector(`label[for="${r.id}"]`).textContent);
      out.textContent = labels.length ? labels.join(" · ") + " " : "";
      if (labels.length) {
        const a = document.createElement("a"); a.href = "#journey"; a.textContent = "Change";
        out.append(a);
      }
      out.hidden = !labels.length;
    }
  }
  function readAnswers() {
    const url = new URLSearchParams(location.search);
    const fromUrl = [...url.keys()].some(k => journey.querySelector(`input[name="q-${CSS.escape(k)}"]`));
    const q = fromUrl ? url : savedAnswers();
    if (!fromUrl && q.toString()) history.replaceState(null, "", `${location.pathname}?${q}`);
    q.forEach((v, k) => {
      const r = journey.querySelector(`input[type=radio][name="q-${CSS.escape(k)}"][value="${CSS.escape(v)}"]`);
      if (r) r.checked = true;
    });
  }
  function writeAnswers() {
    const q = new URLSearchParams();
    journey.querySelectorAll(".pick input[type=radio]:checked").forEach(r => q.set(r.name.slice(2), r.value));
    history.replaceState(null, "", `${location.pathname}?${q}`);
    saveAnswers(q);
  }
  if (journey) readAnswers();

  function applyTarget() {
    if (target) root.dataset.target = target; else delete root.dataset.target;
    if (bar) {
      bar.hidden = false;
      const note = document.querySelector(".t-saved"); if (note) note.hidden = false;
      bar.classList.toggle("unset", !target);
      bar.querySelectorAll("input[name=target]").forEach(r => { r.checked = r.value === target; });
    }
    if (path) { path.querySelector(`#go${target || "3"}`).checked = true; counts(); }
    phaseCounts();
  }
  function setTarget(l) {
    if (!LEVELS.includes(l)) return;
    target = l; store.set(TKEY, l); applyTarget();
    if (path) writeAddress();
  }

  function sync() {
    boxes().forEach(b => { b.checked = !!done[b.dataset.step]; });
    if (clear) clear.hidden = !Object.values(done).some(Boolean);
    if (path) counts();
    phaseCounts();
  }
  document.addEventListener("change", e => {
    if (e.target.name === "target" || (path && e.target.name === "level")) { setTarget(e.target.value); return; }
    if (path && e.target.closest(".pick")) { writeAddress(); counts(); return; }
    if (journey && e.target.closest("#journey .pick")) { writeAnswers(); phaseCounts(); return; }
    const id = e.target.dataset && e.target.dataset.step;
    if (!id) return;
    done[id] = e.target.checked; save(); sync();
  });
  if (path) {
    readAddress();
    path.addEventListener("click", e => {
      const go = e.target.closest("[data-go]");
      if (go && LEVELS.includes(go.dataset.go)) {
        setTarget(go.dataset.go);
        path.querySelector(`.lv[data-level="${go.dataset.go}"] h2`).scrollIntoView({ block: "start" });
      }
      const show = e.target.closest(".lv-show");
      if (show) show.closest(".lv").classList.add("open");
    });
  }
  // "Clear my ticks", in the bar: for starting on a second project. The level and answers stay.
  if (clear) clear.addEventListener("click", () => {
    const n = Object.values(done).filter(Boolean).length;
    if (!confirm(`Clear the ${n} step${n === 1 ? "" : "s"} you've ticked, on every Security page? This can't be undone.`)) return;
    done = {}; save(); sync();
  });
  applyTarget();
  sync();

  // Copy buttons, delegated so the ones in the side panel work too.
  document.addEventListener("click", async e => {
    const btn = e.target.closest && e.target.closest(".code button");
    if (!btn) return;
    const pre = btn.closest(".code").querySelector("pre");
    try { await navigator.clipboard.writeText(pre.textContent); btn.textContent = "Copied"; }
    catch (err) {
      const r = document.createRange(); r.selectNodeContents(pre);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); btn.textContent = "Selected";
    }
    setTimeout(() => { btn.textContent = "Copy"; }, 1600);
  });

  // The side panel: a link to a page built into this one (an inert <template>) opens that page in
  // a panel, scrolled to the step, so you never leave the page you're on. Walk-throughs carry every
  // control family; family pages carry the attacks page. The panel
  // shows a clone, so its ticks are the same ticks. Back steps through links followed inside it.
  const peek = document.querySelector("dialog.peek");
  if (peek) {
    const body = peek.querySelector(".peek-body"), title = peek.querySelector(".peek-title");
    const back = peek.querySelector(".peek-back"), open = peek.querySelector(".peek-open");
    const still = matchMedia("(prefers-reduced-motion: reduce)");
    const tpl = page => document.querySelector(`template[data-peek="${CSS.escape(page)}"]`);
    let trail = [];   // the pages opened in the panel since it was opened, for Back
    let opener = null; // the link that opened it, which gets focus back on close

    function render({ page, hash }) {
      const t = tpl(page);
      if (body.dataset.page !== page) {
        body.replaceChildren(t.content.cloneNode(true));
        body.dataset.page = page;
        labelLevels(body);
        sync();
      }
      title.textContent = t.dataset.title;
      open.href = page + hash;
      back.hidden = trail.length < 2;
      body.querySelectorAll(".hit").forEach(el => el.classList.remove("hit"));
      const target = hash && body.querySelector(`[id="${CSS.escape(decodeURIComponent(hash.slice(1)))}"]`);
      const row = target && (target.closest("li[data-id]") || target);
      if (!row) { body.scrollTop = 0; return; }
      row.classList.add("hit");
      row.scrollIntoView({ block: "center", behavior: still.matches || !peek.dataset.ready ? "auto" : "smooth" });
    }
    function go(page, hash) {
      if (!peek.open) { trail = []; delete peek.dataset.ready; peek.showModal(); }
      const last = trail[trail.length - 1];
      if (last && last.page === page) last.hash = hash; else trail.push({ page, hash });
      render(trail[trail.length - 1]);
      peek.dataset.ready = "1";
    }

    document.addEventListener("click", e => {
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a === open || !a.closest("main .prose, dialog.peek")) return;
      // A bare #anchor inside the panel points into the guide it's showing.
      const inPanel = a.closest("dialog.peek") && a.getAttribute("href").startsWith("#");
      const url = new URL(a.getAttribute("href"), inPanel ? location.origin + body.dataset.page : location.href);
      if (url.origin !== location.origin) return;
      if (!tpl(url.pathname)) {
        // A link in the panel back to the page underneath closes the panel, then scrolls the page.
        if (peek.open && url.pathname === location.pathname) { opener = null; peek.close(); }
        return;
      }
      e.preventDefault();
      if (!peek.open) opener = a;
      go(url.pathname, url.hash);
    });
    back.addEventListener("click", () => { trail.pop(); render(trail[trail.length - 1]); });
    peek.querySelector(".peek-close").addEventListener("click", () => peek.close());
    peek.addEventListener("click", e => { if (e.target === peek) peek.close(); });   // the dimmed area
    peek.addEventListener("close", () => {
      body.replaceChildren(); delete body.dataset.page; trail = [];
      if (opener) opener.focus({ preventScroll: true });
      opener = null;
    });
  }
  // The browser jumps to the address's #heading before this script shows and hides steps, which
  // can move the heading away, so jump again now.
  if (location.hash) {
    let t = null;
    try { t = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* a malformed hash */ }
    if (t) t.scrollIntoView();
  }
})();
