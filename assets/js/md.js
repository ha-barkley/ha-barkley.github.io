// "Copy as Markdown": copies the page as Markdown, to paste into a coding assistant or notes.
// The Markdown is built into the page at build time (the same text as its index.md), so nothing
// is fetched. On a walk-through or the checklist it comes in pieces beside each phase, step and
// row, and only the pieces the page shows are copied: the steps for your answers and target level.
// Steps you ticked are marked done.
(() => {
  const btn = document.querySelector(".md-copy");
  if (!btn) return;
  btn.hidden = false;
  const text = t => t.content.textContent.trim();
  const shown = el => (el.checkVisibility ? el.checkVisibility() : !!el.offsetParent);

  // What the page was showing, so whoever reads the copy knows it isn't every step.
  function context(anyDone) {
    const picks = [...document.querySelectorAll("form.pick fieldset:not(.lv-pick) input:checked")]
      .map(i => (i.labels[0] ? i.labels[0].textContent.trim() : "")).filter(Boolean);
    const t = document.documentElement.dataset.target;
    picks.push(t ? `target level ${t} (steps above it are left out)` : "no target level, so every level is included");
    const file = new URL(document.querySelector(".md-tools a").getAttribute("href"), location.href).href;
    let s = `Copied from the page with these choices: ${picks.join(", ")}.`;
    if (anyDone) s += " Steps marked (done) were ticked as done in the reader's browser.";
    return `${s} Every step is in ${file}`;
  }

  function build() {
    const chunks = [...document.querySelectorAll("template.md-chunk")];
    if (!chunks.length) {
      const full = document.getElementById("md-full");
      return full ? text(full) + "\n" : "";
    }
    let done = {};
    try { done = JSON.parse(localStorage.getItem("hasc-done") || "{}"); } catch (e) { done = {}; }
    const parts = chunks.filter(t => shown(t.parentElement)).map(t => {
      let s = text(t);
      const ticked = !!(t.dataset.step && done[t.dataset.step]);
      if (ticked) s = s.replace(/^- \[ \]/, "- [x]").replace(/^(### .*)$/m, "$1 (done)");
      return { s, ticked, tight: "tight" in t.dataset, head: "head" in t.dataset };
    }).filter(p => p.s);
    const anyDone = parts.some(p => p.ticked);
    let out = "";
    parts.forEach((p, i) => {
      if (i) out += p.tight && parts[i - 1].tight ? "\n" : "\n\n";
      out += p.s;
      if (p.head) out += "\n\n" + context(anyDone);
    });
    return out + "\n";
  }

  btn.addEventListener("click", async () => {
    const md = build();
    try { await navigator.clipboard.writeText(md); btn.textContent = "Copied"; }
    catch (err) {
      // No clipboard access (an older browser, or the page isn't focused): select a copy instead.
      const ta = document.createElement("textarea");
      ta.value = md; ta.setAttribute("readonly", ""); ta.className = "md-fallback";
      document.body.append(ta); ta.select();
      const ok = document.execCommand && document.execCommand("copy");
      ta.remove();
      btn.textContent = ok ? "Copied" : "Couldn't copy";
    }
    setTimeout(() => { btn.textContent = "Copy as Markdown"; }, 1600);
  });
})();
