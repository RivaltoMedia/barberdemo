/* Blackstone Barber Co.: fills in business details from settings.js, shows today's hours,
   runs the phone menu and the booking button. No tracking and no third-party code. */
(function () {
  "use strict";
  var S = window.SITE || {};
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  /* ---------- business details ---------- */
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, S);
  }
  $$("[data-site]").forEach(function (el) {
    var v = get(el.getAttribute("data-site"));
    if (typeof v === "string" && v) el.textContent = v;
  });
  if (S.tel) $$("[data-tel]").forEach(function (a) { a.href = "tel:" + S.tel; });
  if (S.email) $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + S.email; });
  if (S.directionsUrl) $$("[data-directions]").forEach(function (a) { a.href = S.directionsUrl; });
  if (S.demo === false) $$("[data-demo]").forEach(function (el) { el.hidden = true; });
  $$("[data-year]").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* ---------- hours: today's row, the hero line and "open now" ---------- */
  var hours = S.hours || [];
  function clock(h) {
    var hh = Math.floor(h), mm = Math.round((h - hh) * 60);
    var suffix = hh >= 12 ? "PM" : "AM", h12 = hh % 12 || 12;
    return h12 + (mm ? ":" + (mm < 10 ? "0" : "") + mm : "") + " " + suffix;
  }
  function nowInShop() {
    // Day and time where the shop is, not where the visitor is.
    try {
      var parts = new Intl.DateTimeFormat("en-US", { timeZone: S.timezone || "America/Denver", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" }).formatToParts(new Date());
      var map = {}; parts.forEach(function (p) { map[p.type] = p.value; });
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(map.weekday);
      return { day: day, hour: (+map.hour % 24) + (+map.minute) / 60 };
    } catch (e) {
      var d = new Date(); return { day: d.getDay(), hour: d.getHours() + d.getMinutes() / 60 };
    }
  }
  var now = nowInShop();
  var today = hours[now.day];

  // fill the hours table from settings
  $$(".hours tr[data-day]").forEach(function (tr) {
    var d = +tr.getAttribute("data-day"), h = hours[d];
    if (hours.length === 7) tr.querySelector("td").textContent = h ? clock(h[0]) + "–" + clock(h[1]) : "Closed";
    if (d === now.day) tr.classList.add("today");
  });

  var todayText = today ? "Open " + clock(today[0]) + " to " + clock(today[1]) : "Closed today";
  var openLine = "";
  if (today && now.hour >= today[0] && now.hour < today[1]) {
    openLine = "Open now, until " + clock(today[1]) + ".";
    todayText = "Open now · until " + clock(today[1]);
  } else if (today && now.hour < today[0]) {
    openLine = "Opens today at " + clock(today[0]) + ".";
    todayText = "Opens at " + clock(today[0]);
  } else {
    // find the next open day
    for (var i = 1; i <= 7; i++) {
      var nd = (now.day + i) % 7;
      if (hours[nd]) {
        var name = i === 1 ? "tomorrow" : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][nd];
        openLine = "Closed now. Opens " + name + " at " + clock(hours[nd][0]) + ".";
        todayText = "Closed · opens " + name + " " + clock(hours[nd][0]);
        break;
      }
    }
  }
  var todayEl = document.querySelector("[data-today]");
  if (todayEl && hours.length === 7) todayEl.textContent = todayText;
  var openEl = document.querySelector("[data-open-now]");
  if (openEl && hours.length === 7) openEl.textContent = openLine;

  /* ---------- booking ----------
     With a booking address in settings.js, every "Book" button opens it.
     Without one, the main booking button explains that online booking isn't connected
     and offers the phone number. Nothing is ever shown as booked. */
  var bookingButtons = $$("[data-booking]");
  var status = document.getElementById("book-status");
  if (S.bookingUrl) {
    bookingButtons.forEach(function (a) {
      a.href = S.bookingUrl; a.target = "_blank"; a.rel = "noopener";
      a.insertAdjacentHTML("beforeend", '<span class="sr"> (opens ' + (S.bookingName || "online booking") + " in a new tab)</span>");
    });
    $$("[data-demo-preview]").forEach(function (el) { el.hidden = true; });
  } else {
    bookingButtons.forEach(function (a) {
      a.addEventListener("click", function (e) {
        e.preventDefault();
        status.hidden = false;
        status.textContent = "";
        status.appendChild(document.createTextNode(S.demo === false
          ? "Online booking is coming soon. For now, please call "
          : "Online booking isn't connected in this demo, so nothing can be booked here. A real shop would link its Booksy or Square Appointments page to this button. To book, call "));
        var link = document.createElement("a");
        link.href = "tel:" + (S.tel || "");
        link.textContent = S.phone || "the shop";
        status.appendChild(link);
        status.appendChild(document.createTextNode("."));
      });
    });
  }

  /* ---------- phone menu ---------- */
  var nav = document.getElementById("nav");
  var btn = document.querySelector(".menu-btn");
  if (nav && btn) {
    btn.hidden = false;
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.querySelector(".menu-label").textContent = open ? "Close" : "Menu";
    };
    btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (nav.classList.contains("open") && !e.target.closest(".sign")) setOpen(false);
    });
    var wide = window.matchMedia("(min-width: 54.0625rem)");
    if (wide.addEventListener) wide.addEventListener("change", function () { if (wide.matches) setOpen(false); });
  }

  /* ---------- in-page links ----------
     The script scrolls itself (after any menu has closed) instead of relying on the browser,
     leaves room for the sticky header, moves keyboard focus to the section, and only animates
     when the visitor hasn't asked their device to reduce motion. */
  var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || a.hasAttribute("data-booking")) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var target = id === "#top" ? document.body : document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    var headH = (document.querySelector(".sign") || {}).offsetHeight || 0;
    var top = id === "#top" ? 0 : Math.max(0, target.getBoundingClientRect().top + window.scrollY - headH - 16);
    window.scrollTo({ top: top, behavior: calm ? "auto" : "smooth" });
    if (history.pushState) history.pushState(null, "", id);
    if (id !== "#top") {
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  });

  /* ---------- highlight the section in view ---------- */
  var links = $$('.nav a[href^="#"]:not(.btn)');
  // Watch every menu target ("Home" means the top of the page), plus sections that
  // aren't in the menu, which highlight nothing.
  var watch = links.map(function (a) {
    var id = a.getAttribute("href");
    return { link: a, el: id === "#top" ? null : document.querySelector(id) };
  });
  ["#book", "#visit"].forEach(function (id) {
    var el = document.querySelector(id);
    if (el) watch.push({ link: null, el: el });
  });
  var mark = function () {
    // the section whose top is closest above a line 35% down the screen
    var y = window.scrollY + window.innerHeight * 0.35, current = null, best = 0;
    watch.forEach(function (w) {
      if (!w.el) return;
      var top = w.el.getBoundingClientRect().top + window.scrollY;
      if (top <= y && top > best) { best = top; current = w; }
    });
    links.forEach(function (a) {
      if (current && a === current.link) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  };
  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return; ticking = true;
    setTimeout(function () { ticking = false; mark(); }, 100);
  }, { passive: true });
  mark();
})();
