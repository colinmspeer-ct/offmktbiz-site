(function () {
  var SUBMIT_HREF = "/submit/";
  var LINK_TEXT = "Submit a Deal";
  var started = false;

  function ensureNavLink(nav) {
    if (!nav || nav.querySelector('a[href="' + SUBMIT_HREF + '"]')) return;
    var link = document.createElement("a");
    link.href = SUBMIT_HREF;
    link.textContent = LINK_TEXT;
    nav.appendChild(link);
  }

  function ensureHomeCta() {
    var path = location.pathname.replace(/index\.html$/, "");
    if (path !== "/" && path !== "") return;
    var main = document.querySelector("main.public-main");
    if (!main) return;

    if (!document.getElementById("submit-deal-cta")) {
      var section = document.createElement("section");
      section.id = "submit-deal-cta";
      section.className = "public-section surface submit-home-cta";
      section.innerHTML =
        "<h2>Have an off-market deal to share?</h2>" +
        "<p>Free to post. You do not need the deal under contract, and you do not need to close it yourself. Share rough details and a broad state or region only — never the business name, owner contact info, city, county, or address.</p>" +
        '<p><a class="button gold" href="/submit/">Submit a Deal</a></p>';

      var firstSection = main.querySelector(".public-section");
      if (firstSection) main.insertBefore(section, firstSection);
      else main.appendChild(section);
    }

    var buttonRow = main.querySelector(".button-row");
    if (buttonRow && !buttonRow.querySelector('a[href="' + SUBMIT_HREF + '"]')) {
      var cta = document.createElement("a");
      cta.className = "button gold";
      cta.href = SUBMIT_HREF;
      cta.textContent = LINK_TEXT;
      buttonRow.appendChild(cta);
    }
  }

  function ensureStyles() {
    if (document.querySelector('link[href="/submit/submit.css"]')) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "/submit/submit.css";
    document.head.appendChild(link);
  }

  function enhance() {
    ensureStyles();
    document
      .querySelectorAll(
        'nav[aria-label="Main navigation"], nav[aria-label="Footer navigation"]'
      )
      .forEach(ensureNavLink);
    ensureHomeCta();
  }

  function start() {
    if (started) return;
    started = true;
    enhance();
    var observer = new MutationObserver(function () {
      enhance();
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
  }

  function afterHydration() {
    // Next.js hydrates around window load; wait so injected links do not
    // collide with that pass and trigger a hydration mismatch.
    window.setTimeout(start, 750);
  }

  if (document.readyState === "complete") {
    afterHydration();
  } else {
    window.addEventListener("load", afterHydration);
  }
})();
