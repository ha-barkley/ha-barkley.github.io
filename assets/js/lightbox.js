// Full-size screenshots in a native <dialog>. Previous and Next step through the shots in the
// same set (data-set). No library, no HTML strings: only textContent and attributes.
(() => {
  const dlg = document.querySelector("dialog.lightbox");
  if (!dlg) return;
  const img = dlg.querySelector(".lb-img"), cap = dlg.querySelector(".lb-cap"), count = dlg.querySelector(".lb-count");
  const prev = dlg.querySelector(".lb-prev"), next = dlg.querySelector(".lb-next"), nav = dlg.querySelector(".lb-nav");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  let set = [], i = 0;

  function show(k, from) {
    i = (k + set.length) % set.length;
    const a = set[i], thumb = a.querySelector("img");
    img.src = (dark.matches && a.dataset.dark) || a.href;
    img.alt = thumb ? thumb.alt : "";
    const fig = a.closest("figure"), fc = fig && fig.querySelector("figcaption");
    cap.textContent = fc ? fc.textContent : "";
    count.textContent = set.length > 1 ? `${i + 1} of ${set.length}` : "";
    nav.hidden = set.length < 2;
    if (from && !still.matches && img.animate) {
      // Grow from the thumbnail that was clicked.
      const r = from.getBoundingClientRect();
      img.decode().catch(() => {}).then(() => {
        const t = img.getBoundingClientRect();
        if (!t.width) return;
        const dx = r.left + r.width / 2 - (t.left + t.width / 2), dy = r.top + r.height / 2 - (t.top + t.height / 2);
        img.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${r.width / t.width})`, opacity: 0.6 },
                     { transform: "none", opacity: 1 }], { duration: 200, easing: "ease-out" });
      });
    }
  }

  document.addEventListener("click", e => {
    const a = e.target.closest && e.target.closest("a.zoom");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    set = [...document.querySelectorAll(`a.zoom[data-set="${a.dataset.set}"]`)];
    dlg.showModal();
    show(set.indexOf(a), a.querySelector("img"));
  });
  prev.addEventListener("click", () => show(i - 1));
  next.addEventListener("click", () => show(i + 1));
  dlg.querySelector(".lb-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // click outside the image
  dlg.addEventListener("keydown", e => {
    if (set.length < 2) return;
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
  dlg.addEventListener("close", () => { img.removeAttribute("src"); });
})();
