/* Ding, the site mascot. One file for the whole site.
   Every page loads it with <script src=".../assets/mascot.js"></script>.
   Games call:
     Mascot.answer(ok, streak)   after every question
     Mascot.timeLow()            when one minute is left
     Mascot.end(accuracy)        on the end screen
   Everything else (greeting, tapping Ding) is automatic.
   Pages that have an entry in assets/guide-data.js load that file first with
   data-page="<page key>" and get Ding as a page-aware guide instead.
   To rename the mascot or change its lines, edit NAME and LINES below. */
(function () {
  var NAME = "Ding";

  var LINES = {
    greetStart: ["Hi, I'm " + NAME + "! Type your name and let's go.", "Ready? Ding ding, here we go!", "Hello! I'm " + NAME + ". The clock starts when you press Start."],
    greetPick: ["Hi, I'm " + NAME + "! Pick a card to start.", "Ding ding! Which one shall we do?", "Hello! Tap a card. I'll be here."],
    greetPlain: ["Hi, I'm " + NAME + "!", "Ding! Welcome back."],
    right1: ["Ding! Correct.", "Nice one!", "That's the one.", "Spot on!"],
    right2: ["Two in a row! Ding ding.", "Double ding!"],
    right3: ["Three in a row. You're on a roll!", "Hat trick! Keep ringing."],
    right5: ["Five in a row! Unstoppable.", "The bell won't stop ringing for you."],
    right8: ["Eight in a row. Someone stop this student!", "Ding ding ding! Legendary."],
    right12: ["Twelve in a row. Are you a dictionary?", "I am out of bells. Keep going!"],
    wrong1: ["Almost! Read the feedback below.", "Not quite. Mistakes are how the brain learns.", "Close! The next one is yours."],
    wrong2: ["Two in a row. Breathe, then open the help.", "Tricky one. Tap me if you want the rules."],
    wrong3: ["Three misses. No panic: open the help.", "Let's slow down. Take your time with the next question."],
    wrong5: ["Still stuck? Tap me and I'll open the help.", "You are not failing, you are collecting data. One more try."],
    timeLow: ["One minute left! Go go go.", "The bell is about to ring!", "Last minute. Finish strong!"],
    endHigh: ["Legend! Ding ding ding!", "Outstanding. Take a bow!"],
    endGood: ["Sharp work today!", "Nice! That is a solid score."],
    endMid: ["Steady climb. Play again to beat it!", "Good effort. One more round?"],
    endLow: ["Fresh start! Every expert was once a beginner.", "Rough round, but you finished. That counts."],
    tapRules: ["Help is open. Take a look!", "Here is some help. No rush."],
    tapIdle: ["Need a hint? I am a bell, not a magician.", "You are doing great. Keep going!", "Ding ding! Still here.", "Tip: read the question twice."]
  };

  var CSS = [
    "#ding{position:fixed;right:10px;bottom:10px;z-index:60;display:flex;flex-direction:column;align-items:flex-end;gap:6px;pointer-events:none;font-family:inherit}",
    "#ding.lift{bottom:150px}",
    "#ding .ding-bubble{position:relative;background:#fff;color:#1a1d33;border:2px solid #1b2433;border-radius:14px;padding:8px 12px;font-size:14px;line-height:1.35;max-width:210px;text-align:left;box-shadow:0 6px 18px rgba(0,0,0,.28);opacity:0;transform:translateY(6px) scale(.96);transition:opacity .2s,transform .2s}",
    "#ding .ding-bubble.on{opacity:1;transform:none}",
    "#ding .ding-bubble:after{content:'';position:absolute;right:24px;bottom:-9px;width:12px;height:12px;background:#fff;border-right:2px solid #1b2433;border-bottom:2px solid #1b2433;transform:rotate(45deg)}",
    "#ding.guide-mode .ding-bubble{display:none!important}",
    "#ding .ding-body{pointer-events:auto;width:58px;height:auto;background:none;border:0;padding:0;margin:0;cursor:pointer;animation:ding-bob 3.4s ease-in-out infinite}",
    "#ding .ding-body svg{display:block;width:100%;height:auto;overflow:visible}",
    "#ding .face,#ding .arms-up,#ding .sparkles{display:none}",
    "#ding.m-idle .f-idle,#ding.m-happy .f-happy,#ding.m-cheer .f-cheer,#ding.m-comfort .f-comfort,#ding.m-alert .f-alert{display:inline}",
    "#ding.m-cheer .arms-up{display:inline}",
    "#ding.m-cheer .arms-rest{display:none}",
    "#ding.m-cheer .sparkles{display:inline}",
    "#ding.m-idle .ding-body{animation:ding-bob 3.4s ease-in-out infinite}",
    "#ding.m-happy .ding-body{animation:ding-hop .5s ease-in-out 2}",
    "#ding.m-cheer .ding-body{animation:ding-hop .45s ease-in-out 3}",
    "#ding.m-comfort .ding-body{animation:ding-wobble .7s ease-in-out 1}",
    "#ding.m-alert .ding-body{animation:ding-wobble .5s ease-in-out 2}",
    "#ding .eye{transform-box:fill-box;transform-origin:center;animation:ding-blink 4.2s infinite}",
    "#ding .star{transform-box:fill-box;transform-origin:center;animation:ding-pop .5s ease-out both}",
    "#ding .star.s2{animation-delay:.12s}#ding .star.s3{animation-delay:.24s}",
    "@keyframes ding-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}",
    "@keyframes ding-hop{0%,100%{transform:translateY(0) scale(1)}40%{transform:translateY(-14px) scale(1.06)}70%{transform:translateY(0) scale(.97)}}",
    "@keyframes ding-wobble{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}",
    "@keyframes ding-blink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.12)}}",
    "@keyframes ding-pop{0%{transform:scale(0) rotate(0)}60%{transform:scale(1.25) rotate(25deg)}100%{transform:scale(1) rotate(0)}}",
    "#app{padding-bottom:124px!important}",
    ".wrap{padding-bottom:132px!important}",
    ".overlay{padding-bottom:132px!important}",
    "@media (max-width:640px){#btn-next,#bNext{width:calc(100% - 76px)}}",
    "@media (prefers-reduced-motion:reduce){#ding .ding-body,#ding .eye,#ding .star{animation:none!important}}",
    /* Ding's guide card: white, ink border, accent label, pill buttons. */
    "#ding .guide{pointer-events:auto;display:none;position:relative;width:260px;max-width:calc(100vw - 20px);max-height:calc(100vh - 190px);overflow-y:auto;background:#fff;color:var(--ink,#1b2230);border:2px solid var(--ink,#1b2230);border-radius:16px;padding:12px 14px 14px;box-shadow:0 10px 26px rgba(27,34,48,.18);text-align:left;font-family:inherit;line-height:1.45;-webkit-overflow-scrolling:touch}",
    "#ding .guide.on{display:block}",
    "#ding .guide .g-k{font-size:11px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--accent,#2450d8);margin:0 26px 4px 0;line-height:1.35}",
    "#ding .guide .g-close{position:absolute;top:6px;right:6px;width:32px;height:32px;border:0;border-radius:999px;background:var(--accent-soft,#e9eeff);color:var(--ink,#1b2230);font:inherit;font-size:18px;font-weight:800;line-height:1;cursor:pointer;padding:0}",
    "#ding .guide .g-line p{margin:0 0 10px;font-size:14.5px;line-height:1.45}",
    "#ding .guide .g-line{font-size:14.5px;line-height:1.45;margin:0 0 10px}",
    "#ding .guide .g-q{font-weight:800;margin:8px 0 6px;font-size:14.5px;line-height:1.45}",
    "#ding .guide .g-opts,#ding .guide .g-actions{display:flex;flex-wrap:wrap;gap:6px}",
    "#ding .guide .g-actions{margin:0 0 10px}",
    "#ding .guide button.g-btn{font:inherit;font-size:13px;font-weight:800;line-height:1.25;border:0;border-radius:999px;padding:8px 12px;min-height:34px;cursor:pointer;background:var(--accent-soft,#e9eeff);color:var(--accent-ink,var(--accent,#2450d8))}",
    "#ding .guide button.g-btn.main{background:var(--accent,#2450d8);color:#fff}",
    "#ding .guide button.g-btn:disabled{opacity:.8;cursor:default}",
    "#ding .guide .g-btn:focus-visible,#ding .guide .g-close:focus-visible{outline:3px solid var(--ink,#1b2230);outline-offset:2px}",
    "#ding .guide .g-reply{background:var(--accent-soft,#e9eeff);border-radius:12px;padding:8px 10px;font-size:14px;line-height:1.45;margin-top:8px;color:var(--ink,#1b2230)}",
    "#ding .guide .g-done{background:#fff6dc;border-left:4px solid var(--gold,#f2b632);border-radius:8px;padding:8px 10px;font-size:14px;font-weight:700;line-height:1.45;margin:8px 0 0}",
    "#ding .guide .g-live{position:absolute!important;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}",
    "@media (prefers-reduced-motion:reduce){#ding .guide{scroll-behavior:auto}}"
  ].join("");

  var SVG = [
    '<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="' + NAME + ', the bell mascot">',
    '<g fill="none" stroke="#1b2433" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">',
    '<g class="sparkles">',
    '<path class="star s1" d="M12 26 L15 34 L23 34 L16 39 L19 47 L12 42 L5 47 L8 39 L1 34 L9 34 Z" fill="#f5b942"/>',
    '<path class="star s2" d="M108 20 L111 28 L119 28 L112 33 L115 41 L108 36 L101 41 L104 33 L97 28 L105 28 Z" fill="#7c5cf0"/>',
    '<path class="star s3" d="M60 0 L62 6 L68 6 L63 10 L65 16 L60 12 L55 16 L57 10 L52 6 L58 6 Z" fill="#f5b942"/>',
    '</g>',
    '<path d="M48 114 L46 130"/><path d="M72 114 L74 130"/>',
    '<ellipse cx="42" cy="133" rx="9" ry="5" fill="#1b2433"/>',
    '<ellipse cx="78" cy="133" rx="9" ry="5" fill="#1b2433"/>',
    '<g class="arms-rest">',
    '<path d="M30 74 C20 74 14 68 12 58"/><circle cx="12" cy="54" r="5" fill="#f5b942"/>',
    '<path d="M90 74 C100 74 106 68 108 58"/><circle cx="108" cy="54" r="5" fill="#f5b942"/>',
    '</g>',
    '<g class="arms-up">',
    '<path d="M30 72 C20 62 16 48 16 36"/><circle cx="16" cy="32" r="5" fill="#f5b942"/>',
    '<path d="M90 72 C100 62 104 48 104 36"/><circle cx="104" cy="32" r="5" fill="#f5b942"/>',
    '</g>',
    '<circle cx="60" cy="8" r="6" fill="#e0a52e"/>',
    '<path d="M60 10 C38 10 28 36 28 60 C28 82 22 92 12 102 L108 102 C98 92 92 82 92 60 C92 36 82 10 60 10 Z" fill="#f5b942"/>',
    '<path d="M42 30 C36 40 34 52 34 64" stroke="#fff3c4" stroke-width="5"/>',
    '<path d="M8 102 L112 102 C112 111 106 116 98 116 L22 116 C14 116 8 111 8 102 Z" fill="#e0a52e"/>',
    '<circle cx="60" cy="122" r="8" fill="#c98a1a"/>',
    '<g class="face f-idle">',
    '<circle class="eye" cx="46" cy="58" r="6" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="58" r="6" fill="#1b2433" stroke="none"/>',
    '<path d="M50 74 C56 82 64 82 70 74"/>',
    '</g>',
    '<g class="face f-happy">',
    '<path d="M39 62 C43 52 51 52 55 62"/><path d="M65 62 C69 52 77 52 81 62"/>',
    '<path d="M46 72 C54 86 66 86 74 72"/>',
    '<circle cx="36" cy="70" r="5" fill="#f7a6a0" stroke="none"/><circle cx="84" cy="70" r="5" fill="#f7a6a0" stroke="none"/>',
    '</g>',
    '<g class="face f-cheer">',
    '<path d="M39 62 C43 52 51 52 55 62"/><path d="M65 62 C69 52 77 52 81 62"/>',
    '<path d="M47 70 C52 90 68 90 73 70 Z" fill="#a3271f"/>',
    '<circle cx="36" cy="70" r="5" fill="#f7a6a0" stroke="none"/><circle cx="84" cy="70" r="5" fill="#f7a6a0" stroke="none"/>',
    '</g>',
    '<g class="face f-comfort">',
    '<path d="M38 50 L52 46"/><path d="M82 50 L68 46"/>',
    '<circle class="eye" cx="46" cy="60" r="5" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="60" r="5" fill="#1b2433" stroke="none"/>',
    '<path d="M52 78 C56 75 64 75 68 78"/>',
    '<path d="M92 34 C96 42 96 46 92 48 C88 46 88 42 92 34 Z" fill="#8fd0f5" stroke="none"/>',
    '</g>',
    '<g class="face f-alert">',
    '<circle class="eye" cx="46" cy="58" r="8" fill="#ffffff"/><circle cx="46" cy="58" r="4" fill="#1b2433" stroke="none"/>',
    '<circle class="eye" cx="74" cy="58" r="8" fill="#ffffff"/><circle cx="74" cy="58" r="4" fill="#1b2433" stroke="none"/>',
    '<ellipse cx="60" cy="78" rx="5" ry="6" fill="#a3271f"/>',
    '</g>',
    '</g>',
    '</svg>'
  ].join("");

  /* Guide mode: only when guide-data.js is loaded with a data-page that has an entry. */
  var guideScript = document.querySelector('script[src$="assets/guide-data.js"][data-page]');
  var guidePage = guideScript ? guideScript.getAttribute("data-page") : "";
  var guideEntry = guidePage && window.DING_GUIDE && window.DING_GUIDE[guidePage];
  var inGuide = !!guideEntry;
  /* Split notes pages: one section per page. Ding shows that section's prompt as the
     page's prompt, and never the chapter intro (which belongs to the landing page). */
  var onSectionPage = !!(inGuide && document.body && document.body.classList && document.body.classList.contains("section-page"));
  var sectionPageId = onSectionPage ? (document.body.getAttribute("data-section") || "") : "";

  var root = null, bubble = null, timer = null, wrongRun = 0, asked = 0, bellBtn = null;

  /* Guide state */
  var guideEl = null, gKick = null, gLine = null, gBody = null, gLive = null;
  var guideHeads = [], guideStarted = false, cardOn = false;
  var currentKey = "", currentId = "", currentCfg = null;
  var lastShownAt = 0, pendingId = null, watchTimer = null, introTimer = null, noticeTimer = null, noticeSeq = 0;
  var gTimer = null, gDoneSlot = null;

  /* Guide notices. The wording lives in assets/guide-data.js (DING_NOTICE, DING_TRANSLATED)
     so it can be edited in one place. Pages without those lines simply show nothing extra. */
  var guideLang = "en";
  var NOTICE_KEY = "ding:guide:session-notice";
  var NOTICE_TEXT = (inGuide && typeof window.DING_NOTICE === "string") ? window.DING_NOTICE : "";
  var TRANSLATED_TEXT = (inGuide && typeof window.DING_TRANSLATED === "string") ? window.DING_TRANSLATED : "";
  var noticePending = false, noticeGiven = false, translatedShown = false, translateObs = null;

  function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

  function setMood(mood) {
    if (!root) return;
    root.className = root.className.replace(/\bm-[a-z]+\b/g, "").replace(/\s+/g, " ").trim();
    root.classList.add("m-" + mood);
  }

  function say(text, mood, ms) {
    if (inGuide) { guideSay(text, mood, ms); return; }
    if (!root) return;
    bubble.textContent = text;
    bubble.classList.add("on");
    setMood(mood || "idle");
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      bubble.classList.remove("on");
      setMood("idle");
    }, ms || 2800);
  }

  function visible(el) { return !!el && el.getClientRects().length > 0; }

  function openRules() {
    var boxes = document.querySelectorAll("details");
    for (var i = 0; i < boxes.length; i++) {
      var d = boxes[i];
      if (visible(d)) {
        d.open = true;
        if (d.scrollIntoView) d.scrollIntoView({ block: "nearest" });
        return true;
      }
    }
    var ids = ["bWords", "bHelp", "bHelp2"];
    for (var j = 0; j < ids.length; j++) {
      var b = document.getElementById(ids[j]);
      if (visible(b)) { b.click(); return true; }
    }
    var all = document.querySelectorAll("button");
    for (var k = 0; k < all.length; k++) {
      var t = (all[k].textContent || "").toLowerCase();
      if (/close/.test(t)) continue;
      if (/(show the word list|show the rules|grammar help|word list|rules)/.test(t) && visible(all[k])) {
        all[k].click();
        return true;
      }
    }
    return false;
  }

  function syncLift() {
    if (!root) return;
    var cam = document.getElementById("cam");
    var covering = document.querySelector(".overlay.show");
    var show = !!cam && !covering && cam.getClientRects().length > 0;
    if (show) root.classList.add("lift"); else root.classList.remove("lift");
  }

  /* ---------- Guide helpers ---------- */

  function sGet(k) {
    try { return window.sessionStorage.getItem("ding:guide:" + guidePage + ":" + k); } catch (e) { return null; }
  }
  function sSet(k, v) {
    try { window.sessionStorage.setItem("ding:guide:" + guidePage + ":" + k, v); } catch (e) { /* private mode: prompts simply repeat */ }
  }
  function getMap(k) {
    try { return JSON.parse(sGet(k) || "{}") || {}; } catch (e) { return {}; }
  }
  function setMap(k, m) { sSet(k, JSON.stringify(m)); }
  function cleanText(text) { return (text || "").replace(/\s+/g, " ").trim(); }
  function headingTitle(h) { return cleanText(h.textContent).replace(/^\d+[.)]\s+/, ""); }
  function headingIndex(id) {
    for (var i = 0; i < guideHeads.length; i++) if (guideHeads[i].id === id) return i;
    return -1;
  }
  function tocIsOpen() {
    var b = document.getElementById("tocBtn");
    return !!(b && b.getAttribute("aria-expanded") === "true");
  }

  /* Session-wide notice flag. Unlike sGet/sSet, this key is not tied to one page, so the
     notice appears on the first guide page of the visit only. */
  function sessionNoticeSeen() {
    try { return !!window.sessionStorage.getItem(NOTICE_KEY); } catch (e) { return false; }
  }
  function markSessionNotice() {
    try { window.sessionStorage.setItem(NOTICE_KEY, "1"); } catch (e) { /* private mode: once per page load */ }
  }

  function noticeMs(text) {
    return Math.max(5200, Math.min(12000, (text || "").length * 70));
  }

  /* A short notice card: same card, close button and polite live region as the guide. */
  function showNotice(text, ms) {
    if (!text || !guideStarted || !guideEl) return false;
    guideSay(text, "happy", ms || noticeMs(text));
    return true;
  }

  function showSessionNotice() {
    if (noticeGiven || !NOTICE_TEXT || !guideStarted || !guideEl) return false;
    noticeGiven = true;
    markSessionNotice();
    return showNotice(NOTICE_TEXT);
  }

  /* Translation can still happen through an extension or a separate tool. Look for the
     cheap, well-known signs Google Translate leaves behind. */
  function hasVerticalAlignFont() {
    if (!document.body) return false;
    var fonts = document.body.getElementsByTagName("font");
    for (var i = 0; i < fonts.length; i++) {
      var st = fonts[i].getAttribute("style") || "";
      if (/vertical-align\s*:/i.test(st)) return true;
    }
    return false;
  }

  function pageLooksTranslated() {
    var html = document.documentElement;
    if (!html) return false;
    var cls = html.getAttribute("class") || "";
    if (/(^|\s)translated/.test(cls)) return true;
    if (html.getAttribute("lang") !== guideLang) return true;
    return hasVerticalAlignFont();
  }

  function stopTranslateWatch() {
    if (translateObs) {
      try { translateObs.disconnect(); } catch (e) { /* already gone */ }
      translateObs = null;
    }
  }

  function showTranslatedNotice() {
    if (translatedShown || !TRANSLATED_TEXT) { stopTranslateWatch(); return; }
    /* Once per page load: mark it and stop watching before the card changes the page. */
    translatedShown = true;
    stopTranslateWatch();
    showNotice(TRANSLATED_TEXT);
  }

  function checkTranslation() {
    if (translatedShown) { stopTranslateWatch(); return; }
    if (pageLooksTranslated()) showTranslatedNotice();
  }

  function startTranslateWatch() {
    if (translatedShown || !TRANSLATED_TEXT) return;
    if (pageLooksTranslated()) { showTranslatedNotice(); return; }
    if (!window.MutationObserver || !document.documentElement || !document.body) return;
    translateObs = new MutationObserver(checkTranslation);
    /* Class or lang change on <html>; injected <font style="vertical-align: ..."> or wrappers in the body. */
    translateObs.observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "lang", "style"] });
    translateObs.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  }

  function clearGuideTimer() {
    if (gTimer) { clearInterval(gTimer); gTimer = null; }
  }

  function hideCard() {
    if (!cardOn || !guideEl) return;
    if (introTimer) { clearTimeout(introTimer); introTimer = null; }
    if (noticeTimer) { clearTimeout(noticeTimer); noticeTimer = null; }
    clearGuideTimer();
    guideEl.classList.remove("on");
    cardOn = false;
    setMood("idle");
  }

  function baseCard(kicker, line, mood) {
    clearGuideTimer();
    gKick.textContent = kicker || "";
    gLine.textContent = line || "";
    gBody.innerHTML = "";
    gLive.textContent = line || "";
    gDoneSlot = null;
    guideEl.classList.add("on");
    cardOn = true;
    lastShownAt = Date.now();
    setMood(mood || "happy");
  }

  function showIntro() {
    if (!guideStarted || !guideEl) return;
    currentKey = "intro"; currentId = ""; currentCfg = null;
    baseCard("Ding's tip", guideEntry.intro, "happy");
    if (introTimer) clearTimeout(introTimer);
    introTimer = setTimeout(function () {
      if (cardOn && currentKey === "intro") hideCard();
    }, 7000);
  }

  function showSectionPrompt(id) {
    var cfg = guideEntry.sections && guideEntry.sections[id];
    if (!cfg) return false;
    var idx = headingIndex(id);
    var h = idx >= 0 ? guideHeads[idx] : null;
    /* On a split section page this is the only heading, so take the section
       number from its id (s2 -> 2) instead of its position in this short page. */
    var num = idx + 1;
    if (onSectionPage) {
      var sm = /^s(\d+)$/.exec(id || "");
      if (sm) num = Number(sm[1]);
    }
    currentKey = "section"; currentId = id; currentCfg = cfg;
    var title = h ? headingTitle(h) : "";
    baseCard("Section " + num + (title ? " · " + title : ""), cfg.say || "", "happy");
    renderSectionBody(cfg, id);

    var seen = getMap("seen");
    if (!seen[id]) { seen[id] = 1; setMap("seen", seen); }
    return true;
  }

  function renderSectionBody(cfg, id) {
    if (cfg.actions && cfg.actions.length) {
      var acts = document.createElement("div");
      acts.className = "g-actions";
      cfg.actions.forEach(function (action) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "g-btn" + (action.timer ? " main" : "");
        b.textContent = action.label;
        b.addEventListener("click", function () {
          if (action.timer) { startCardTimer(action, b); return; }
          if (action.jump) {
            hideCard();
            /* Split notes pages: a jump to another section opens that section's page. */
            if (onSectionPage) {
              var jm = /^s(\d+)$/.exec(action.jump || "");
              if (jm && action.jump !== sectionPageId) {
                window.location.href = jm[1] + ".html";
                return;
              }
            }
            if (window.SiteToc && window.SiteToc.jump) window.SiteToc.jump(action.jump);
            else jumpFallback(action.jump);
          }
        });
        acts.appendChild(b);
      });
      gBody.appendChild(acts);
    }
    gDoneSlot = document.createElement("p");
    gDoneSlot.className = "g-done";
    gDoneSlot.hidden = true;
    gBody.appendChild(gDoneSlot);

    if (cfg.check) {
      var wrap = document.createElement("div");
      wrap.className = "g-check";
      renderCheck(wrap, cfg.check, id);
      gBody.appendChild(wrap);
    }
  }

  function renderCheck(wrap, check, id) {
    wrap.innerHTML = "";
    var q = document.createElement("p");
    q.className = "g-q";
    q.textContent = check.q;
    wrap.appendChild(q);

    var checks = getMap("checks");
    var answered = checks[id];
    if (answered !== undefined && answered !== null) {
      var opt = check.options[answered];
      var reply = document.createElement("div");
      reply.className = "g-reply";
      reply.textContent = opt ? opt.reply : "";
      wrap.appendChild(reply);
      return;
    }

    var opts = document.createElement("div");
    opts.className = "g-opts";
    check.options.forEach(function (opt, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "g-btn";
      b.textContent = opt.label;
      b.addEventListener("click", function () {
        var cks = getMap("checks");
        cks[id] = i;
        setMap("checks", cks);
        var sn = getMap("seen");
        sn[id] = 1;
        setMap("seen", sn);
        renderCheck(wrap, check, id);
        gLive.textContent = opt.reply;
        setMood("happy");
      });
      opts.appendChild(b);
    });
    wrap.appendChild(opts);
  }

  function startCardTimer(action, btn) {
    if (gTimer) return;
    var remain = Math.max(1, Number(action.timer) || 1);
    btn.disabled = true;
    function paint() { btn.textContent = remain + "s"; }
    paint();
    gTimer = setInterval(function () {
      remain--;
      if (remain <= 0) {
        clearInterval(gTimer); gTimer = null;
        btn.textContent = "Done";
        btn.disabled = true;
        if (gDoneSlot) {
          gDoneSlot.hidden = false;
          gDoneSlot.textContent = action.done || "Time.";
        }
        gLive.textContent = action.done || "Time.";
        setMood("alert");
        return;
      }
      paint();
    }, 1000);
  }

  function jumpFallback(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var toc = document.getElementById("toc");
    var side = toc && window.matchMedia && window.matchMedia("(min-width:1024px)").matches;
    var off = toc ? (side ? 20 : toc.offsetHeight + 10) : 16;
    var top = el.getBoundingClientRect().top + window.pageYOffset - off;
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: top < 0 ? 0 : top, behavior: reduce ? "auto" : "smooth" });
    if (history.replaceState) history.replaceState(null, "", "#" + id);
  }

  function currentSectionIndex() {
    if (!guideHeads.length) return -1;
    var toc = document.getElementById("toc");
    var side = toc && window.matchMedia && window.matchMedia("(min-width:1024px)").matches;
    var line = toc ? (side ? 130 : toc.offsetHeight + 24) : 130;
    var idx = 0;
    for (var i = 0; i < guideHeads.length; i++) {
      if (guideHeads[i].getBoundingClientRect().top <= line) idx = i;
    }
    /* At the very bottom the last heading may sit below the reading line because
       the page cannot scroll further; it is still the section being read. */
    if (window.innerHeight + window.pageYOffset >= document.documentElement.scrollHeight - 4) {
      idx = guideHeads.length - 1;
    }
    return idx;
  }

  function showCurrentPrompt() {
    if (!guideStarted || !guideEl) return;
    /* Never lay the card over an open contents list: close the list first. */
    if (tocIsOpen()) {
      var tb = document.getElementById("tocBtn");
      if (tb) tb.click();
    }
    /* Section pages show only their own section prompt; no chapter intro, and nothing
       at all when that section has no prompt. */
    if (onSectionPage) {
      var sid = sectionPageId || (guideHeads[0] && guideHeads[0].id) || "";
      if (sid && guideEntry.sections && guideEntry.sections[sid]) {
        showSectionPrompt(sid);
      } else {
        hideCard();
      }
      return;
    }
    var idx = currentSectionIndex();
    if (idx >= 0) {
      var h = guideHeads[idx];
      if (h.id && guideEntry.sections && guideEntry.sections[h.id]) {
        if (showSectionPrompt(h.id)) return;
      }
    }
    showIntro();
  }

  function maybeShowPending() {
    if (cardOn || !guideStarted || !guideEl) return;
    if (Date.now() - lastShownAt < 5000) return;
    if (tocIsOpen()) return;
    if (noticePending) {
      noticePending = false;
      if (showSessionNotice()) return;
    }
    if (!pendingId) return;
    var cfg = guideEntry.sections && guideEntry.sections[pendingId];
    if (!cfg) { pendingId = null; return; }
    var seen = getMap("seen"), checks = getMap("checks");
    if (seen[pendingId] || (cfg.check && checks[pendingId] !== undefined)) { pendingId = null; return; }
    var id = pendingId;
    pendingId = null;
    showSectionPrompt(id);
  }

  function setupObserver() {
    if (!("IntersectionObserver" in window)) return;
    var sections = guideEntry.sections || {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var id = en.target.id;
        if (!id || !sections[id]) return;
        var seen = getMap("seen"), checks = getMap("checks");
        if (seen[id]) return;
        if (sections[id].check && checks[id] !== undefined) return;
        pendingId = id;
        maybeShowPending();
      });
    }, { rootMargin: "0px 0px -58% 0px", threshold: 0 });
    guideHeads.forEach(function (h) { if (h.id && sections[h.id]) obs.observe(h); });
  }

  function guideSay(text, mood, ms) {
    if (!guideStarted || !guideEl) return;
    noticeSeq++;
    var seq = noticeSeq;
    if (introTimer) { clearTimeout(introTimer); introTimer = null; }
    currentKey = "notice"; currentId = ""; currentCfg = null;
    baseCard("Ding says", text, mood || "happy");
    if (noticeTimer) clearTimeout(noticeTimer);
    noticeTimer = setTimeout(function () {
      if (cardOn && currentKey === "notice" && seq === noticeSeq) hideCard();
    }, ms || 3200);
  }

  function buildGuide() {
    guideEl = document.createElement("div");
    guideEl.className = "guide";
    guideEl.setAttribute("role", "group");
    guideEl.setAttribute("aria-label", "Ding's guide for this page");
    guideEl.innerHTML = '<button type="button" class="g-close" aria-label="Close Ding\'s guide">&times;</button>' +
      '<div class="g-k"></div><div class="g-line"></div><div class="g-body"></div>' +
      '<div class="g-live" role="status" aria-live="polite"></div>';
    gKick = guideEl.querySelector(".g-k");
    gLine = guideEl.querySelector(".g-line");
    gBody = guideEl.querySelector(".g-body");
    gLive = guideEl.querySelector(".g-live");
    root.insertBefore(guideEl, bellBtn);

    guideEl.querySelector(".g-close").addEventListener("click", function () {
      hideCard();
      if (bellBtn) bellBtn.focus();
    });
    document.addEventListener("keydown", function (e) {
      var t = e.target, a = document.activeElement;
      if ([t, a].some(function (el) { return el && el.nodeType === 1 && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable === true); })) return;
      if ((e.key === "Escape" || e.key === "Esc") && cardOn) hideCard();
    });

    var tb = document.getElementById("tocBtn");
    if (tb && window.MutationObserver) {
      new MutationObserver(function () {
        if (tb.getAttribute("aria-expanded") === "true" && cardOn) hideCard();
      }).observe(tb, { attributes: true, attributeFilter: ["aria-expanded"] });
    }
  }

  function initGuide() {
    buildGuide();
    guideHeads = [].slice.call(document.querySelectorAll("h2.ask"));
    guideStarted = false;
    setTimeout(function () {
      guideStarted = true;
      /* A section page with no prompt shows nothing at all, not even a deferred notice. */
      var pageHasPrompt = true;
      if (onSectionPage) {
        /* The prompt is the page's prompt: show it once per section page per session. */
        var sid = sectionPageId || (guideHeads[0] && guideHeads[0].id) || "";
        var pcfg = sid && guideEntry.sections && guideEntry.sections[sid];
        pageHasPrompt = !!pcfg;
        if (pcfg && !sGet("page:" + sid)) {
          sSet("page:" + sid, "1");
          showSectionPrompt(sid);
        }
      } else if (!sGet("intro")) {
        sSet("intro", "1");
        showIntro();
      }
      if (NOTICE_TEXT && pageHasPrompt && !sessionNoticeSeen()) noticePending = true;
      if (!onSectionPage) setupObserver();
      startTranslateWatch();
      watchTimer = setInterval(maybeShowPending, 400);
    }, 700);
  }

  /* ---------- Build and start ---------- */

  function build() {
    var style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);

    root = document.createElement("div");
    root.id = "ding";
    root.className = "m-idle" + (inGuide ? " guide-mode" : "");
    bubble = document.createElement("div");
    bubble.className = "ding-bubble";
    bubble.setAttribute("role", "status");
    bubble.setAttribute("aria-live", "polite");
    bellBtn = document.createElement("button");
    bellBtn.className = "ding-body";
    bellBtn.type = "button";
    bellBtn.setAttribute("aria-label", inGuide ? NAME + " the mascot. Tap for a guide for this section." : NAME + " the mascot. Tap for a tip.");
    bellBtn.innerHTML = SVG;
    bellBtn.addEventListener("click", function () {
      if (inGuide) { showCurrentPrompt(); return; }
      if (openRules()) { say(pick(LINES.tapRules), "happy", 2600); return; }
      say(pick(LINES.tapIdle), "idle", 2600);
    });
    root.appendChild(bubble);
    root.appendChild(bellBtn);
    document.body.appendChild(root);
    if (inGuide) {
      initGuide();
    } else {
      syncLift();
      setInterval(syncLift, 500);
    }
  }

  function greet() {
    if (inGuide) return;
    var line;
    if (document.getElementById("btn-start") || document.getElementById("bStart")) line = pick(LINES.greetStart);
    else if (document.querySelector("a.card")) line = pick(LINES.greetPick);
    else line = pick(LINES.greetPlain);
    say(line, "happy", 3600);
  }

  window.Mascot = {
    name: NAME,
    say: say,
    greet: greet,
    answer: function (ok, streak) {
      asked++;
      if (ok) {
        wrongRun = 0;
        var s = streak || 1;
        var pool = s >= 12 ? LINES.right12 : (s >= 8 ? LINES.right8 : (s >= 5 ? LINES.right5 : (s >= 3 ? LINES.right3 : (s === 2 ? LINES.right2 : LINES.right1))));
        say(pick(pool), s >= 3 ? "cheer" : "happy", s >= 3 ? 3000 : 2400);
      } else {
        wrongRun++;
        var w = wrongRun >= 5 ? LINES.wrong5 : (wrongRun === 3 ? LINES.wrong3 : (wrongRun === 2 ? LINES.wrong2 : LINES.wrong1));
        say(pick(w), "comfort", wrongRun >= 2 ? 3600 : 2800);
      }
    },
    timeLow: function () { say(pick(LINES.timeLow), "alert", 3200); },
    end: function (acc) {
      var a = typeof acc === "number" ? acc : 0;
      var pool = a >= 85 ? LINES.endHigh : (a >= 70 ? LINES.endGood : (a >= 50 ? LINES.endMid : LINES.endLow));
      say(pick(pool), a >= 70 ? "cheer" : "happy", 6000);
    }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      build();
      if (!inGuide) setTimeout(greet, 700);
    });
  } else {
    build();
    if (!inGuide) setTimeout(greet, 700);
  }
})();
