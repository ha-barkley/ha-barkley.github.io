// Search as you type, in the top bar. The index (partials/search/index.html) is one JSON file
// built with the site. It's fetched, with its SRI hash checked, the first time someone uses the
// box. Every word typed must appear in a result, at the start of a word, so "sign" also finds
// "signed". A match in a result's title counts most, then where it is, then its text.
(() => {
  const form = document.querySelector("form.search");
  if (!form || !window.fetch) return;
  const input = form.querySelector("input");
  const list = form.querySelector("#search-results");
  const status = form.querySelector("[role=status]");
  const MAX = 8;
  let index = null, loading = null, results = [], active = -1;
  form.hidden = false;

  const norm = s => s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const startOf = t => new RegExp(`(^|[^\\p{L}\\p{N}])${esc(t)}`, "gu");

  function load() {
    loading = loading || fetch(form.dataset.index, { integrity: form.dataset.integrity })
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => {
        index = data.map(e => ({ ...e, T: norm(e.t), P: norm(e.p), X: norm(e.x) }));
        run();
      })
      .catch(() => { loading = null; say("Search isn't available right now."); });
    return loading;
  }

  function say(msg) { status.textContent = msg; }

  function score(e, terms, phrase) {
    let s = 0;
    for (const re of terms) {
      re.lastIndex = 0; const inT = re.test(e.T);
      re.lastIndex = 0; const inP = re.test(e.P);
      re.lastIndex = 0; const inX = (e.X.match(re) || []).length;
      if (!inT && !inP && !inX) return 0;
      s += (inT ? 30 : 0) + (inP ? 8 : 0) + Math.min(inX, 5);
    }
    if (phrase.includes(" ")) {
      if (e.T.includes(phrase)) s += 40;
      else if (e.X.includes(phrase)) s += 10;
    }
    return s;
  }

  // The text around the first match, with every match marked.
  function snippet(x, words) {
    const terms = words.map(startOf);
    const lower = norm(x);
    let at = -1;
    for (const re of terms) {
      re.lastIndex = 0;
      const m = re.exec(lower);
      if (m && (at < 0 || m.index < at)) at = m.index + m[1].length;
    }
    let from = 0, to = Math.min(x.length, 150);
    if (at > 50) { from = x.lastIndexOf(" ", at - 40) + 1; to = Math.min(x.length, from + 150); }
    let text = x.slice(from, to);
    if (to < x.length) text = text.replace(/\s+\S*$/, "") + " …";
    if (from > 0) text = "… " + text;
    const frag = document.createDocumentFragment();
    const all = new RegExp(`(^|[^\\p{L}\\p{N}])(${words.map(esc).join("|")})`, "giu");
    let last = 0;
    for (const m of text.matchAll(all)) {
      const s = m.index + m[1].length;
      frag.append(text.slice(last, s));
      const mark = document.createElement("mark");
      mark.textContent = m[2];
      frag.append(mark);
      last = s + m[2].length;
    }
    frag.append(text.slice(last));
    return frag;
  }

  function run() {
    const q = norm(input.value).trim();
    const words = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    if (!words.length) return show([]);
    if (!index) { load(); return; }
    const terms = words.map(startOf);
    const phrase = words.join(" ");
    const found = [];
    for (const e of index) {
      const s = score(e, terms, phrase);
      if (s) found.push([s, e]);
    }
    found.sort((a, b) => b[0] - a[0]);
    show(found.slice(0, MAX).map(f => f[1]), words, found.length);
  }

  function show(items, words, total = 0) {
    results = items;
    active = -1;
    input.removeAttribute("aria-activedescendant");
    list.replaceChildren();
    const q = input.value.trim();
    if (!q) { close(); say(""); return; }
    if (!items.length) {
      const li = document.createElement("li");
      li.className = "none";
      li.setAttribute("role", "presentation");
      li.textContent = `Nothing matches "${q}".`;
      list.append(li);
      say(`No results for ${q}.`);
    } else {
      items.forEach((e, i) => {
        const li = document.createElement("li");
        li.id = `search-r${i}`;
        li.setAttribute("role", "option");
        li.setAttribute("aria-selected", "false");
        const a = document.createElement("a");
        a.href = e.u;
        a.tabIndex = -1;
        const t = document.createElement("span"); t.className = "r-t"; t.textContent = e.t;
        const p = document.createElement("span"); p.className = "r-p"; p.textContent = e.p;
        a.append(t, p);
        if (e.x) { const x = document.createElement("span"); x.className = "r-x"; x.append(snippet(e.x, words)); a.append(x); }
        li.append(a);
        list.append(li);
      });
      say(total > items.length ? `${total} results, showing the best ${items.length}.` : `${total} result${total === 1 ? "" : "s"}.`);
    }
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
  }

  function close() {
    list.hidden = true;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
    active = -1;
  }

  function move(to) {
    const opts = list.querySelectorAll("[role=option]");
    if (!opts.length) return;
    if (active >= 0) opts[active].setAttribute("aria-selected", "false");
    active = (to + opts.length) % opts.length;
    opts[active].setAttribute("aria-selected", "true");
    opts[active].scrollIntoView({ block: "nearest" });
    input.setAttribute("aria-activedescendant", opts[active].id);
  }

  function go(i) {
    const e = results[i];
    if (!e) return;
    close();
    input.blur();
    location.href = e.u;
  }

  input.addEventListener("focus", () => { load(); if (input.value.trim()) run(); });
  input.addEventListener("input", run);
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown") { e.preventDefault(); if (list.hidden) run(); move(active + 1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(active - 1); }
    else if (e.key === "Enter") { e.preventDefault(); go(active < 0 ? 0 : active); }
    else if (e.key === "Escape") {
      if (!list.hidden) { e.preventDefault(); close(); }
      else if (input.value) { e.preventDefault(); input.value = ""; say(""); }
      else input.blur();
    }
  });
  // The form can't be sent anywhere (the policy's form-action is 'none'): Enter opens a result.
  form.addEventListener("submit", e => e.preventDefault());
  // Keep the focus in the box while clicking a result, or Safari closes the list before the click.
  list.addEventListener("mousedown", e => e.preventDefault());
  // A click on a result for this same page only changes the hash, so close the list ourselves.
  list.addEventListener("click", e => { if (e.target.closest("a")) { close(); input.blur(); } });
  form.addEventListener("focusout", e => { if (!form.contains(e.relatedTarget)) close(); });

  // "/" anywhere outside a text field jumps to the box.
  document.addEventListener("keydown", e => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (t.closest("input, textarea, select, [contenteditable]") || t.isContentEditable) return;
    e.preventDefault();
    input.focus();
    input.select();
  });
})();
