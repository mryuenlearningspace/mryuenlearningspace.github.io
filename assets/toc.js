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
 * On wide screens the same menu sits in a left column (see style.css); the
 * offset helpers below keep jumps clear of it in both layouts.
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
  /* Chapter mode (the split notes pages): the menu lists every section page of the
     chapter. The links are already in the HTML; scrolling does not change which one
     is current, because the whole page is one section. */
  var chapterMode = toc.getAttribute("data-toc") === "chapter";

  if (!btn || !list || (!heads.length && !chapterMode)) {
    toc.style.display = "none";
    return;
  }

  function isSide() {
    return !!(window.matchMedia && window.matchMedia("(min-width:1024px)").matches);
  }

  /* How far below the top of the viewport a jumped-to heading should sit.
     On phones the sticky bar needs clearing; in the left-column layout a
     small gap is enough. Guide's jump buttons use this same helper. */
  function offset() {
    return isSide() ? 20 : toc.offsetHeight + 10;
  }

  function clean(text) {
    return (text || "").replace(/\s+/g, " ").trim();
  }

  var links = [];
  if (chapterMode) {
    links = [].slice.call(list.querySelectorAll("a"));
  } else {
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
  }

  function closeMenu() {
    btn.setAttribute("aria-expanded", "false");
    list.hidden = true;
  }

  btn.addEventListener("click", function () {
    var open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", open ? "false" : "true");
    list.hidden = open;
  });

  function jump(el, updateHash) {
    if (!el) return;
    var top = el.getBoundingClientRect().top + window.pageYOffset - offset();
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top < 0 ? 0 : top, behavior: reduce ? "auto" : "smooth" });
    if (updateHash !== false && history.replaceState) history.replaceState(null, "", "#" + el.id);
  }

  list.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    if (chapterMode) {
      /* Real links to the other section pages: close the menu, then let the browser go. */
      closeMenu();
      if (a.getAttribute("aria-current") === "true") e.preventDefault();
      return;
    }
    e.preventDefault();
    closeMenu();
    var el = document.getElementById(a.getAttribute("href").slice(1));
    jump(el);
  });

  document.addEventListener("keydown", function (e) {
    var t = e.target, a = document.activeElement;
    if ([t, a].some(function (el) { return el && el.nodeType === 1 && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable === true); })) return;
    if (e.key === "Escape") closeMenu();
  });

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    var pct = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
    if (fill) fill.style.width = (pct * 100).toFixed(1) + "%";
    if (prog) prog.setAttribute("aria-valuenow", String(Math.round(pct * 100)));

    /* Chapter pages are one section each: the current link and the label stay put. */
    if (chapterMode) return;

    var current = 0;
    var line = isSide() ? 130 : toc.offsetHeight + 24;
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

  /* Shared with Ding's guide so its jump buttons land in the same place. */
  window.SiteToc = {
    offset: offset,
    jump: function (id) {
      var el = document.getElementById(id);
      if (el) jump(el);
    }
  };
})();
