/* ============================================================
   Crêpe Crème Monastir — v10
   1. A visible, clickable source label on every photo
   2. The header search button + search panel
   3. A further layer of special animation
   ============================================================ */
(function () {
  "use strict";

  var IG_PATH =
    "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.4.94.44.44.71.84.94 1.4.17.4.36 1 .42 2.2.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.23.6-.5 1-.94 1.4-.44.44-.84.71-1.4.94-.4.17-1 .36-2.2.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.23-1-.5-1.4-.94-.44-.44-.71-.84-.94-1.4-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.23-.6.5-1 .94-1.4.44-.44.84-.71 1.4-.94.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 4.9a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-2.9a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z";

  var IG_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + IG_PATH + '"/></svg>';

  function lang() {
    return document.documentElement.getAttribute("lang") === "fr" ? "fr" : "en";
  }
  function t(en, fr) {
    return lang() === "fr" ? fr : en;
  }

  /* ============================================================
     1. SOURCE LABELS
     ============================================================ */
  var SKIP = /logo\.png|map-monastir|favicon/i;

  function sourceFor(img) {
    var src = img.getAttribute("src") || "";
    var key = src.split("?")[0];
    /* the lightbox sets an absolute URL — reduce it to the local path */
    var at = key.indexOf("images/");
    if (at > 0) key = key.slice(at);
    if (window.CC_SOURCES && window.CC_SOURCES[key]) return window.CC_SOURCES[key];
    /* fall back to the card's own Instagram link */
    var a = img.closest('a[href*="instagram.com"]');
    if (a) return a.getAttribute("href");
    return "";
  }

  function buildTag(href, mini, insideLink) {
    var label = t("Source", "Source");
    var more = '<span class="src-more">' + t("Open post", "Voir le post") + "</span>";
    var cls = "src-tag" + (mini ? " src-tag--mini" : "");
    var inner = IG_SVG + "<span>" + label + "</span>" + more;
    if (insideLink) {
      return (
        '<span class="' + cls + '" role="link" tabindex="0" data-src-href="' +
        href.replace(/"/g, "&quot;") + '" aria-label="' +
        t("Open the original Instagram post", "Ouvrir la publication Instagram d'origine") +
        '">' + inner + "</span>"
      );
    }
    return (
      '<a class="' + cls + '" href="' + href.replace(/"/g, "&quot;") +
      '" target="_blank" rel="noopener" aria-label="' +
      t("Open the original Instagram post", "Ouvrir la publication Instagram d'origine") +
      '">' + inner + "</a>"
    );
  }

  function labelImages() {
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.getAttribute("data-src-done")) continue;
      var src = img.getAttribute("src") || "";
      if (!src || SKIP.test(src)) continue;
      if (img.closest(".src-tag")) continue;

      var href = sourceFor(img);
      if (!href) continue;

      var host = img.parentNode;
      if (!host || host.nodeType !== 1) continue;
      if (host.querySelector(":scope > .src-tag")) { img.setAttribute("data-src-done", "1"); continue; }

      /* the host must be a positioning context */
      var pos = window.getComputedStyle(host).position;
      if (pos === "static") host.style.position = "relative";
      host.classList.add("has-src");

      var insideLink = !!img.closest("a");
      var mini = host.classList.contains("m-thumb") || host.classList.contains("sp-row");
      host.insertAdjacentHTML("beforeend", buildTag(href, mini, insideLink));
      img.setAttribute("data-src-done", "1");
    }
  }

  /* clicking a label inside a card must not also open the card */
  document.addEventListener("click", function (e) {
    var tag = e.target.closest(".src-tag");
    if (!tag) return;
    e.preventDefault();
    e.stopPropagation();
    var href = tag.getAttribute("data-src-href") || tag.getAttribute("href");
    if (href) window.open(href, "_blank", "noopener");
  }, true);

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var tag = e.target.closest && e.target.closest(".src-tag[data-src-href]");
    if (!tag) return;
    e.preventDefault();
    window.open(tag.getAttribute("data-src-href"), "_blank", "noopener");
  });

  /* the lightbox shows the source of whatever photo it is displaying */
  function wireLightbox() {
    var lbImg = document.getElementById("lbImg");
    var lb = document.getElementById("lightbox");
    if (!lbImg || !lb) return;
    if (!lb.querySelector(".lb-src")) {
      lb.insertAdjacentHTML(
        "beforeend",
        '<a class="lb-src" id="lbSrc" target="_blank" rel="noopener">' + IG_SVG +
        "<span>" + t("Open the original post", "Ouvrir la publication d'origine") + "</span></a>"
      );
    }
    var lbSrc = document.getElementById("lbSrc");
    function sync() {
      var s = lbImg.getAttribute("src") || "";
      var k = s.split("?")[0];
      var at = k.indexOf("images/");
      if (at > 0) k = k.slice(at);
      var href = (window.CC_SOURCES && window.CC_SOURCES[k]) || "";
      if (href) {
        lbSrc.setAttribute("href", href);
        lbSrc.classList.add("show");
      } else {
        lbSrc.classList.remove("show");
      }
    }
    new MutationObserver(sync).observe(lbImg, { attributes: true, attributeFilter: ["src"] });
    sync();
  }

  /* the four story highlights have no photo of their own — show them as a strip */
  function buildHighlights() {
    var host = document.getElementById("hlStrip");
    if (!host || !window.CC_HIGHLIGHTS) return;
    var html = "";
    for (var i = 0; i < window.CC_HIGHLIGHTS.length; i++) {
      var h = window.CC_HIGHLIGHTS[i];
      html +=
        '<a class="hl-card" href="' + h.url + '" target="_blank" rel="noopener">' +
        '<span class="hl-ring">' + IG_SVG + "</span>" +
        '<span class="hl-txt"><strong>' + t("Story highlight", "Story à la une") + " " + (i + 1) + "</strong>" +
        "<small>" + t("Open on Instagram", "Ouvrir sur Instagram") + "</small></span></a>";
    }
    host.innerHTML = html;
  }

  /* every reel, as a strip — each one visible and clickable */
  function buildReels() {
    var host = document.getElementById("reelStrip");
    if (!host || !window.CC_REELS) return;
    var html = "";
    for (var i = 0; i < window.CC_REELS.length; i++) {
      var u = window.CC_REELS[i];
      var code = u.replace(/\/$/, "").split("/").pop();
      html +=
        '<a class="reel-card" href="' + u + '" target="_blank" rel="noopener">' +
        '<span class="reel-thumb"><span class="reel-play">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.5-11-6.5Z"/></svg>' +
        "</span>" + buildTag(u, true, true) + "</span>" +
        '<span class="reel-meta"><strong>' + t("Reel", "Reel") + " " + (i + 1) + "</strong>" +
        "<small>" + code + "</small></span></a>";
    }
    host.innerHTML = html;
  }

  /* ============================================================
     2. HEADER SEARCH
     ============================================================ */
  function buildSearch() {
    var actions = document.querySelector(".nav-actions");
    if (!actions || document.querySelector(".search-btn")) return;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "search-btn";
    btn.setAttribute("data-search-open", "");
    btn.setAttribute("aria-label", t("Search the menu", "Chercher dans la carte"));
    btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>';

    var langToggle = actions.querySelector(".lang-toggle");
    if (langToggle) actions.insertBefore(btn, langToggle);
    else actions.insertBefore(btn, actions.firstChild);

    var veil = document.createElement("div");
    veil.className = "search-veil";
    veil.setAttribute("data-search-close", "");

    var panel = document.createElement("div");
    panel.className = "search-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", t("Search the menu", "Chercher dans la carte"));
    panel.innerHTML =
      '<div class="wrap">' +
        '<div class="sp-head"><span>' + t("Search the menu", "Chercher dans la carte") + "</span>" +
          '<button type="button" class="sp-close" data-search-close aria-label="' +
          t("Close search", "Fermer la recherche") + '">\u2715</button></div>' +
        '<div class="sp-field">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/></svg>' +
          '<input type="search" id="ccSearchInput" autocomplete="off" placeholder="' +
          t("A dish, a drink, a flavour\u2026", "Un plat, une boisson, un parfum\u2026") + '">' +
        "</div>" +
        '<div class="sp-results" id="ccSearchResults"></div>' +
        '<p class="sp-hint">' + t("Try \u201ccr\u00eape\u201d, \u201cpistache\u201d, \u201ccaf\u00e9\u201d or \u201cmojito\u201d.",
          "Essayez \u00ab cr\u00eape \u00bb, \u00ab pistache \u00bb, \u00ab caf\u00e9 \u00bb ou \u00ab mojito \u00bb.") + "</p>" +
      "</div>";

    document.body.appendChild(veil);
    document.body.appendChild(panel);

    var input = panel.querySelector("#ccSearchInput");
    var results = panel.querySelector("#ccSearchResults");

    function fold(s) {
      return (s || "").toLowerCase()
        .replace(/[\u00e0-\u00e5]/g, "a").replace(/[\u00e8-\u00eb]/g, "e")
        .replace(/[\u00ec-\u00ef]/g, "i").replace(/[\u00f2-\u00f6]/g, "o")
        .replace(/[\u00f9-\u00fc]/g, "u").replace(/[\u00e7]/g, "c")
        .replace(/[\u0153]/g, "oe").replace(/[\u00e6]/g, "ae");
    }

    function render(q) {
      if (!window.CC_MENU) { results.innerHTML = ""; return; }
      q = fold((q || "").trim());
      var out = [];
      for (var i = 0; i < window.CC_MENU.length; i++) {
        var cat = window.CC_MENU[i];
        for (var j = 0; j < cat.items.length; j++) {
          var it = cat.items[j];
          var hay = fold(it.name.en + " " + it.name.fr + " " + it.desc.en + " " + it.desc.fr + " " +
            cat.name.en + " " + cat.name.fr);
          if (!q || hay.indexOf(q) > -1) out.push({ it: it, cat: cat });
        }
      }
      if (!q) {
        /* show the house favourites before anything is typed */
        out = out.filter(function (o) {
          return o.it.tags && (o.it.tags.indexOf("best") > -1 || o.it.tags.indexOf("sig") > -1);
        }).slice(0, 6);
      }
      out = out.slice(0, 9);

      if (!out.length) {
        results.innerHTML = '<p class="sp-empty">' +
          t("Nothing matches that. Try \u201ccr\u00eape\u201d or \u201ccaf\u00e9\u201d.",
            "Aucun r\u00e9sultat. Essayez \u00ab cr\u00eape \u00bb ou \u00ab caf\u00e9 \u00bb.") + "</p>";
        return;
      }

      var html = "";
      for (var k = 0; k < out.length; k++) {
        var o = out[k];
        var nm = lang() === "fr" ? o.it.name.fr : o.it.name.en;
        var cn = lang() === "fr" ? o.cat.name.fr : o.cat.name.en;
        var thumb = o.it.photo
          ? '<img src="' + o.it.photo + '" alt="" width="42" height="42" loading="lazy">'
          : '<span class="sp-noimg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v8a2 2 0 0 0 4 0V3M9 11v10M17 3c-1.5 1.5-2 3-2 5s.5 3 2 3v10"/></svg></span>';
        html +=
          '<a class="sp-row" href="menu.html#' + o.cat.id + '">' + thumb +
          '<span class="sp-txt"><strong>' + nm + "</strong><small>" + cn + "</small></span>" +
          '<span class="sp-price">' + o.it.price.toFixed(o.it.price % 1 ? 1 : 0).replace(".", ",") + " DT</span></a>";
      }
      results.innerHTML = html;
    }

    function open() {
      panel.classList.add("open");
      veil.classList.add("open");
      document.body.classList.add("no-scroll");
      render(input.value);
      setTimeout(function () { input.focus(); }, 220);
    }
    function close() {
      panel.classList.remove("open");
      veil.classList.remove("open");
      document.body.classList.remove("no-scroll");
    }

    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-search-open]")) { e.preventDefault(); open(); return; }
      if (e.target.closest("[data-search-close]")) { e.preventDefault(); close(); return; }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("open")) close();
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) { e.preventDefault(); open(); }
    });
    input.addEventListener("input", function () { render(input.value); });
  }

  /* ============================================================
     3. SPECIAL ANIMATION
     ============================================================ */
  function reduceMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function curtain() {
    if (reduceMotion()) return;
    var c = document.createElement("div");
    c.className = "mo-curtain";
    document.body.appendChild(c);
    setTimeout(function () { if (c.parentNode) c.parentNode.removeChild(c); }, 1000);
  }

  /* pointer-following tilt on cards */
  function tilt() {
    if (reduceMotion()) return;
    var sel = ".sig-card, .fav-card, .tcard, .ig-card, .oc-atmos-card, .hl-card, .oc-stat";
    var cards = document.querySelectorAll(sel);
    for (var i = 0; i < cards.length; i++) {
      (function (card) {
        if (card.classList.contains("mo-tilt")) return;
        card.classList.add("mo-tilt");
        var raf = null;
        card.addEventListener("pointermove", function (e) {
          if (e.pointerType && e.pointerType !== "mouse") return;
          if (raf) return;
          raf = requestAnimationFrame(function () {
            raf = null;
            var r = card.getBoundingClientRect();
            var px = (e.clientX - r.left) / r.width - 0.5;
            var py = (e.clientY - r.top) / r.height - 0.5;
            card.classList.add("is-tilting");
            card.style.transform =
              "perspective(900px) rotateX(" + (-py * 4.5).toFixed(2) + "deg) rotateY(" +
              (px * 5.5).toFixed(2) + "deg) translateY(-4px)";
          });
        });
        card.addEventListener("pointerleave", function () {
          card.classList.remove("is-tilting");
          card.style.transform = "";
        });
      })(cards[i]);
    }
  }

  /* magnetic buttons */
  function magnet() {
    if (reduceMotion()) return;
    var btns = document.querySelectorAll(".btn, .basket-btn, .search-btn");
    for (var i = 0; i < btns.length; i++) {
      (function (b) {
        if (b.classList.contains("mo-magnet")) return;
        b.classList.add("mo-magnet");
        b.addEventListener("pointermove", function (e) {
          if (e.pointerType && e.pointerType !== "mouse") return;
          var r = b.getBoundingClientRect();
          var dx = (e.clientX - (r.left + r.width / 2)) / r.width;
          var dy = (e.clientY - (r.top + r.height / 2)) / r.height;
          b.style.transform = "translate(" + (dx * 4).toFixed(2) + "px," + (dy * 3).toFixed(2) + "px)";
        });
        b.addEventListener("pointerleave", function () { b.style.transform = ""; });
      })(btns[i]);
    }
  }

  /* light sweep on photos */
  function sheen() {
    if (reduceMotion()) return;
    var hosts = document.querySelectorAll(
      ".story-main, .featured-main, .oc-arch, .oc-stat-band, .cat-photo, .masonry figure, .tcard, .fav-card"
    );
    for (var i = 0; i < hosts.length; i++) hosts[i].classList.add("mo-sheen");
  }

  /* numbers that roll up when they come into view */
  function countUp() {
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    var nodes = document.querySelectorAll("[data-count-to]");
    if (!nodes.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        io.unobserve(el);
        var to = parseFloat(el.getAttribute("data-count-to"));
        var dec = parseInt(el.getAttribute("data-count-dec") || "0", 10);
        var suffix = el.getAttribute("data-count-suffix") || "";
        var start = performance.now();
        var dur = 1200;
        function step(now) {
          var p = Math.min(1, (now - start) / dur);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = (to * eased).toFixed(dec) + suffix;
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = to.toFixed(dec) + suffix;
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.4 });
    for (var i = 0; i < nodes.length; i++) io.observe(nodes[i]);
  }

  /* footer columns rise in sequence */
  function footerMotion() {
    if (reduceMotion() || !("IntersectionObserver" in window)) return;
    var cols = document.querySelectorAll(".footer-col, .footer-brand");
    if (!cols.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var idx = Array.prototype.indexOf.call(cols, el);
        el.style.transitionDelay = Math.min(idx, 4) * 90 + "ms";
        el.classList.add("mo-in");
        io.unobserve(el);
      });
    }, { threshold: 0.15 });
    for (var i = 0; i < cols.length; i++) io.observe(cols[i]);
  }

  /* ============================================================
     BOOT
     ============================================================ */
  function boot() {
    curtain();
    labelImages();
    wireLightbox();
    buildHighlights();
    buildReels();
    buildSearch();
    tilt();
    magnet();
    sheen();
    countUp();
    footerMotion();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* the menu page renders its dishes after load — label those too */
  var tries = 0;
  var timer = setInterval(function () {
    tries++;
    labelImages();
    if (tries > 12) clearInterval(timer);
  }, 400);

  /* re-label after a language switch (labels are bilingual) */
  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-lang-btn]")) return;
    setTimeout(function () {
      var tags = document.querySelectorAll(".src-tag");
      for (var i = 0; i < tags.length; i++) {
        var sp = tags[i].querySelector("span:not(.src-more)");
        if (sp) sp.textContent = t("Source", "Source");
        var more = tags[i].querySelector(".src-more");
        if (more) more.textContent = t("Open post", "Voir le post");
      }
      var lb = document.querySelector(".lb-src span");
      if (lb) lb.textContent = t("Open the original post", "Ouvrir la publication d'origine");
    }, 60);
  });
})();
