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
      section.setAttribute("aria-labelledby", "deal-flow-title");
      var dmLink = '<a href="https://x.com/breaking_boring" target="_blank" rel="noopener">DM @breaking_boring on X</a>';
      section.innerHTML = `
        <h2 id="deal-flow-title">How Free Off-Market Buyer Matching Works</h2>
        <div class="deal-flow-intro">
          <p>OffMktBiz is a free buyer-matching network. Share a broad request to find buyers interested in a type of business in a state or region. You’re not advertising a specific business for sale.</p>
          <p><strong>Example request:</strong> Looking for buyers interested in a [industry] business in [state/region] — [$0–$1M / $1M+].</p>
        </div>
        <div class="deal-flow-body">
          <div class="deal-flow-intro">
            <p>There are two main ways to find off-market businesses: <strong>cold calling</strong> and <strong>cold emailing</strong>.</p>
            <p>Want free help getting started? ${dmLink} for cold caller recommendations or cold email setup advice.</p>
            <p class="deal-flow-compliance">You’re responsible for DNC, TCPA, and CAN-SPAM compliance.</p>
          </div>
          <ol class="submit-rules">
            <li class="surface"><strong>Reach out to owners</strong> and find out who’s open to a conversation.</li>
            <li class="surface">You don’t need a deal <strong>under contract</strong> and you don’t need to close it yourself.</li>
            <li class="surface"><strong>Keep owner details strictly private</strong> in your own spreadsheet so nothing is lost.</li>
            <li class="surface"><strong>Request buyers with an ultra-broad snapshot</strong> (region or state, industry, and a wide revenue band like $0–$1M or $1M+), ideally with a quick written OK from the owner. Never include business names, cities, counties, addresses, exact revenue, or contact info.</li>
            <li class="surface">When a buyer wants an intro, <strong>get the owner’s OK and put an NDA in place</strong> before sharing anything identifying.</li>
          </ol>
          <div class="owner-consent">
            <h3 class="eyebrow">Step 4 · Owner consent</h3>
            <div>Before posting, get a quick 'yes' from the owner by text or email using the exact broad details you plan to share:</div>
            <strong>Example message</strong>
            <blockquote>Is it okay if I put out some feelers to my network in case anyone is interested in buying your business? I'd keep it completely anonymous — just something like '[industry] business in [state/broad region] doing [under $1M / $1M+],' with no name, city, or contact info. I'll only connect someone if you say yes and they sign an NDA.</blockquote>
          </div>
          <aside class="submit-reminder">
            <h3 class="eyebrow">Why it’s free</h3>
            <p><strong>OffMktBiz takes $0.</strong> It’s built for mutual deal flow so the founder can step into independent sponsor deals after exiting current operating businesses. Buyers browse by business type and area.</p>
          </aside>
        </div>
        <div class="button-row">
          <a class="button gold" href="${SUBMIT_HREF}">Submit a Buyer Request →</a>
          <a class="button outline browse-deals" href="/industries/">Browse Buyer-Match Snapshots ↓</a>
          <a class="button outline" href="/how-it-works/">Read Full Guide</a>
          <a href="/inventory-stats/">Inventory stats</a>
          ${dmLink}
        </div>
        <div class="submit-disclaimer">
          <p>Not legal, tax, financial, or brokerage advice. OffMktBiz is a free intro hub — not a licensed broker or broker-dealer — and charges $0 fees. Not an offer to sell, buy, or solicit any business or security. You are responsible for owner permission, NDAs, DNC/TCPA/CAN-SPAM compliance, and state/federal licensing (CA, FL, MI, MN, SD, WI, IL/NV registration, real-estate/lease triggers, §15(b)(13)). OffMktBiz takes no liability for third-party deals, statements, or introductions.</p>
        </div>`;

      var firstSection = main.querySelector(".public-section");
      if (firstSection) main.insertBefore(section, firstSection);
      else main.appendChild(section);
    }

    var heading = Array.from(main.querySelectorAll("section.public-section > h2")).find(function (h2) {
      return h2.textContent.trim() === "Off-market opportunities";
    });
    var listings = heading && heading.parentElement;
    if (listings && !listings.id) listings.id = "deal-flow";
    if (heading && !document.getElementById("buyer-match-note")) {
      var note = document.createElement("p");
      note.id = "buyer-match-note";
      note.className = "buyer-match-note";
      note.textContent = "These broad buyer-match snapshots gauge preliminary buyer interest. They’re not formal listings for sale.";
      heading.insertAdjacentElement("afterend", note);
    }
    var browse = main.querySelector("#submit-deal-cta .browse-deals");
    if (browse) browse.href = listings ? "#" + listings.id : "/industries/";

    var buttonRow = listings && listings.querySelector(".button-row");
    if (buttonRow && !buttonRow.querySelector('a[href="' + SUBMIT_HREF + '"]')) {
      var cta = document.createElement("a");
      cta.className = "button gold";
      cta.href = SUBMIT_HREF;
      cta.textContent = "Submit a Buyer Request";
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
