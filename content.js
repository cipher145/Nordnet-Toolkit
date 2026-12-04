(() => {

/* ==========================================================
   Localization
   ========================================================== */

const UI_TEXT = {
  fi: {
    socialJoin: "Liity keskusteluun Nordnet Socialissa",
    forumTitle: "Foorumi",
    orderDepth: "Tarjoustasot",

    disclaimerSelector:
      "div.typography-tertiary.text-neutral-text-weak.px-3.pt-2.sm\\:px-0"
  }
};

/*
 * Current implementation supports the Finnish Nordnet UI.
 * Additional languages can be added here later:
 *
 * sv: { ... }
 * no: { ... }
 * da: { ... }
 */
const LANG = "fi";

const TEXT =
    UI_TEXT[LANG] ||
    UI_TEXT.fi;

/* ==========================================================
   UI Styling
   ========================================================== */

function applyStyles(cfg) {

  let st = document.getElementById("ntk-v3-style");

  if (!st) {
    st = document.createElement("style");
    st.id = "ntk-v3-style";
    document.documentElement.appendChild(st);
  }

  st.textContent =
    cfg.bw
      ? "html{filter:grayscale(100%)!important;}"
      : "";
}

/* ==========================================================
   Nordnet Social Filtering
   ========================================================== */

function hideSocial() {

  document.querySelectorAll("span,div,p").forEach(e => {

    if (
      (e.textContent || "").trim() === TEXT.socialJoin
    ) {

      let n = e.parentElement;

      while (n && n !== document.body) {

        const t = n.textContent || "";

        if (
          t.includes(TEXT.forumTitle) &&
          t.includes(TEXT.socialJoin)
        ) {
          n.style.display = "none";
          break;
        }

        n = n.parentElement;
      }
    }
  });

  document
    .querySelectorAll(TEXT.disclaimerSelector)
    .forEach(el => {
      el.style.display = "none";
    });
}

/* ==========================================================
   Percentage Filtering
   ========================================================== */

function hidePercents() {

  const re =
    /^[+\-−]?\s*[\d\s\u00A0\u202F.,]+\s*%$/;

  document.querySelectorAll("*").forEach(el => {

    const t = (el.textContent || "").trim();

    if (
      re.test(t) &&
      el.children.length === 0
    ) {
      el.style.display = "none";
    }
  });

  document.querySelectorAll("text,tspan")
    .forEach(el => {

      const t = (el.textContent || "").trim();

      if (t.includes("%")) {
        el.style.display = "none";
      }
    });

/* ==========================================================
   Browser Tab Title Cleanup
   ========================================================== */

  cleanTitle();
}

function cleanTitle() {

  document.title =
    document.title
      .replace(
        /[+\-−]?[\d\s\u00A0\u202F.,]+\s*%/g,
        ""
      )
      .replace(/\s{2,}/g, " ")
      .trim();
}

/* ==========================================================
   Order Book Filtering
   ========================================================== */

function hideDepth() {

  document
    .querySelectorAll(
      "h1,h2,h3,h4,h5,h6,span,div"
    )
    .forEach(el => {

      if (
        (el.textContent || "").trim() ===
        TEXT.orderDepth
      ) {

        const card =
          el.closest('[role="dialog"]') ||
          el.closest("section") ||
          el.closest(".rounded-8");

        if (card) {
          card.style.display = "none";
        }
      }
    });
}

/* ==========================================================
   Main Execution
   ========================================================== */

function run() {

  chrome.storage.local.get(
    ["bw", "social", "percent", "depth"],
    cfg => {

      applyStyles(cfg || {});

      if (cfg.social) {
        hideSocial();
      }

      if (cfg.percent) {
        hidePercents();
        cleanTitle();
      }

      if (cfg.depth) {
        hideDepth();
      }
    }
  );
}

/* ==========================================================
   Initialization
   ========================================================== */

run();

chrome.storage.onChanged.addListener(run);

/* ==========================================================
   Dynamic DOM Updates
   ========================================================== */

let pending = false;

new MutationObserver(() => {

  if (pending) {
    return;
  }

  pending = true;

  requestAnimationFrame(() => {
    pending = false;
    run();
  });

}).observe(
  document.documentElement,
  {
    childList: true,
    subtree: true
  }
);

/* ==========================================================
   Title Updates
   ========================================================== */

const title = document.querySelector("title");

if (title) {

  new MutationObserver(cleanTitle)
    .observe(title, {
      childList: true,
      subtree: true,
      characterData: true
    });
}

})();
