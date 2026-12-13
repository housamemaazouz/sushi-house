/* Sushi House — Berrechid */
(function () {
  "use strict";

  var PHONE = "+212669262056";

  /* header state */
  var head = document.querySelector(".site-head");
  var onScroll = function () {
    if (window.scrollY > 24) head.classList.add("is-stuck");
    else head.classList.remove("is-stuck");
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* mobile drawer */
  var burger = document.querySelector(".burger");
  var drawer = document.getElementById("drawer");
  var setDrawer = function (open) {
    burger.setAttribute("aria-expanded", String(open));
    drawer.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  };
  if (burger && drawer) {
    burger.addEventListener("click", function () {
      setDrawer(burger.getAttribute("aria-expanded") !== "true");
    });
    drawer.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setDrawer(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !drawer.hidden) setDrawer(false);
    });
  }

  /* reveal on scroll */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("in"); });
  }

  /* gallery lightbox */
  var lb = document.getElementById("lightbox");
  var lbImg = lb ? lb.querySelector("img") : null;
  var closeLb = function () {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.style.overflow = "";
  };
  document.querySelectorAll(".shot").forEach(function (shot) {
    shot.addEventListener("click", function () {
      var full = shot.getAttribute("data-full");
      var alt = shot.querySelector("img").getAttribute("alt") || "";
      lbImg.src = full;
      lbImg.alt = alt;
      lb.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });
  if (lb) {
    lb.addEventListener("click", function (e) {
      if (e.target === lb || e.target.classList.contains("lb-close")) closeLb();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lb.hidden) closeLb();
    });
  }

  /* contact form → SMS draft to the restaurant */
  var form = document.getElementById("contact-form");
  var hint = document.getElementById("form-hint");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var nom = form.nom.value.trim();
      var tel = form.tel.value.trim();
      var msg = form.msg.value.trim();
      var invalid = [];
      if (nom.length < 2) invalid.push("nom");
      if (tel.replace(/\D/g, "").length < 8) invalid.push("tel");
      if (msg.length < 5) invalid.push("msg");

      if (invalid.length) {
        invalid.forEach(function (id) {
          form[id].style.borderColor = "#d2452c";
        });
        hint.classList.remove("ok");
        hint.textContent = "Vérifiez les champs surlignés avant d'envoyer.";
        form[invalid[0]].focus();
        return;
      }

      var body = "Demande via le site Sushi House\n" +
        "Nom : " + nom + "\n" +
        "Téléphone : " + tel + "\n" +
        "Message : " + msg;

      window.location.href = "sms:" + PHONE + "?&body=" + encodeURIComponent(body);
      hint.classList.add("ok");
      hint.textContent = "Votre application de messages s'ouvre. Il ne reste qu'à envoyer.";
      form.reset();
    });

    form.addEventListener("input", function (e) {
      if (e.target.style.borderColor) e.target.style.borderColor = "";
    });
  }
})();
