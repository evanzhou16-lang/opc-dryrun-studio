(function(){
  "use strict";
  var raw = String(window.BOOKING || "").trim();
  /* Tools that must open as a top-level page, not in an iframe:
     - fresha.com: no official embed, and links need a marketplace listing
     - setmore.com: the booking page *loads* in an iframe, but the Book step is unreliable
       (third-party cookies/storage; staff "Book" can fail or show a broken team page).
       Setmore's official widget popup is also an iframe on desktop, and uses window.open
       on small screens. A plain link is what works on iPhone Safari. */
  var LINK_ONLY_HOSTS = ["fresha.com", "setmore.com"];
  var root = document.documentElement.getAttribute("data-root") || "./";
  var mode = "none", url = "", snippet = "";
  if (raw.charAt(0) === "<") {
    mode = "snippet"; snippet = raw;
    var m = raw.match(/https:\/\/[^\s"'<>]+/); url = m ? m[0] : "";
  } else if (/^link:/i.test(raw)) {
    mode = "link"; url = raw.replace(/^link:/i, "").trim();
  } else if (/^https?:\/\//i.test(raw)) {
    url = raw; mode = "embed";
    try {
      var h = new URL(raw).hostname;
      if (LINK_ONLY_HOSTS.some(function(d){ return h === d || h.endsWith("." + d); })) mode = "link";
    } catch(e) {}
  }
  if (url && !/^https:\/\//i.test(url) && !/^http:\/\/(127\.0\.0\.1|localhost)[:/]/i.test(url)) {
    mode = mode === "snippet" ? "snippet" : "none";
    if (mode === "none") url = "";
  }
  window.OPC_BOOKING = { mode: mode, url: url };

  var contactHref = root + "contact/#enquiry";
  document.querySelectorAll("a[data-book]").forEach(function(a){
    if (mode === "link" && url) {
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      a.setAttribute("aria-label", (a.textContent.trim() || "Book now") + " (opens booking in a new tab)");
    } else if (mode === "none") {
      a.href = contactHref;
    }
  });

  var slot = document.getElementById("booking-slot");
  if (!slot) return;
  var fallback = document.getElementById("booking-fallback");
  var direct = document.getElementById("booking-direct");
  if (direct && url) direct.href = url;

  function linkCta(){
    return '<div class="booking-cta">' +
      '<h2>Book online</h2>' +
      '<p class="lead-s">You\'ll go to our booking page (it opens in a new tab). Pick a treatment, who you\'d like, and a time. A confirmation email arrives straight away.</p>' +
      '<p><a class="btn" id="booking-open" href="'+url+'" target="_blank" rel="noopener">Book online</a></p>' +
      '<p class="hint">Opens in a new tab, so this website stays open. Prefer to talk? Call us during opening hours.</p>' +
      '<div class="booking-steps-mini">' +
        '<div><strong>1. Choose a treatment</strong>Prices match the list on this website.</div>' +
        '<div><strong>2. Pick a day and time</strong>See live availability for each team member.</div>' +
        '<div><strong>3. You\'re booked</strong>A confirmation email arrives, with a link to change or cancel.</div>' +
      '</div></div>';
  }

  if (mode === "embed") {
    var f = document.createElement("iframe");
    f.src = url; f.title = "Online booking calendar";
    f.setAttribute("allow", "payment; web-share");
    slot.innerHTML = ""; slot.appendChild(f);
  } else if (mode === "snippet") {
    var box = document.createElement("div"); box.className = "booking-script";
    box.innerHTML = snippet;
    box.querySelectorAll("script").forEach(function(old){
      var s = document.createElement("script");
      Array.prototype.forEach.call(old.attributes, function(at){ s.setAttribute(at.name, at.value); });
      s.text = old.text; old.parentNode.replaceChild(s, old);
    });
    slot.innerHTML = ""; slot.appendChild(box);
    if (!url && fallback) fallback.hidden = true;
  } else if (mode === "link") {
    slot.innerHTML = linkCta();
    if (fallback) fallback.hidden = true;
  } else {
    slot.innerHTML = '<div class="booking-empty"><h2>Online booking is coming soon</h2><p>For now, call us or send an enquiry and we\'ll find you a time.</p><p><a class="btn" href="'+contactHref+'">Send an enquiry</a></p></div>';
    if (fallback) fallback.hidden = true;
  }
})();
