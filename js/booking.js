(function(){
  "use strict";
  var raw = String(window.BOOKING || "").trim();
  var LINK_ONLY_HOSTS = ["fresha.com"]; // tools that refuse to load inside an iframe
  var root = document.documentElement.getAttribute("data-root") || "./";
  var mode = "none", url = "", snippet = "";
  if (raw.charAt(0) === "<") {
    mode = "snippet"; snippet = raw;
    var m = raw.match(/https:\/\/[^\s"'<>]+/); url = m ? m[0] : "";
  } else if (/^link:/i.test(raw)) {
    mode = "link"; url = raw.replace(/^link:/i, "").trim();
  } else if (/^https?:\/\//i.test(raw)) {
    url = raw; mode = "embed";
    try { var h = new URL(raw).hostname; if (LINK_ONLY_HOSTS.some(function(d){return h === d || h.endsWith("." + d);})) mode = "link"; } catch(e) {}
  }
  if (url && !/^https:\/\//i.test(url) && !/^http:\/\/(127\.0\.0\.1|localhost)[:/]/i.test(url)) { mode = mode === "snippet" ? "snippet" : "none"; if (mode === "none") url = ""; }
  window.OPC_BOOKING = { mode: mode, url: url };

  // 1. Every "Book" button on the site
  var contactHref = root + "contact/#enquiry";
  document.querySelectorAll("a[data-book]").forEach(function(a){
    if (mode === "link" && url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", (a.textContent.trim() || "Book now") + " (opens booking in a new tab)"); }
    else if (mode === "none") { a.href = contactHref; }
    // embed/snippet: keep href to our own Book page (set in HTML)
  });

  // 2. The Book page slot
  var slot = document.getElementById("booking-slot");
  if (!slot) return;
  var fallback = document.getElementById("booking-fallback");
  var direct = document.getElementById("booking-direct");
  if (direct && url) { direct.href = url; }
  if (mode === "embed") {
    var f = document.createElement("iframe");
    f.src = url; f.title = "Online booking calendar";
    f.setAttribute("allow", "payment; web-share");
    slot.innerHTML = ""; slot.appendChild(f);
  } else if (mode === "snippet") {
    var box = document.createElement("div"); box.className = "booking-script";
    box.innerHTML = snippet;
    // scripts inserted via innerHTML do not run: recreate them
    box.querySelectorAll("script").forEach(function(old){
      var s = document.createElement("script");
      Array.prototype.forEach.call(old.attributes, function(at){ s.setAttribute(at.name, at.value); });
      s.text = old.text; old.parentNode.replaceChild(s, old);
    });
    slot.innerHTML = ""; slot.appendChild(box);
    if (!url && fallback) fallback.hidden = true;
  } else if (mode === "link") {
    slot.innerHTML = '<div class="booking-empty"><h2>Book online</h2><p>Our booking calendar opens in a new tab. Pick a treatment, a team member and a time, and you\'ll get a confirmation email straight away.</p><p><a class="btn" href="' + url + '" target="_blank" rel="noopener">Open the booking calendar</a></p></div>';
    if (fallback) fallback.hidden = true;
  } else {
    slot.innerHTML = '<div class="booking-empty"><h2>Online booking is coming soon</h2><p>For now, call us or send an enquiry and we\'ll find you a time.</p><p><a class="btn" href="' + contactHref + '">Send an enquiry</a></p></div>';
    if (fallback) fallback.hidden = true;
  }
})();
