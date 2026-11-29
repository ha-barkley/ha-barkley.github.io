// Heading links: every heading with an id gets a link icon, shown when you hover the heading.
// Clicking it jumps to the heading and copies the heading's address, so you can send someone
// straight to that part of the page. Without this script the ids still work as links.
(() => {
  const heads = document.querySelectorAll("main h2[id], main h3[id], main h4[id]");
  if (!heads.length) return;
  const svg = "http://www.w3.org/2000/svg";

  // Two chain links, drawn here so the page needs no extra file.
  function icon() {
    const s = document.createElementNS(svg, "svg");
    s.setAttribute("viewBox", "0 0 16 16");
    s.setAttribute("aria-hidden", "true");
    for (const d of ["M6.5 9.5a3 3 0 0 0 4.2 0l2.6-2.6a3 3 0 0 0-4.2-4.2l-.9.9",
                     "M9.5 6.5a3 3 0 0 0-4.2 0L2.7 9.1a3 3 0 0 0 4.2 4.2l.9-.9"]) {
      const p = document.createElementNS(svg, "path");
      p.setAttribute("d", d);
      s.append(p);
    }
    return s;
  }

  // Screen readers hear "Link copied" from here.
  const status = document.createElement("span");
  status.className = "sr";
  status.setAttribute("role", "status");
  document.body.append(status);

  for (const h of heads) {
    const a = document.createElement("a");
    a.className = "hlink";
    a.href = `#${h.id}`;
    a.title = "Copy link to this section";
    a.setAttribute("aria-label", `Copy link to "${h.textContent.trim()}"`);
    a.append(icon());
    h.append(a);
  }

  document.addEventListener("click", async e => {
    const a = e.target.closest("a.hlink");
    if (!a) return;
    // The link itself jumps to the heading and puts it in the address bar, so this only copies.
    // A walk-through keeps its answers in the address (?kind=card), and the copy keeps them too,
    // so whoever opens it sees the same steps.
    const url = location.origin + location.pathname + location.search + a.getAttribute("href");
    let msg = "Link copied";
    try { await navigator.clipboard.writeText(url); }
    catch { msg = "Couldn't copy. The link is in the address bar."; }
    a.dataset.msg = msg.split(".")[0];
    a.classList.add("copied");
    status.textContent = msg;
    clearTimeout(a.timer);
    a.timer = setTimeout(() => { a.classList.remove("copied"); status.textContent = ""; }, 1600);
  });
})();
