/* Twin Pillars Remodeling & Construction - site behavior */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Active nav state */
  var page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll(".nav-links a[data-nav]").forEach(function (link) {
      if (link.getAttribute("data-nav") === page) link.classList.add("is-active");
    });
  }

  /* Hamburger */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      toggle.classList.toggle("is-open");
      links.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", links.classList.contains("is-open") ? "true" : "false");
    });
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        toggle.classList.remove("is-open");
        links.classList.remove("is-open");
      });
    });
  }

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Gallery carousel: featured-center, auto-advancing */
  var carousel = document.querySelector(".gallery-carousel");
  if (carousel) {
    var slides = Array.prototype.slice.call(carousel.querySelectorAll(".gallery-slide"));
    var dotsWrap = carousel.querySelector(".carousel-dots");
    var prevBtn = carousel.querySelector(".carousel-prev");
    var nextBtn = carousel.querySelector(".carousel-next");
    var index = 0;
    var timer = null;
    var INTERVAL = 4500;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "carousel-dot";
      dot.type = "button";
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      dot.addEventListener("click", function () {
        goTo(i);
        restart();
      });
      dotsWrap.appendChild(dot);
    });
    var dots = Array.prototype.slice.call(dotsWrap.children);

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      var prev = (index - 1 + slides.length) % slides.length;
      var next = (index + 1) % slides.length;
      slides.forEach(function (slide, s) {
        slide.classList.remove("is-active", "is-prev", "is-next");
        if (s === index) slide.classList.add("is-active");
        else if (s === prev) slide.classList.add("is-prev");
        else if (s === next) slide.classList.add("is-next");
      });
      dots.forEach(function (dot, d) {
        dot.classList.toggle("is-active", d === index);
      });
    }

    function start() {
      if (reduceMotion) return;
      timer = setInterval(function () { goTo(index + 1); }, INTERVAL);
    }
    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function restart() { stop(); start(); }

    if (prevBtn) prevBtn.addEventListener("click", function () { goTo(index - 1); restart(); });
    if (nextBtn) nextBtn.addEventListener("click", function () { goTo(index + 1); restart(); });
    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", function () { if (!timer) start(); });

    goTo(0);
    start();
  }

  /* Reviews carousel: one review at a time, auto-advancing */
  var reviews = document.querySelector(".reviews-carousel");
  if (reviews) {
    var track = reviews.querySelector(".reviews-track");
    var rSlides = Array.prototype.slice.call(reviews.querySelectorAll(".review"));
    var rDotsWrap = reviews.querySelector(".carousel-dots");
    var rPrev = reviews.querySelector(".carousel-prev");
    var rNext = reviews.querySelector(".carousel-next");
    var rIndex = 0;
    var rTimer = null;
    var R_INTERVAL = 6500;

    if (track && rSlides.length > 1) {
      rSlides.forEach(function (_, i) {
        var dot = document.createElement("button");
        dot.className = "carousel-dot";
        dot.type = "button";
        dot.setAttribute("aria-label", "Go to review " + (i + 1));
        dot.addEventListener("click", function () {
          rGo(i);
          rRestart();
        });
        rDotsWrap.appendChild(dot);
      });
      var rDots = Array.prototype.slice.call(rDotsWrap.children);

      function rGo(i) {
        rIndex = (i + rSlides.length) % rSlides.length;
        track.style.transform = "translateX(" + (-rIndex * 100) + "%)";
        rDots.forEach(function (dot, d) {
          dot.classList.toggle("is-active", d === rIndex);
        });
      }
      function rStart() {
        if (reduceMotion) return;
        rTimer = setInterval(function () { rGo(rIndex + 1); }, R_INTERVAL);
      }
      function rStop() {
        if (rTimer) { clearInterval(rTimer); rTimer = null; }
      }
      function rRestart() { rStop(); rStart(); }

      if (rPrev) rPrev.addEventListener("click", function () { rGo(rIndex - 1); rRestart(); });
      if (rNext) rNext.addEventListener("click", function () { rGo(rIndex + 1); rRestart(); });
      reviews.addEventListener("mouseenter", rStop);
      reviews.addEventListener("mouseleave", function () { if (!rTimer) rStart(); });

      rGo(0);
      rStart();
    }
  }

  /* Light form validation */
  var form = document.querySelector("form[data-validate]");
  if (form) {
    form.addEventListener("submit", function (e) {
      var ok = true;
      form.querySelectorAll("[required]").forEach(function (field) {
        if (!field.value.trim()) {
          field.style.borderColor = "#d9534f";
          ok = false;
        } else {
          field.style.borderColor = "";
        }
      });
      if (!ok) e.preventDefault();
    });
  }
})();
