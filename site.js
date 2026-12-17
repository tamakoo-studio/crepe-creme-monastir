/* ============================================================
   Crêpe Crème Monastir — site behaviour
   i18n · basket with per-item options · WhatsApp checkout
   geolocation sharing · opening hours
   ============================================================ */

/* The café's WhatsApp number (international format, digits only). */
var CC_WHATSAPP = "21658338186";

var CC = (function () {
  "use strict";

  var LANG_KEY = "cc-lang";
  var BASKET_KEY = "cc-basket";
  var LOC_KEY = "cc-location";
  var CUST_KEY = "cc-customer";

  /* ---------------- delivery zones ----------------
     fee: a number = charged and shown in the total.
     fee: null  = confirmed on WhatsApp (we do not invent a price).
     Only the Monastir zones carry the 3 DT house delivery fee. */
  var ZONES = [
    { id: "centre",     fee: 3,    en: "Monastir centre",     fr: "Monastir centre" },
    { id: "corniche",   fee: 3,    en: "Corniche / Marina",   fr: "Corniche / Marina" },
    { id: "sahline",    fee: null, en: "Sahline",             fr: "Sahline" },
    { id: "ksar-hellal",fee: null, en: "Ksar Hellal",         fr: "Ksar Hellal" },
    { id: "djemmal",    fee: null, en: "Djemmal",             fr: "Djemmal" },
    { id: "pickup",     fee: 0,    en: "Pick up at the café", fr: "À retirer au café" }
  ];

  function zoneById(id) {
    for (var i = 0; i < ZONES.length; i++) if (ZONES[i].id === id) return ZONES[i];
    return ZONES[0];
  }

  function currentZone() {
    var sel = document.getElementById("zoneSelect");
    return zoneById(sel ? sel.value : "centre");
  }

  function deliveryFee() {
    var z = currentZone();
    return z.fee === null ? 0 : z.fee;
  }

  function grandTotal() {
    return basketTotal() + (basket.length ? deliveryFee() : 0);
  }

  var lang = "en";
  try { lang = localStorage.getItem(LANG_KEY) || "en"; } catch (e) { lang = "en"; }
  if (lang !== "fr") lang = "en";

  /* ---------------- i18n ---------------- */
  function t(en, fr) { return lang === "fr" ? fr : en; }

  function applyLang() {
    document.documentElement.lang = lang;
    var nodes = document.querySelectorAll("[data-en]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var val = lang === "fr" ? el.getAttribute("data-fr") : el.getAttribute("data-en");
      if (val === null) continue;
      if (el.hasAttribute("data-html")) el.innerHTML = val;
      else el.textContent = val;
    }
    var ph = document.querySelectorAll("[data-en-ph]");
    for (var j = 0; j < ph.length; j++) {
      var p = ph[j];
      p.setAttribute("placeholder", lang === "fr" ? p.getAttribute("data-fr-ph") : p.getAttribute("data-en-ph"));
    }
    var toggles = document.querySelectorAll("[data-lang-btn]");
    for (var k = 0; k < toggles.length; k++) {
      toggles[k].classList.toggle("active", toggles[k].getAttribute("data-lang-btn") === lang);
      toggles[k].setAttribute("aria-pressed", toggles[k].getAttribute("data-lang-btn") === lang ? "true" : "false");
    }
    document.dispatchEvent(new CustomEvent("cc:lang", { detail: { lang: lang } }));
  }

  function setLang(next) {
    lang = next === "fr" ? "fr" : "en";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    applyLang();
    renderBasket();
  }

  /* ---------------- hours ---------------- */
  /* All days 07:00 → 00:00. Friday 15:00 → 00:00. */
  var HOURS = [
    { key: "mon", en: "Monday",    fr: "Lundi",     open: "07:00", close: "00:00" },
    { key: "tue", en: "Tuesday",   fr: "Mardi",     open: "07:00", close: "00:00" },
    { key: "wed", en: "Wednesday", fr: "Mercredi",  open: "07:00", close: "00:00" },
    { key: "thu", en: "Thursday",  fr: "Jeudi",     open: "07:00", close: "00:00" },
    { key: "fri", en: "Friday",    fr: "Vendredi",  open: "15:00", close: "00:00" },
    { key: "sat", en: "Saturday",  fr: "Samedi",    open: "07:00", close: "00:00" },
    { key: "sun", en: "Sunday",    fr: "Dimanche",  open: "07:00", close: "00:00" }
  ];

  function minutes(hhmm) {
    var p = hhmm.split(":");
    return parseInt(p[0], 10) * 60 + parseInt(p[1], 10);
  }

  function isOpenNow(now) {
    now = now || new Date();
    var idx = (now.getDay() + 6) % 7; /* 0 = Monday */
    var row = HOURS[idx];
    var cur = now.getHours() * 60 + now.getMinutes();
    var open = minutes(row.open);
    var close = minutes(row.close);
    if (close === 0) close = 24 * 60;
    return cur >= open && cur < close;
  }

  function todayIndex(now) {
    now = now || new Date();
    return (now.getDay() + 6) % 7;
  }

  function renderHours() {
    var lists = document.querySelectorAll("[data-hours]");
    if (!lists.length) return;
    var idx = todayIndex();
    var html = "";
    for (var i = 0; i < HOURS.length; i++) {
      var h = HOURS[i];
      html += '<div class="hours-row' + (i === idx ? " today" : "") + '">' +
        '<span class="day">' + (lang === "fr" ? h.fr : h.en) + "</span>" +
        '<span class="time">' + h.open + " – " + h.close + "</span></div>";
    }
    for (var j = 0; j < lists.length; j++) lists[j].innerHTML = html;

    var pills = document.querySelectorAll("[data-open-pill]");
    var open = isOpenNow();
    for (var k = 0; k < pills.length; k++) {
      pills[k].classList.toggle("closed", !open);
      pills[k].innerHTML = "<i></i>" + (open
        ? t("Open now", "Ouvert maintenant")
        : t("Closed right now", "Fermé en ce moment"));
    }
  }

  /* ---------------- basket ---------------- */
  var basket = [];
  try {
    var raw = localStorage.getItem(BASKET_KEY);
    if (raw) basket = JSON.parse(raw) || [];
  } catch (e) { basket = []; }
  if (!Array.isArray(basket)) basket = [];

  function saveBasket() {
    try { localStorage.setItem(BASKET_KEY, JSON.stringify(basket)); } catch (e) {}
  }

  function lineKey(item) {
    var ids = (item.opts || []).map(function (o) { return o.group + ":" + o.choice; }).sort().join("|");
    return item.id + "::" + ids;
  }

  function addToBasket(item, opts, qty) {
    var key = lineKey({ id: item.id, opts: opts });
    var found = null;
    for (var i = 0; i < basket.length; i++) {
      if (basket[i].key === key) { found = basket[i]; break; }
    }
    if (found) {
      found.qty += qty || 1;
    } else {
      basket.push({
        key: key,
        id: item.id,
        name: { en: item.name.en, fr: item.name.fr },
        price: item.price,
        qty: qty || 1,
        opts: opts || []
      });
    }
    saveBasket();
    renderBasket();
    bumpBasket();
  }

  function changeQty(key, delta) {
    for (var i = 0; i < basket.length; i++) {
      if (basket[i].key === key) {
        basket[i].qty += delta;
        if (basket[i].qty <= 0) basket.splice(i, 1);
        break;
      }
    }
    saveBasket();
    renderBasket();
  }

  function removeLine(key) {
    basket = basket.filter(function (l) { return l.key !== key; });
    saveBasket();
    renderBasket();
  }

  function basketTotal() {
    var sum = 0;
    for (var i = 0; i < basket.length; i++) sum += basket[i].price * basket[i].qty;
    return sum;
  }

  function basketCount() {
    var n = 0;
    for (var i = 0; i < basket.length; i++) n += basket[i].qty;
    return n;
  }

  function money(n) {
    var v = Math.round(n * 100) / 100;
    var s = (v % 1 === 0) ? String(v) : v.toFixed(2).replace(/0$/, "");
    return s + " DT";
  }

  function bumpBasket() {
    var btns = document.querySelectorAll(".basket-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.remove("bump");
      void btns[i].offsetWidth;
      btns[i].classList.add("bump");
    }
    var badge = document.querySelector(".basket-count");
    if (badge) {
      badge.classList.remove("mo-pop");
      void badge.offsetWidth;
      badge.classList.add("mo-pop");
    }
  }

  function renderBasket() {
    var counts = document.querySelectorAll("[data-basket-count]");
    var n = basketCount();
    for (var i = 0; i < counts.length; i++) {
      counts[i].textContent = n;
      counts[i].setAttribute("data-empty", n === 0 ? "true" : "false");
    }

    var body = document.getElementById("basketBody");
    if (!body) return;

    if (!basket.length) {
      body.innerHTML =
        '<div class="basket-empty">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z"/><path d="M9 7V5.5a3 3 0 0 1 6 0V7"/></svg>' +
        "<p>" + t("Your basket is empty for now.", "Votre panier est vide pour le moment.") + "</p>" +
        '<a class="btn btn-primary btn-sm" href="menu.html">' + t("Browse the menu", "Voir le menu") + "</a>" +
        "</div>";
    } else {
      var html = "";
      for (var j = 0; j < basket.length; j++) {
        var l = basket[j];
        var optTxt = "";
        if (l.opts && l.opts.length) {
          optTxt = '<div class="b-line-opts">' + l.opts.map(function (o) {
            return (lang === "fr" ? o.label.fr : o.label.en);
          }).join(" · ") + "</div>";
        }
        var src = findItem(l.id);
        var pic = src && src.photo
          ? '<div class="b-thumb"><img src="' + src.photo + '" alt="" width="62" height="62" loading="lazy"></div>'
          : '<div class="b-thumb is-empty"><svg viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm0 2a7 7 0 1 1 0 14 7 7 0 0 1 0-14Zm-1 3v8l6-4-6-4Z"/></svg></div>';
        html += '<div class="b-line">' + pic +
          '<div class="b-line-info">' +
          "<h4>" + (lang === "fr" ? l.name.fr : l.name.en) + "</h4>" +
          optTxt +
          '<div class="b-line-price">' + money(l.price) + " × " + l.qty + " = " + money(l.price * l.qty) + "</div>" +
          '<div class="b-line-foot">' +
          '<div class="qty">' +
          '<button type="button" data-qty="-1" data-key="' + l.key + '" aria-label="' + t("Remove one", "Retirer un") + '">−</button>' +
          "<span>" + l.qty + "</span>" +
          '<button type="button" data-qty="1" data-key="' + l.key + '" aria-label="' + t("Add one", "Ajouter un") + '">+</button>' +
          "</div>" +
          '<button type="button" class="b-remove" data-remove="' + l.key + '">' + t("Remove", "Retirer") + "</button>" +
          "</div></div></div>";
      }
      body.innerHTML = html;
    }

    renderTotals();

    var checkout = document.getElementById("checkoutBtn");
    if (checkout) checkout.disabled = basket.length === 0;
  }

  /* subtotal / delivery / total, shared by the drawer and the review step */
  function renderTotals() {
    var z = currentZone();
    var sub = basketTotal();
    var fee = basket.length ? z.fee : 0;
    var feeTxt = fee === null
      ? t("confirmed on WhatsApp", "confirmée sur WhatsApp")
      : money(fee);

    var totalEl = document.getElementById("basketTotal");
    if (totalEl) {
      var next = money(sub + (fee || 0));
      var changed = totalEl.textContent && totalEl.textContent !== next;
      totalEl.textContent = next;
      if (changed) {
        totalEl.classList.remove("mo-total-pop");
        void totalEl.offsetWidth;
        totalEl.classList.add("mo-total-pop");
      }
    }

    var sum = document.getElementById("basketSummary");
    if (sum) {
      sum.innerHTML =
        '<div class="b-row"><span>' + t("Subtotal", "Sous-total") + "</span><strong>" + money(sub) + "</strong></div>" +
        '<div class="b-row is-fee"><span>' + t("Delivery", "Livraison") + " · " +
          (lang === "fr" ? z.fr : z.en) + "</span><strong>" + feeTxt + "</strong></div>";
    }
  }

  /* ---------------- location ---------------- */
  var location = null;
  try {
    var rawLoc = localStorage.getItem(LOC_KEY);
    if (rawLoc) location = JSON.parse(rawLoc);
  } catch (e) { location = null; }

  function renderLocation() {
    var statuses = document.querySelectorAll("[data-loc-status]");
    var btns = document.querySelectorAll("[data-loc-btn]");
    for (var i = 0; i < btns.length; i++) btns[i].classList.toggle("done", !!location);
    for (var j = 0; j < statuses.length; j++) {
      if (location) {
        statuses[j].innerHTML = t("Location added", "Position ajoutée") +
          ' — <a href="' + location.maps + '" target="_blank" rel="noopener">' +
          t("view on the map", "voir sur la carte") + "</a>";
      } else {
        statuses[j].textContent = "";
      }
    }
  }

  function shareLocation(btn) {
    var statuses = document.querySelectorAll("[data-loc-status]");
    function say(msg) {
      for (var i = 0; i < statuses.length; i++) statuses[i].textContent = msg;
    }
    if (!navigator.geolocation) {
      say(t("Your browser cannot share a location. Please send it on WhatsApp instead.",
            "Votre navigateur ne peut pas partager de position. Envoyez-la plutôt sur WhatsApp."));
      return;
    }
    say(t("Getting your position…", "Récupération de votre position…"));
    if (btn) btn.disabled = true;
    navigator.geolocation.getCurrentPosition(function (pos) {
      var lat = pos.coords.latitude.toFixed(6);
      var lng = pos.coords.longitude.toFixed(6);
      location = {
        lat: lat,
        lng: lng,
        maps: "https://www.google.com/maps?q=" + lat + "," + lng
      };
      try { localStorage.setItem(LOC_KEY, JSON.stringify(location)); } catch (e) {}
      if (btn) btn.disabled = false;
      renderLocation();
    }, function () {
      if (btn) btn.disabled = false;
      say(t("We could not read your position. Allow location access, or send it on WhatsApp.",
            "Nous n'avons pas pu lire votre position. Autorisez l'accès, ou envoyez-la sur WhatsApp."));
    }, { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 });
  }

  /* ---------------- WhatsApp checkout ---------------- */
  /* ---------------- customer details ---------------- */
  var customer = { name: "", phone: "", address: "", note: "" };
  try {
    var rawC = localStorage.getItem(CUST_KEY);
    if (rawC) customer = JSON.parse(rawC) || customer;
  } catch (e) {}

  function readCustomer() {
    var n = document.getElementById("customerName");
    var p = document.getElementById("customerPhone");
    var a = document.getElementById("customerAddress");
    var o = document.getElementById("orderNote");
    customer = {
      name: n ? n.value.trim() : "",
      phone: p ? p.value.trim() : "",
      address: a ? a.value.trim() : "",
      note: o ? o.value.trim() : ""
    };
    try { localStorage.setItem(CUST_KEY, JSON.stringify(customer)); } catch (e) {}
    return customer;
  }

  function fillCustomer() {
    var n = document.getElementById("customerName");
    var p = document.getElementById("customerPhone");
    var a = document.getElementById("customerAddress");
    var o = document.getElementById("orderNote");
    if (n && !n.value) n.value = customer.name || "";
    if (p && !p.value) p.value = customer.phone || "";
    if (a && !a.value) a.value = customer.address || "";
    if (o && !o.value) o.value = customer.note || "";
  }

  function setErr(id, on) {
    var el = document.getElementById(id);
    if (!el) return;
    el.setAttribute("aria-invalid", on ? "true" : "false");
    var err = document.getElementById(id + "Err");
    if (err) err.classList.toggle("show", !!on);
  }

  /* name + phone always; address only when we are delivering */
  function validateCustomer() {
    var c = readCustomer();
    var pickup = currentZone().id === "pickup";
    var bad = false;
    var nameBad = c.name.length < 2;
    var phoneBad = c.phone.replace(/[^0-9]/g, "").length < 8;
    var addrBad = !pickup && c.address.length < 5;
    setErr("customerName", nameBad);
    setErr("customerPhone", phoneBad);
    setErr("customerAddress", addrBad);
    if (nameBad || phoneBad || addrBad) bad = true;
    return !bad;
  }

  /* ---------------- WhatsApp checkout ---------------- */
  function buildOrderMessage() {
    var z = currentZone();
    var c = readCustomer();
    var sub = basketTotal();
    var fee = z.fee;

    var lines = [];
    lines.push(t("Hello Crêpe Crème Monastir! I'd like to order:", "Bonjour Crêpe Crème Monastir ! Je souhaite commander :"));
    lines.push("");
    for (var i = 0; i < basket.length; i++) {
      var l = basket[i];
      var nm = lang === "fr" ? l.name.fr : l.name.en;
      var optTxt = "";
      if (l.opts && l.opts.length) {
        optTxt = " (" + l.opts.map(function (o) {
          return lang === "fr" ? o.label.fr : o.label.en;
        }).join(", ") + ")";
      }
      lines.push("• " + l.qty + " × " + nm + optTxt + " — " + money(l.price * l.qty));
    }
    lines.push("");
    lines.push(t("Subtotal: ", "Sous-total : ") + money(sub));
    lines.push(t("Delivery: ", "Livraison : ") + (fee === null
      ? t("to be confirmed", "à confirmer")
      : money(fee)));
    lines.push(t("Total: ", "Total : ") + money(sub + (fee || 0)));
    lines.push("");
    lines.push(t("Delivery zone: ", "Zone de livraison : ") + (lang === "fr" ? z.fr : z.en));
    if (c.name) lines.push(t("Name: ", "Nom : ") + c.name);
    if (c.phone) lines.push(t("Phone: ", "Téléphone : ") + c.phone);
    if (c.address) lines.push(t("Address: ", "Adresse : ") + c.address);
    if (location) lines.push(t("My location: ", "Ma position : ") + location.maps);
    if (c.note) lines.push(t("Note: ", "Note : ") + c.note);
    lines.push("");
    lines.push(t("Thank you!", "Merci !"));
    return lines.join("\n");
  }

  /* step 1: validate, then show the review panel */
  function checkout() {
    if (!basket.length) return;
    if (!validateCustomer()) {
      var first = document.querySelector(".basket-foot [aria-invalid='true']");
      if (first) first.focus();
      return;
    }
    openReview();
  }

  /* step 2: the review panel */
  function openReview() {
    var panel = document.getElementById("basketReview");
    if (!panel) return;
    var z = currentZone();
    var c = readCustomer();
    var sub = basketTotal();
    var fee = z.fee;

    var items = "";
    for (var i = 0; i < basket.length; i++) {
      var l = basket[i];
      var optTxt = "";
      if (l.opts && l.opts.length) {
        optTxt = "<small>" + l.opts.map(function (o) {
          return lang === "fr" ? o.label.fr : o.label.en;
        }).join(" · ") + "</small>";
      }
      items += '<div class="br-item"><span class="q">' + l.qty + "×</span>" +
        '<span class="n">' + (lang === "fr" ? l.name.fr : l.name.en) + optTxt + "</span>" +
        '<span class="p">' + money(l.price * l.qty) + "</span></div>";
    }

    var kv = "";
    kv += '<div class="br-kv"><span>' + t("Zone", "Zone") + "</span><span>" + (lang === "fr" ? z.fr : z.en) + "</span></div>";
    kv += '<div class="br-kv"><span>' + t("Name", "Nom") + "</span><span>" + c.name + "</span></div>";
    kv += '<div class="br-kv"><span>' + t("Phone", "Téléphone") + "</span><span>" + c.phone + "</span></div>";
    if (c.address) kv += '<div class="br-kv"><span>' + t("Address", "Adresse") + "</span><span>" + c.address + "</span></div>";
    if (location) kv += '<div class="br-kv"><span>' + t("Location", "Position") + '</span><span><a href="' + location.maps + '" target="_blank" rel="noopener" style="text-decoration:underline">' + t("pinned on the map", "épinglée sur la carte") + "</a></span></div>";
    if (c.note) kv += '<div class="br-kv"><span>' + t("Note", "Note") + "</span><span>" + c.note + "</span></div>";

    var totals =
      '<div class="b-row"><span>' + t("Subtotal", "Sous-total") + "</span><strong>" + money(sub) + "</strong></div>" +
      '<div class="b-row is-fee"><span>' + t("Delivery", "Livraison") + "</span><strong>" +
        (fee === null ? t("confirmed on WhatsApp", "confirmée sur WhatsApp") : money(fee)) + "</strong></div>" +
      '<div class="b-total"><span>' + t("Total", "Total") + "</span><strong>" + money(sub + (fee || 0)) + "</strong></div>";

    document.getElementById("brItems").innerHTML = items;
    document.getElementById("brDetails").innerHTML = kv;
    document.getElementById("brTotals").innerHTML = totals;

    panel.hidden = false;
    /* next frame so the slide-in transition runs */
    requestAnimationFrame(function () { panel.classList.add("open"); });
  }

  function closeReview() {
    var panel = document.getElementById("basketReview");
    if (!panel) return;
    panel.classList.remove("open");
    setTimeout(function () { panel.hidden = true; }, 420);
  }

  function sendOrder() {
    if (!basket.length) return;
    var msg = buildOrderMessage();
    var url = "https://wa.me/" + CC_WHATSAPP + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener");
  }

  /* ---------------- option sheet ---------------- */
  var sheetEl = null;
  var sheetState = null;

  function buildSheet() {
    if (sheetEl) return sheetEl;
    sheetEl = document.createElement("div");
    sheetEl.className = "sheet";
    sheetEl.id = "optionSheet";
    sheetEl.innerHTML =
      '<div class="sheet-bg" data-sheet-close></div>' +
      '<div class="sheet-panel" role="dialog" aria-modal="true" aria-labelledby="sheetTitle">' +
      '<div class="sheet-head">' +
      '<div><h3 id="sheetTitle"></h3><div class="price" id="sheetPrice"></div></div>' +
      '<button type="button" class="sheet-close" data-sheet-close aria-label="Close">✕</button>' +
      "</div>" +
      '<p class="sheet-desc" id="sheetDesc"></p>' +
      '<div id="sheetGroups"></div>' +
      '<p class="sheet-warn" id="sheetWarn"></p>' +
      '<div class="sheet-foot">' +
      '<div class="qty"><button type="button" id="sheetMinus" aria-label="minus">−</button><span id="sheetQty">1</span><button type="button" id="sheetPlus" aria-label="plus">+</button></div>' +
      '<button type="button" class="btn btn-primary" id="sheetAdd"></button>' +
      "</div></div>";
    document.body.appendChild(sheetEl);

    sheetEl.addEventListener("click", function (e) {
      var close = e.target.closest("[data-sheet-close]");
      if (close) { closeSheet(); return; }
      var chip = e.target.closest(".chip");
      if (chip) {
        var group = chip.getAttribute("data-group");
        var choice = chip.getAttribute("data-choice");
        var g = null;
        for (var i = 0; i < sheetState.groups.length; i++) {
          if (sheetState.groups[i].key === group) { g = sheetState.groups[i]; break; }
        }
        if (!g) return;
        if (g.def.required) {
          sheetState.picked[group] = choice;
        } else {
          sheetState.picked[group] = sheetState.picked[group] === choice ? null : choice;
        }
        paintChips();
        return;
      }
      if (e.target.closest("#sheetMinus")) {
        sheetState.qty = Math.max(1, sheetState.qty - 1);
        document.getElementById("sheetQty").textContent = sheetState.qty;
        return;
      }
      if (e.target.closest("#sheetPlus")) {
        sheetState.qty = Math.min(30, sheetState.qty + 1);
        document.getElementById("sheetQty").textContent = sheetState.qty;
        return;
      }
      if (e.target.closest("#sheetAdd")) {
        confirmSheet();
      }
    });
    return sheetEl;
  }

  function paintChips() {
    var chips = sheetEl.querySelectorAll(".chip");
    for (var i = 0; i < chips.length; i++) {
      var g = chips[i].getAttribute("data-group");
      var c = chips[i].getAttribute("data-choice");
      chips[i].classList.toggle("selected", sheetState.picked[g] === c);
      chips[i].setAttribute("aria-pressed", sheetState.picked[g] === c ? "true" : "false");
    }
    var warn = document.getElementById("sheetWarn");
    var missing = sheetState.groups.filter(function (g) {
      return g.def.required && !sheetState.picked[g.key];
    });
    if (missing.length) {
      warn.textContent = t("Please choose: ", "Veuillez choisir : ") +
        missing.map(function (g) { return lang === "fr" ? g.def.label.fr : g.def.label.en; }).join(", ");
      warn.classList.add("show");
    } else {
      warn.classList.remove("show");
    }
  }

  function openSheet(item) {
    buildSheet();
    var groups = (item.opts || []).map(function (key) {
      return { key: key, def: window.CC_OPTIONS[key] };
    }).filter(function (g) { return !!g.def; });

    sheetState = { item: item, groups: groups, picked: {}, qty: 1 };

    document.getElementById("sheetTitle").textContent = lang === "fr" ? item.name.fr : item.name.en;
    document.getElementById("sheetPrice").textContent = money(item.price);
    document.getElementById("sheetDesc").textContent = lang === "fr" ? item.desc.fr : item.desc.en;
    document.getElementById("sheetQty").textContent = "1";
    document.getElementById("sheetAdd").textContent = t("Add to order", "Ajouter à la commande");

    var html = "";
    for (var i = 0; i < groups.length; i++) {
      var g = groups[i];
      html += '<div class="opt-group"><label>' + (lang === "fr" ? g.def.label.fr : g.def.label.en) +
        (g.def.required ? "" : ' <span class="req">' + t("(optional)", "(facultatif)") + "</span>") +
        "</label><div class=\"chips\">";
      for (var j = 0; j < g.def.choices.length; j++) {
        var c = g.def.choices[j];
        html += '<button type="button" class="chip" data-group="' + g.key + '" data-choice="' + c.id +
          '" aria-pressed="false">' + (lang === "fr" ? c.label.fr : c.label.en) + "</button>";
      }
      html += "</div></div>";
    }
    document.getElementById("sheetGroups").innerHTML = html;
    paintChips();

    sheetEl.classList.add("open");
    document.body.classList.add("no-scroll");
  }

  function closeSheet() {
    if (!sheetEl) return;
    sheetEl.classList.remove("open");
    document.body.classList.remove("no-scroll");
  }

  function confirmSheet() {
    var missing = sheetState.groups.filter(function (g) {
      return g.def.required && !sheetState.picked[g.key];
    });
    if (missing.length) { paintChips(); return; }

    var opts = [];
    for (var i = 0; i < sheetState.groups.length; i++) {
      var g = sheetState.groups[i];
      var picked = sheetState.picked[g.key];
      if (!picked) continue;
      var choice = null;
      for (var j = 0; j < g.def.choices.length; j++) {
        if (g.def.choices[j].id === picked) { choice = g.def.choices[j]; break; }
      }
      if (choice) {
        opts.push({
          group: g.key,
          choice: choice.id,
          label: { en: choice.label.en, fr: choice.label.fr }
        });
      }
    }
    addToBasket(sheetState.item, opts, sheetState.qty);
    closeSheet();
    openBasket();
  }

  /* ---------------- basket drawer ---------------- */
  function openBasket() {
    var b = document.getElementById("basketDrawer");
    var o = document.getElementById("overlay");
    if (b) b.classList.add("open");
    if (o) o.classList.add("show");
    document.body.classList.add("no-scroll");
  }
  function closeBasket() {
    var b = document.getElementById("basketDrawer");
    var o = document.getElementById("overlay");
    if (b) b.classList.remove("open");
    if (o) o.classList.remove("show");
    document.body.classList.remove("no-scroll");
  }

  /* ---------------- menu rendering ---------------- */
  function renderMenu() {
    var host = document.getElementById("menuRoot");
    if (!host || !window.CC_MENU) return;

    var tabsHost = document.getElementById("menuTabs");
    var html = "";
    var tabs = "";

    for (var i = 0; i < window.CC_MENU.length; i++) {
      var cat = window.CC_MENU[i];
      var catName = lang === "fr" ? cat.name.fr : cat.name.en;
      tabs += '<a class="menu-tab" href="#' + cat.id + '">' + catName + "</a>";

      var photo = '<div class="cat-photo">' +
        '<img src="' + cat.photo + '" alt="' + catName + ' at Crêpe Crème Monastir" loading="lazy" width="800" height="500">' +
        (cat.ig
          ? '<a class="ig-tag" href="' + cat.ig + '" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24"><path d="M12 2.2c3.2 0 3.6 0 4.9.07 1.2.06 1.8.25 2.2.42.6.23 1 .5 1.4.94.44.44.71.84.94 1.4.17.4.36 1 .42 2.2.07 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.06 1.2-.25 1.8-.42 2.2-.23.6-.5 1-.94 1.4-.44.44-.84.71-1.4.94-.4.17-1 .36-2.2.42-1.3.07-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.06-1.8-.25-2.2-.42-.6-.23-1-.5-1.4-.94-.44-.44-.71-.84-.94-1.4-.17-.4-.36-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.06-1.2.25-1.8.42-2.2.23-.6.5-1 .94-1.4.44-.44.84-.71 1.4-.94.4-.17 1-.36 2.2-.42C8.4 2.2 8.8 2.2 12 2.2Zm0 1.8c-3.1 0-3.5 0-4.7.07-.9.04-1.4.2-1.7.32-.4.16-.7.35-1 .65-.3.3-.5.6-.65 1-.12.3-.28.8-.32 1.7C3.6 8.9 3.6 9.3 3.6 12s0 3.1.07 4.3c.04.9.2 1.4.32 1.7.16.4.35.7.65 1 .3.3.6.5 1 .65.3.12.8.28 1.7.32 1.2.07 1.6.07 4.7.07s3.5 0 4.7-.07c.9-.04 1.4-.2 1.7-.32.4-.16.7-.35 1-.65.3-.3.5-.6.65-1 .12-.3.28-.8.32-1.7.07-1.2.07-1.6.07-4.3s0-3.1-.07-4.3c-.04-.9-.2-1.4-.32-1.7a2.7 2.7 0 0 0-.65-1c-.3-.3-.6-.5-1-.65-.3-.12-.8-.28-1.7-.32C15.5 4 15.1 4 12 4Zm0 3.1a4.9 4.9 0 1 1 0 9.8 4.9 4.9 0 0 1 0-9.8Zm0 1.8a3.1 3.1 0 1 0 0 6.2 3.1 3.1 0 0 0 0-6.2Zm5.1-2.9a1.15 1.15 0 1 1 0 2.3 1.15 1.15 0 0 1 0-2.3Z"/></svg>' +
            t("View on Instagram", "Voir sur Instagram") + "</a>"
          : "") +
        "</div>";

      html += '<section class="menu-cat" id="' + cat.id + '"><div class="wrap">' +
        '<div class="menu-cat-head"><div>' +
        '<span class="eyebrow">' + String(i + 1).padStart(2, "0") + " — " + t("Menu", "Carte") + "</span>" +
        "<h2>" + catName + "</h2>" +
        "<p>" + (lang === "fr" ? cat.blurb.fr : cat.blurb.en) + "</p>" +
        "</div>" + photo + "</div>" +
        '<div class="menu-list">';

      for (var j = 0; j < cat.items.length; j++) {
        var it = cat.items[j];
        var nm = lang === "fr" ? it.name.fr : it.name.en;
        var ds = lang === "fr" ? it.desc.fr : it.desc.en;
        var tags = "";
        var isBest = (it.tags && it.tags.indexOf("best") > -1) || BEST_IDS.indexOf(it.id) > -1;
        var isNew = (it.tags && it.tags.indexOf("new") > -1) || NEW_IDS.indexOf(it.id) > -1;
        if (isBest) tags += '<span class="tag best">' + t("Bestseller", "Best-seller") + "</span>";
        if (isNew) tags += '<span class="tag new">' + t("New", "Nouveau") + "</span>";
        if (it.tags && it.tags.indexOf("sig") > -1) tags += '<span class="tag sig">' + t("Signature", "Signature") + "</span>";
        if (it.tags && it.tags.indexOf("veg") > -1) tags += '<span class="tag veg">' + t("Veggie", "Végé") + "</span>";
        if (it.opts && it.opts.length) tags += '<span class="tag">' + t("Options", "Options") + "</span>";

        var thumb = it.photo
          ? '<div class="m-thumb"><img src="' + it.photo + '" alt="' + nm + ' at Crêpe Crème Monastir" loading="lazy" width="160" height="160"></div>'
          : "";

        html += '<article class="m-item' + (it.photo ? " has-photo" : "") + '" data-item="' + it.id + '" data-cat="' + cat.id + '" data-search="' + (it.name.en + " " + it.name.fr + " " + it.desc.en + " " + it.desc.fr + " " + cat.name.en + " " + cat.name.fr).toLowerCase().replace(/"/g, "") + '">' +
          thumb +
          '<div class="m-item-main">' +
          '<div class="m-item-top"><h3>' + nm + "</h3>" +
          '<span class="price">' + money(it.price) + "</span></div>" +
          '<p class="desc">' + ds + "</p>" +
          (tags ? '<div class="tags">' + tags + "</div>" : "") +
          "</div>" +
          '<button type="button" class="m-add' + (it.opts && it.opts.length ? " has-opts" : "") +
          '" data-add="' + it.id + '" aria-label="' + t("Add to order", "Ajouter à la commande") + '">+</button>' +
          "</article>";
      }
      html += "</div></div></section>";
    }

    host.innerHTML = html;
    if (tabsHost) tabsHost.innerHTML = tabs;

    setupMenuTools();

    host.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-add]");
      if (!btn) return;
      var id = btn.getAttribute("data-add");
      var item = findItem(id);
      if (!item) return;
      btn.classList.remove("mo-pop");
      void btn.offsetWidth;
      btn.classList.add("mo-pop");
      if (item.opts && item.opts.length) openSheet(item);
      else { addToBasket(item, [], 1); openBasket(); }
    });

    setupTabs();
    setupMotion();
  }

  function findItem(id) {
    for (var i = 0; i < window.CC_MENU.length; i++) {
      var items = window.CC_MENU[i].items;
      for (var j = 0; j < items.length; j++) {
        if (items[j].id === id) return items[j];
      }
    }
    return null;
  }

  /* ---------------- menu search + category filters ---------------- */
  var menuQuery = "";
  var menuCat = "all";

  /* Bestsellers = the four dishes the Home page already calls "House favourites".
     New = the Pâtisseries items added most recently. Kept here as well as in
     menu-data.js so the labels survive a stale data file. */
  var BEST_IDS = ["c-marrakech", "c-framboise-pistache", "de-cheesecake-pistache", "k-pistache-latte"];
  var NEW_IDS = ["c-nutella-kinder", "c-nutella-oreo", "de-sanseb-pistache-framboise"];

  function setupMenuTools() {
    var chipsHost = document.getElementById("menuFilters");
    var input = document.getElementById("menuSearch");
    var clear = document.getElementById("menuClear");
    var count = document.getElementById("menuCount");
    if (!chipsHost || !window.CC_MENU) return;

    var chips = '<button type="button" class="m-chip' + (menuCat === "all" ? " active" : "") +
      '" data-cat="all">' + t("All", "Tout") + "</button>";
    for (var i = 0; i < window.CC_MENU.length; i++) {
      var c = window.CC_MENU[i];
      chips += '<button type="button" class="m-chip' + (menuCat === c.id ? " active" : "") +
        '" data-cat="' + c.id + '">' + (lang === "fr" ? c.name.fr : c.name.en) + "</button>";
    }
    chipsHost.innerHTML = chips;

    if (input && !input.getAttribute("data-bound")) {
      input.setAttribute("data-bound", "1");
      input.addEventListener("input", function () {
        menuQuery = this.value.trim().toLowerCase();
        if (clear) clear.classList.toggle("show", !!menuQuery);
        applyMenuFilter();
      });
    }
    if (input) {
      input.placeholder = t("Search a dish, a drink, a flavour…", "Chercher un plat, une boisson, un parfum…");
      if (input.value !== menuQuery) input.value = menuQuery;
    }
    if (clear && !clear.getAttribute("data-bound")) {
      clear.setAttribute("data-bound", "1");
      clear.addEventListener("click", function () {
        menuQuery = "";
        if (input) { input.value = ""; input.focus(); }
        clear.classList.remove("show");
        applyMenuFilter();
      });
    }
    if (count) count.setAttribute("data-count", "1");

    applyMenuFilter();
  }

  function applyMenuFilter() {
    var items = document.querySelectorAll(".m-item");
    var cats = document.querySelectorAll(".menu-cat");
    var shown = 0;

    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      var okCat = menuCat === "all" || it.getAttribute("data-cat") === menuCat;
      var hay = it.getAttribute("data-search") || "";
      var okQ = !menuQuery || hay.indexOf(menuQuery) > -1;
      var show = okCat && okQ;
      it.classList.toggle("is-hidden", !show);
      if (show) shown++;
    }

    /* hide a whole section when nothing in it matches */
    for (var j = 0; j < cats.length; j++) {
      var any = cats[j].querySelector(".m-item:not(.is-hidden)");
      cats[j].classList.toggle("is-hidden", !any);
    }

    var count = document.getElementById("menuCount");
    if (count) {
      count.textContent = shown === 1
        ? t("1 dish", "1 plat")
        : shown + " " + t("dishes", "plats");
    }

    var empty = document.getElementById("menuEmpty");
    if (empty) empty.style.display = shown ? "none" : "block";
  }

  function setupTabs() {
    var tabs = document.querySelectorAll(".menu-tab");
    if (!tabs.length) return;
    var sections = document.querySelectorAll(".menu-cat");
    function sync() {
      var y = window.scrollY + 190;
      var current = sections[0];
      for (var i = 0; i < sections.length; i++) {
        if (sections[i].offsetTop <= y) current = sections[i];
      }
      for (var j = 0; j < tabs.length; j++) {
        tabs[j].classList.toggle("active", tabs[j].getAttribute("href") === "#" + current.id);
      }
    }
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  /* ---------------- gallery ---------------- */
  function setupGallery() {
    var grid = document.getElementById("galleryGrid");
    if (!grid) return;
    var filters = document.querySelectorAll("[data-filter]");
    for (var i = 0; i < filters.length; i++) {
      filters[i].addEventListener("click", function () {
        var f = this.getAttribute("data-filter");
        for (var k = 0; k < filters.length; k++) filters[k].classList.remove("active");
        this.classList.add("active");
        var figs = grid.querySelectorAll("figure");
        for (var j = 0; j < figs.length; j++) {
          var on = (f === "all" || figs[j].getAttribute("data-cat") === f);
          figs[j].style.display = on ? "" : "none";
          figs[j].classList.remove("mo-fig-in");
        }
        /* fade the matching tiles back in, staggered */
        var shown = 0;
        for (var m = 0; m < figs.length; m++) {
          if (figs[m].style.display === "none") continue;
          (function (fig, n) {
            fig.style.animationDelay = (Math.min(n, 8) * 45) + "ms";
            void fig.offsetWidth;
            fig.classList.add("mo-fig-in");
          })(figs[m], shown);
          shown++;
        }
      });
    }

    var lb = document.getElementById("lightbox");
    var lbImg = document.getElementById("lbImg");
    var figs = grid.querySelectorAll("figure");
    var idx = 0;
    function visible() {
      return Array.prototype.filter.call(figs, function (f) { return f.style.display !== "none"; });
    }
    function show(i) {
      var list = visible();
      if (!list.length) return;
      idx = (i + list.length) % list.length;
      var img = list[idx].querySelector("img");
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lb.classList.add("open");
      document.body.classList.add("no-scroll");
    }
    for (var j = 0; j < figs.length; j++) {
      (function (n) {
        figs[n].addEventListener("click", function () {
          var list = visible();
          show(list.indexOf(figs[n]));
        });
      })(j);
    }
    if (lb) {
      lb.addEventListener("click", function (e) {
        if (e.target.closest(".lb-close") || e.target === lb) {
          lb.classList.remove("open");
          document.body.classList.remove("no-scroll");
        }
        if (e.target.closest(".lb-next")) show(idx + 1);
        if (e.target.closest(".lb-prev")) show(idx - 1);
      });
      document.addEventListener("keydown", function (e) {
        if (!lb.classList.contains("open")) return;
        if (e.key === "Escape") { lb.classList.remove("open"); document.body.classList.remove("no-scroll"); }
        if (e.key === "ArrowRight") show(idx + 1);
        if (e.key === "ArrowLeft") show(idx - 1);
      });
    }
  }

  /* ---------------- motion ---------------- */
  var moIO = null;

  function motionObserver() {
    if (!("IntersectionObserver" in window)) return null;
    if (moIO) return moIO;
    moIO = new IntersectionObserver(function (entries) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("mo-in");
          moIO.unobserve(entries[i].target);
        }
      }
    }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
    return moIO;
  }

  var MO_SEL = [
    ".story-grid > *", ".favs-head > *", ".favs-grid > *", ".sigs-grid > *",
    ".cat-grid > *", ".tables-grid > *", ".featured-copy", ".featured-main",
    ".featured-side", ".inside-grid > *", ".guest-grid > *", ".visit-grid > *",
    ".ig-grid > *", ".center-cta", ".section > .wrap > .eyebrow",
    ".section > .wrap > h2", ".section > .wrap > p",
    ".section > .wrap > .section-head", ".section > .wrap > .tables-title",
    ".menu-cat-head > *", ".menu-list > *",
    ".oc-about-grid > *", ".oc-stats-grid > *", ".oc-believe-head > *",
    ".oc-believe-grid > *", ".oc-atmos-grid > *", ".oc-day-grid > *",
    ".oc-timeline > *",
    ".masonry > *", ".gal-filters",
    ".info-block", ".contact-blocks > *", ".zones > *", ".share-card", ".map-frame",
    ".footer-grid > *", ".footer-bottom"
  ].join(",");

  /* two-column layouts: the left block slides in from the left, the right from the right */
  var MO_SPLIT = [
    ".story-grid", ".oc-about-grid", ".oc-stats-grid", ".oc-day-grid",
    ".featured-grid", ".guest-grid", ".visit-grid", ".inside-grid"
  ];

  /* Big editorial photos that uncover from the bottom edge.
     Only containers WITHOUT their own hover-zoom are listed, so the
     existing hover effects are never overridden. */
  var MO_CLIP = [
    ".story-main", ".featured-main", ".oc-arch", ".oc-stats-media",
    ".inside-media img", ".hero-media"
  ].join(",");

  function setupMotion(instant) {
    var root = document.documentElement;
    root.classList.add("mo");
    root.setAttribute("data-mo-ready", "1");

    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* retire the older reveal system so every block animates the same way */
    var old = document.querySelectorAll(".reveal");
    for (var r = 0; r < old.length; r++) old[r].classList.remove("reveal");

    var nodes = document.querySelectorAll(MO_SEL);
    var io = motionObserver();

    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.classList.contains("mo-rv")) continue;
      if (el.closest(".hero") || el.closest(".page-hero") || el.closest(".oc-hero") ||
          el.closest(".err-wrap") || el.closest(".ribbon")) continue;

      el.classList.add("mo-rv");

      /* split layouts slide in from opposite sides */
      for (var g = 0; g < MO_SPLIT.length; g++) {
        var host = el.closest(MO_SPLIT[g]);
        if (!host) continue;
        var kids = host.children, ki = 0;
        for (var c = 0; c < kids.length; c++) { if (kids[c] === el) { ki = c; break; } }
        el.classList.add(ki % 2 === 0 ? "mo-left" : "mo-right");
        break;
      }

      var p = el.parentNode, n = 0;
      if (p) {
        var sibs = p.children;
        for (var s = 0; s < sibs.length; s++) {
          if (sibs[s] === el) break;
          if (sibs[s].classList && sibs[s].classList.contains("mo-rv")) n++;
        }
      }
      el.style.setProperty("--mo-d", (Math.min(n, 6) * 70) + "ms");

      if (reduce || instant || !io) el.classList.add("mo-in");
      else io.observe(el);
    }

    /* image clip reveals */
    var clips = document.querySelectorAll(MO_CLIP);
    for (var q = 0; q < clips.length; q++) {
      var cEl = clips[q];
      if (cEl.classList.contains("mo-clip")) continue;
      if (cEl.closest(".hero") || cEl.closest(".page-hero") || cEl.closest(".oc-hero")) continue;
      cEl.classList.add("mo-clip");
      if (reduce || instant || !io) cEl.classList.add("mo-in");
      else io.observe(cEl);
    }
  }

  /* ---------------- parallax ---------------- */
  function setupParallax() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var layers = document.querySelectorAll(".hero-bg, .oc-hero-bg");
    if (!layers.length) return;
    var ticking = false;

    function paint() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset || 0;
      for (var i = 0; i < layers.length; i++) {
        var host = layers[i].parentNode;
        if (!host) continue;
        var h = host.offsetHeight || 1;
        if (y > h * 1.4) continue;
        /* the photo moves at ~28% of the scroll speed */
        layers[i].style.setProperty("--mo-py", (y * 0.28).toFixed(2));
      }
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paint);
    }, { passive: true });
    paint();
  }

  /* ---------------- scroll progress ---------------- */
  function setupProgress() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var bar = document.createElement("div");
    bar.id = "moProgress";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var ticking = false;

    function paint() {
      ticking = false;
      var doc = document.documentElement;
      var max = (doc.scrollHeight - window.innerHeight) || 1;
      var p = Math.min(1, Math.max(0, (window.scrollY || 0) / max));
      bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
      bar.style.opacity = p > 0.005 ? ".85" : "0";
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paint);
    }, { passive: true });
    window.addEventListener("resize", paint, { passive: true });
    paint();
  }

  /* ---------------- page transition ---------------- */
  function setupPageTransition() {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[href]");
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download")) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      var href = a.getAttribute("href") || "";
      if (!href || href.charAt(0) === "#" || href.indexOf("mailto:") === 0 ||
          href.indexOf("tel:") === 0 || href.indexOf("http") === 0) return;
      if (a.closest(".menu-tab") || a.closest(".m-chip")) return;
      var url = new URL(a.href, location.href);
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      document.body.classList.add("mo-leaving");
      window.setTimeout(function () { location.href = a.href; }, 240);
    });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    applyLang();
    renderHours();
    renderBasket();
    renderLocation();
    renderMenu();
    setupGallery();
    setupMotion();
    setupParallax();
    setupProgress();
    setupPageTransition();
    fillCustomer();

    document.addEventListener("click", function (e) {
      var langBtn = e.target.closest("[data-lang-btn]");
      if (langBtn) { setLang(langBtn.getAttribute("data-lang-btn")); return; }

      if (e.target.closest("[data-open-basket]")) { openBasket(); return; }
      if (e.target.closest("[data-close-basket]")) { closeBasket(); return; }
      if (e.target.closest("#overlay")) { closeBasket(); return; }

      var q = e.target.closest("[data-qty]");
      if (q) { changeQty(q.getAttribute("data-key"), parseInt(q.getAttribute("data-qty"), 10)); return; }

      var rm = e.target.closest("[data-remove]");
      if (rm) { removeLine(rm.getAttribute("data-remove")); return; }

      if (e.target.closest("#checkoutBtn")) { checkout(); return; }
      if (e.target.closest("#brBack")) { closeReview(); return; }
      if (e.target.closest("#brSend")) { sendOrder(); return; }

      if (e.target.closest("#menuReset")) {
        menuQuery = "";
        menuCat = "all";
        var si = document.getElementById("menuSearch");
        if (si) si.value = "";
        var cl = document.getElementById("menuClear");
        if (cl) cl.classList.remove("show");
        var chipsAll = document.querySelectorAll(".m-chip[data-cat]");
        for (var ca = 0; ca < chipsAll.length; ca++) {
          chipsAll[ca].classList.toggle("active", chipsAll[ca].getAttribute("data-cat") === "all");
        }
        applyMenuFilter();
        return;
      }

      var chip = e.target.closest(".m-chip[data-cat]");
      if (chip) {
        menuCat = chip.getAttribute("data-cat");
        var all = document.querySelectorAll(".m-chip[data-cat]");
        for (var ci = 0; ci < all.length; ci++) all[ci].classList.toggle("active", all[ci] === chip);
        applyMenuFilter();
        return;
      }

      var locBtn = e.target.closest("[data-loc-btn]");
      if (locBtn) { shareLocation(locBtn); return; }

      var burger = e.target.closest("[data-burger]");
      if (burger) { document.getElementById("drawer").classList.add("open"); document.body.classList.add("no-scroll"); return; }
      if (e.target.closest("[data-drawer-close]")) {
        document.getElementById("drawer").classList.remove("open");
        document.body.classList.remove("no-scroll");
        return;
      }
    });

    /* delivery zone changes the fee, so repaint the totals */
    var zoneSel = document.getElementById("zoneSelect");
    if (zoneSel) {
      zoneSel.addEventListener("change", function () {
        renderTotals();
        var addr = document.getElementById("customerAddress");
        if (addr) {
          var pickup = this.value === "pickup";
          addr.disabled = pickup;
          addr.setAttribute("aria-invalid", "false");
          var err = document.getElementById("customerAddressErr");
          if (err) err.classList.remove("show");
        }
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeReview();
        closeBasket();
        closeSheet();
        var d = document.getElementById("drawer");
        if (d) d.classList.remove("open");
        document.body.classList.remove("no-scroll");
      }
    });

    /* header shadow */
    var header = document.querySelector(".site-header");
    if (header) {
      window.addEventListener("scroll", function () {
        header.classList.toggle("scrolled", window.scrollY > 12);
      }, { passive: true });
    }

    /* reveal on scroll */
    var reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      for (var i = 0; i < reveals.length; i++) io.observe(reveals[i]);
    } else {
      for (var j = 0; j < reveals.length; j++) reveals[j].classList.add("in");
    }

    /* year */
    var yrs = document.querySelectorAll("[data-year]");
    for (var k = 0; k < yrs.length; k++) yrs[k].textContent = new Date().getFullYear();
  }

  document.addEventListener("cc:lang", function () {
    renderHours();
    renderMenu();
    renderLocation();
    renderTotals();
  });

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  return {
    setLang: setLang,
    openBasket: openBasket,
    closeBasket: closeBasket,
    addToBasket: addToBasket,
    money: money,
    t: t,
    getLang: function () { return lang; }
  };
})();
