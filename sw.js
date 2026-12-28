const CACHE_NAME = "sie-review-pwa-v68";

const PRECACHE_URLS = [
  "./",
  "./index.html",
  "./styles.css?v=53",
  "./app.js?v=68",
  "./data/words75.js?v=66",
  "./data/grammar.js?v=35",
  "./grammar.js?v=35",
  "./manifest.json",
  "./icons/icon.svg",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./images/jtwros-vs-tic.jpg",
  "./images/etf-vs-etn.jpg",
  "./images/traditional-vs-roth-ira.svg",
  "./images/limited-vs-full-poa.svg",
  "./images/fixed-vs-variable-annuity.svg",
  "./images/go-vs-revenue-muni.svg",
  "./images/options-four-quadrants.svg",
  "./images/mutual-fund-abc.svg",
  "./images/cash-vs-margin-reg-t.svg",
  "./images/common-vs-preferred-stock.svg",
  "./images/act-1933-vs-1934.svg",
  "./images/sipc-vs-fdic.svg",
  "./images/ugma-utma-vs-529.svg",
  "./images/prohibited-activities.svg",
  "./images/derp-dividend-dates.svg",
  "./images/open-closed-uit.svg",
  "./images/zero-coupon-phantom-income.svg",
  "./images/treasuries-comparison.svg",
  "./images/fed-monetary-vs-fiscal.svg",
  "./images/orders-types-slobs-bliss.svg",
  "./images/sd-vs-u4.svg",
  "./images/u4-u5-arbitration-mediation.svg",
  "./images/bond-seesaw-yields.svg",
  "./images/corporate-debt-seniority.svg",
  "./images/primary-vs-secondary-market.svg",
  "./images/economic-cycle-indicators.svg",
  "./images/stock-splits-rights-warrants.svg",
  "./images/retirement-401k-ira-annuity.svg",
  "./images/investment-risks-prime.svg",
  "./images/aml-bsa-ctr-sar.svg",
  "./images/communications-rule-2210.svg",
  "./images/reits-dpps-money-market.svg",
  "./images/employee-rules-oba-pst-records.svg?v=50",
  "./images/regulators-and-platforms.svg",
  "./images/exempt-offerings-rule144.svg",
  "./images/rule144-144a-restricted.svg",
  "./images/mutual-fund-roa-loi-fees.svg",
  "./images/investment-tax-pairs.svg",
  "./images/discretionary-3a.svg",
  "./images/discretionary-regbi-seniors.svg",
  "./images/financial-statements-ratios.svg",
  "./images/options-mechanics-strategies.svg",
  "./images/margin-calculations-short-selling.svg",
  "./images/short-selling-profit.svg",
  "./images/short-selling-4210-sho.svg",
  "./images/order-tif-nbbo-circuit-breakers.svg",
  "./images/settlement-corporate-actions-adr.svg",
  "./images/underwriting-process-timeline.svg",
  "./images/muni-advanced-tey-os.svg",
  "./images/vrdn-able-lgip-esa.svg",
  "./images/bonds-advanced-curve-agency-mbs.svg",
  "./images/mutual-fund-operations-etf-ap.svg",
  "./images/etf-ap-leveraged-active.svg",
  "./images/accounts-types-kyc-suitability.svg",
  "./images/s4-enforcement-supervision.svg?v=48",
  "./images/shareholder-rights-equity-terms.svg",
  "./images/annuity-advanced-1035-payout.svg",
  "./images/macro-inflation-fx-bop.svg",
  "./images/market-participants-roles.svg",
  "./images/four-interest-rates.svg",
  "./images/yield-curve-inverted-vivid.svg",
  "./images/bond-ratings-ig-vs-junk.svg",
  "./images/tips-inflation-protected.svg",
  "./images/hedge-fund-pe-reit-tiers.svg",
  "./images/fee-based-vs-commission-457b.svg",
  "./images/prohibited-advanced-sho-penny.svg",
  "./data/meta.js?v=54",
  "./data/glossary.js",
  "./data/glossary_extra.js?v=49",
  "./data/glossary_v34.js",
  "./data/s1_capital_markets.js?v=62",
  "./data/s2_products_risks_a.js?v=63",
  "./data/s2_products_risks_b.js?v=57",
  "./data/s3_trading_accounts.js?v=60",
  "./data/s4_regulatory.js?v=47",
  "./data/b2_s1_s2.js?v=35",
  "./data/b2_s3_s4.js?v=41",
  "./data/b3_s1_s2.js",
  "./data/b3_s3_s4.js",
  "./data/b4_s1_s2.js",
  "./data/b4_s3_s4.js?v=51",
  "./data/b5_s1_s2.js",
  "./data/b5_s3_s4.js?v=49",
  "./data/b6_final_gaps.js",
  "./data/b7_audit_gaps.js?v=43"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Network-first for HTML/JS/CSS so deployed updates appear immediately when online
  const isCodeOrPage = event.request.mode === "navigate" ||
    /\.(html|js|css|json)(\?|$)/i.test(url.pathname);

  if (isCodeOrPage) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        })
        .catch(() => caches.match(event.request, { ignoreSearch: true }).then((c) => c || caches.match("./index.html")))
    );
    return;
  }

  // Cache-first with background refresh for static images/icons
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then((cached) => {
      if (cached) {
        fetch(event.request)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
            }
          })
          .catch(() => {});
        return cached;
      }
      return fetch(event.request).then((res) => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
        }
        return res;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
