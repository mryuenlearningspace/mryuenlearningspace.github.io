/*
 * Contents bar for long pages.
 * Builds the menu from every <h2 class="ask"> on the page, keeps a reading
 * progress bar up to date, and jumps to a section without the sticky bar
 * covering the heading.
 * Needs this markup on the page:
 *   <nav class="toc" id="toc" aria-label="Contents">
 *     <div class="tocbar">
 *       <button type="button" class="tocbtn" id="tocBtn" aria-expanded="false" aria-controls="tocList">Contents<span class="ar" aria-hidden="true">&#9662;</span></button>
 *       <div class="tocnow"><span class="cnt" id="tocCnt">Contents</span><span id="tocName"></span></div>
 *     </div>
 *     <div class="prog" role="progressbar" aria-label="How far down the page you are" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="prog"><i id="progFill"></i></div>
 *     <ol class="toclist" id="tocList" hidden></ol>
 *   </nav>
 */
(function () {
  "use strict";

  var toc = document.getElementById("toc");
  if (!toc) return;

  var btn = document.getElementById("tocBtn");
  var list = document.getElementById("tocList");
  var nameEl = document.getElementById("tocName");
  var cntEl = document.getElementById("tocCnt");
  var prog = document.getElementById("prog");
  var fill = document.getElementById("progFill");
  var heads = [].slice.call(document.querySelectorAll("h2.ask"));

  if (!btn || !list || !heads.length) {
    toc.style.display = "none";
    return;
  }

  function clean(text) {
    return (text || "").replace(/\s+/g, " ").trim();
  }

  var links = [];
  heads.forEach(function (h, i) {
    if (!h.id) h.id = "sec-" + (i + 1);
    var text = clean(h.textContent);
    var m = text.match(/^(\d+)[.)]\s+(.*)$/);
    var num = m ? m[1] : String(i + 1);
    var title = m ? m[2] : text;

    var li = document.createElement("li");
    var a = document.createElement("a");
    a.href = "#" + h.id;
    var n = document.createElement("span");
    n.className = "n";
    n.textContent = num;
    a.appendChild(n);
    a.appendChild(document.createTextNode(title));
    li.appendChild(a);
    list.appendChild(li);
    links.push(a);
  });

  function closeMenu() {
    btn.setAttribute("aria-expanded", "false");
    list.hidden = true;
  }

  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    list.hidden = open;
  });

  list.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    e.preventDefault();
    closeMenu();
    var el = document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.pageYOffset - toc.offsetHeight - 10;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top < 0 ? 0 : top, behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + el.id);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
    if (fill) fill.style.width = (pct * 100).toFixed(1) + "%";
    if (prog) prog.setAttribute("aria-valuenow", String(Math.round(pct * 100)));

    var current = 0;
    var line = toc.offsetHeight + 24;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= line) current = i;
    }
    if (nameEl) nameEl.textContent = clean(heads[current].textContent).replace(/^\d+[.)]\s+/, "");
    if (cntEl) cntEl.textContent = "Section " + (current + 1) + " of " + heads.length;
    for (var j = 0; j < links.length; j++) {
      links[j].setAttribute("aria-current", j === current ? "true" : "false");
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
