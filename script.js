/* Orangito interactions for the static clone — no dependencies.
   Reimplements the theme's Stimulus controllers and inline behaviours:
   finish toggle, 3-state nav-scroll header, inline newsletter, shelf rail. */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ----------------------------------------------------------- finish toggle */
  var DARK = "black";
  var finishBtn = document.querySelector('.switch[data-controller="finish"]');

  function showFinish() {
    if (finishBtn)
      finishBtn.setAttribute(
        "aria-pressed",
        document.documentElement.dataset.finish === DARK
      );
  }

  if (finishBtn) {
    finishBtn.addEventListener("click", function () {
      var root = document.documentElement;
      var dark = root.dataset.finish !== DARK;
      if (dark) root.dataset.finish = DARK;
      else delete root.dataset.finish;
      try {
        localStorage.setItem("finish", dark ? DARK : "");
      } catch (e) {}
      showFinish();
    });
  }
  showFinish();

  /* --------------------------------------------------- nav-scroll (3 states) */
  (function navScroll() {
    var header = document.querySelector('.site-header[data-controller="nav-scroll"]');
    if (!header) return;

    var THRESHOLD = parseInt(
      header.getAttribute("data-nav-scroll-threshold-value") || "120",
      10
    );
    var TOLERANCE = 4;

    var last = window.scrollY;
    var ticking = false;

    function syncPadding() {
      document.body.style.paddingTop = header.offsetHeight + "px";
    }

    function reset() {
      header.classList.remove("is-pinned", "is-detached");
      header.style.position = "";
      header.style.top = "";
    }

    function pin() {
      header.style.position = "";
      header.style.top = "";
      header.classList.remove("is-detached");
      header.classList.add("is-pinned");
    }

    function detach() {
      var offset = window.scrollY;
      header.classList.remove("is-pinned");
      header.classList.add("is-detached");
      header.style.position = "absolute";
      header.style.top = offset + "px";
    }

    function update(current) {
      var delta = current - last;
      var isPinned = header.classList.contains("is-pinned");

      if (current <= 1) {
        reset();
      } else if (delta < -TOLERANCE && current > THRESHOLD) {
        if (!isPinned) pin();
      } else if (delta > TOLERANCE) {
        if (isPinned) detach();
      }

      last = current;
    }

    window.addEventListener(
      "scroll",
      function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          update(window.scrollY);
          ticking = false;
        });
      },
      { passive: true }
    );
    window.addEventListener("resize", syncPadding);

    syncPadding();
    update(window.scrollY);
  })();

  /* ------------------------------------------------------- inline newsletter */
  /* Static clone: there is no WordPress endpoint behind the form, so a valid
     submission plays the same in-place confirmation the live site shows after
     its POST succeeds. Point the form's `action` at your own endpoint and swap
     simulateSuccess() for the fetch below to go live. */
  function bindNewsletter(form) {
    if (!form) return;
    var isInline = form.classList.contains("newsletter-inline-form");
    var statusBase = isInline ? "newsletter-inline-status" : "newsletter-status";
    var status = form.querySelector("." + statusBase);
    if (!status) return;

    var doneId = form.id.replace("-form-", "-done-");
    var done = document.getElementById(doneId);
    var doneTitle = done
      ? done.querySelector(
          isInline ? ".newsletter-inline-done-title" : ".newsletter-done-title"
        )
      : null;
    var shell = done ? done.parentNode : null;

    function succeed(message) {
      if (!done || !shell) return false;
      if (doneTitle) doneTitle.textContent = message || "Thank you. Check your inbox.";
      shell.style.minHeight = shell.offsetHeight + "px";

      if (prefersReduced.matches) {
        form.hidden = true;
        done.hidden = false;
        shell.classList.add("is-subscribed");
        shell.style.minHeight = "";
        return true;
      }

      shell.classList.add("is-leaving");
      window.setTimeout(function () {
        form.hidden = true;
        done.hidden = false;
        window.requestAnimationFrame(function () {
          window.requestAnimationFrame(function () {
            shell.classList.remove("is-leaving");
            shell.classList.add("is-subscribed");
            window.setTimeout(function () {
              shell.style.minHeight = "";
            }, 420);
          });
        });
      }, 260);
      return true;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var submit = form.querySelector('[type="submit"]');
      var submitLabel = submit ? submit.querySelector("span") : null;
      var email = form.querySelector('[name="EMAIL"]');

      if (email && !email.checkValidity()) {
        status.textContent = "Please provide a valid email address.";
        status.className = statusBase + " is-error";
        if (email.focus) email.focus();
        return;
      }

      status.textContent = "Subscribing...";
      status.className = statusBase + " is-pending";
      if (submit) {
        submit.disabled = true;
        if (submitLabel) submitLabel.textContent = "Processing...";
      }

      window.setTimeout(function () {
        status.textContent = "";
        status.className = statusBase;
        succeed("Thank you. Check your inbox.");
        if (submit) {
          submit.disabled = false;
          if (submitLabel) submitLabel.textContent = "Subscribe";
        }
      }, 650);
    });
  }

  Array.prototype.forEach.call(
    document.querySelectorAll(".newsletter-inline-form, .newsletter-form"),
    bindNewsletter
  );

  /* ------------------------------------------------------------- shelf rail */
  (function shelf() {
    var rail = document.getElementById("project-shelf");
    if (!rail) return;
    var controls = rail.parentElement.querySelectorAll("[data-shelf-step]");
    if (controls.length < 2) return;

    function update() {
      var prev = controls[0];
      var next = controls[1];
      prev.disabled = rail.scrollLeft <= 1;
      next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 1;
      rail.toggleAttribute("data-more-left", !prev.disabled);
      rail.toggleAttribute("data-more-right", !next.disabled);
      Array.prototype.forEach.call(controls, function (button) {
        button.style.visibility = button.disabled ? "hidden" : "visible";
      });
    }

    Array.prototype.forEach.call(controls, function (button) {
      button.addEventListener("click", function () {
        rail.scrollBy({
          left:
            Number(button.dataset.shelfStep) * rail.clientWidth * 0.75,
          behavior: prefersReduced.matches ? "instant" : "smooth",
        });
      });
    });

    rail.addEventListener("scroll", update, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(update).observe(rail);
    update();
  })();
})();
