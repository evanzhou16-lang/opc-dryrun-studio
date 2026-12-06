(function(){
  "use strict";
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("site-nav");
  if (btn && nav) {
    btn.addEventListener("click", function(){
      var open = nav.classList.toggle("open"); btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("keydown", function(e){ if (e.key === "Escape" && nav.classList.contains("open")) { nav.classList.remove("open"); btn.setAttribute("aria-expanded","false"); btn.focus(); } });
  }
  // Contact form: no server. Builds an email in the visitor's mail app (mailto fallback).
  var form = document.getElementById("enquiry-form");
  if (form) {
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var st = document.getElementById("form-status");
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var d = new FormData(form);
      var to = form.getAttribute("data-to");
      var subject = "Website enquiry: " + (d.get("topic") || "General");
      var body = "Name: " + d.get("name") + "\nEmail: " + d.get("email") + "\nPhone: " + (d.get("phone") || "-") +
                 "\nTopic: " + d.get("topic") + "\n\n" + d.get("message");
      window.location.href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      st.textContent = "Your email app should now open with your message ready to send. If nothing happens, email us at " + to + " or call us.";
    });
  }
})();
