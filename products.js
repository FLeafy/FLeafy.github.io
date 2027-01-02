/**
 * KLeafy Tools — Centralized Product Catalog
 * Single source of truth for product availability, pricing, and verified store URLs.
 *
 * Update `status`, `statusLabel`, and `installUrl` here whenever a product
 * transitions from "in-review" or "ready" to "live".
 */
(function () {
  "use strict";

  const PRODUCTS = [
    {
      id: "shopee-exporter",
      name: "Order & Receipt Exporter for Shopee",
      shortName: "Shopee Exporter",
      category: "ecommerce",
      categoryLabel: "E-commerce Extensions",
      featuredOrder: 1,
      status: "live",
      statusLabel: "Live",
      platform: "Chrome Web Store",
      pricing: "Free (5 orders) / $9 Pro",
      detailUrl: "shopee-order-exporter.html",
      installUrl: "https://chromewebstore.google.com/detail/bofeleallehlphiekniijhildlikfggl",
      installLabel: "Install Free",
      gumroadUrl: "https://leafys.gumroad.com/l/shopee-order-exporter",
      privacyUrl: "https://fleafy.github.io/shopee-exporter-privacy/"
    },
    {
      id: "tokopedia-exporter",
      name: "Order & Invoice Exporter for Tokopedia",
      shortName: "Tokopedia Exporter",
      category: "ecommerce",
      categoryLabel: "E-commerce Extensions",
      featuredOrder: 2,
      status: "live",
      statusLabel: "Live",
      platform: "Chrome Web Store + Gumroad",
      pricing: "Free (5 orders) / $9 Pro",
      detailUrl: "tokopedia-order-exporter.html",
      installUrl: "https://chromewebstore.google.com/detail/lahcidplokblikpomcpdlgkofonldkjf",
      installLabel: "Install Free",
      gumroadUrl: "https://leafys.gumroad.com/l/tokopedia-order-exporter",
      privacyUrl: "https://fleafy.github.io/privacy/tokopedia.html"
    },
    {
      id: "carousell-exporter",
      name: "Listing & Price Exporter for Carousell",
      shortName: "Carousell Exporter",
      category: "ecommerce",
      categoryLabel: "E-commerce Extensions",
      featuredOrder: 3,
      status: "live",
      statusLabel: "Live",
      platform: "Chrome Web Store + Gumroad",
      pricing: "Freemium / $9 Pro",
      detailUrl: "carousell-listing-exporter.html",
      installUrl: "https://chromewebstore.google.com/detail/jpjjlmpiehdalgecbpmgbkjhjammjkbf",
      installLabel: "Install Free",
      gumroadUrl: "https://leafys.gumroad.com/l/carousell-listing-exporter",
      privacyUrl: "https://fleafy.github.io/privacy/carousell.html"
    },
    {
      id: "reverb-exporter",
      name: "Listing & Price Exporter for Reverb",
      shortName: "Reverb Exporter",
      category: "ecommerce",
      categoryLabel: "E-commerce Extensions",
      featuredOrder: 4,
      status: "live",
      statusLabel: "Live",
      platform: "Chrome Web Store + Gumroad",
      pricing: "Freemium / $9 Pro",
      detailUrl: "reverb-listing-exporter.html",
      installUrl: "https://chromewebstore.google.com/detail/ofonglkolkdfhohfapophgjimediigci",
      installLabel: "Install Free",
      gumroadUrl: "https://leafys.gumroad.com/l/reverb-listing-exporter",
      privacyUrl: "https://fleafy.github.io/privacy/reverb.html"
    },
    {
      id: "sheetguard-id",
      name: "SheetGuard ID",
      shortName: "SheetGuard ID",
      category: "ecommerce",
      categoryLabel: "E-commerce & Operations",
      featuredOrder: 5,
      status: "live",
      statusLabel: "Live",
      platform: "Web App + Gumroad",
      pricing: "Freemium / $7 Lifetime",
      detailUrl: "sheetguard-id.html",
      installUrl: "https://sheetguard-id.kleafy-tools.workers.dev/",
      installLabel: "Open Free App",
      // TODO: add Chrome Web Store URL here if/when published to CWS
      chromeWebStoreUrl: null,
      gumroadUrl: "https://leafys.gumroad.com/l/sheetguard-id-pro",
      privacyUrl: null
    },
    {
      id: "reordersheet",
      name: "ReorderSheet",
      shortName: "ReorderSheet",
      category: "business",
      categoryLabel: "Business Tools",
      featuredOrder: null,
      status: "in-review",
      statusLabel: "In Review",
      platform: "Shopify App Store",
      pricing: "Free / $12/month",
      detailUrl: "reordersheet.html",
      // TODO: replace null with verified Shopify App Store listing URL once approved
      installUrl: null,
      installLabel: "Coming Soon",
      gumroadUrl: null,
      privacyUrl: "https://fleafy.github.io/privacy/reordersheet.html"
    },
    {
      id: "printsheet",
      name: "PrintSheet",
      shortName: "PrintSheet",
      category: "design",
      categoryLabel: "Design Tools",
      featuredOrder: null,
      status: "in-review",
      statusLabel: "In Review",
      platform: "Figma Community",
      pricing: "Free / $15 Lifetime",
      detailUrl: "printsheet.html",
      // TODO: replace null with verified Figma Community plugin URL once approved
      installUrl: null,
      installLabel: "Coming Soon",
      gumroadUrl: "https://leafys.gumroad.com/l/printsheet-figma",
      privacyUrl: null
    },
    {
      id: "boxline",
      name: "BoxLine",
      shortName: "BoxLine",
      category: "design",
      categoryLabel: "Design Tools",
      featuredOrder: null,
      status: "ready",
      statusLabel: "Ready to Submit",
      platform: "Figma Community",
      pricing: "Free / $15 Lifetime",
      detailUrl: "boxline.html",
      // TODO: replace null with verified Figma Community plugin URL once published
      installUrl: null,
      installLabel: "Coming Soon",
      gumroadUrl: "https://leafys.gumroad.com/l/boxline-figma",
      privacyUrl: null
    }
  ];

  const PRODUCT_MAP = Object.create(null);
  for (let i = 0; i < PRODUCTS.length; i++) {
    PRODUCT_MAP[PRODUCTS[i].id] = PRODUCTS[i];
  }

  window.KLEAFY_PRODUCTS = {
    list: PRODUCTS,
    byId: PRODUCT_MAP
  };

  // Progressive sync: keep status badges and store links consistent with this config.
  document.addEventListener("DOMContentLoaded", function () {
    const nodes = document.querySelectorAll("[data-product-id]");
    nodes.forEach(function (el) {
      const product = PRODUCT_MAP[el.getAttribute("data-product-id")];
      if (!product) return;

      const statusEl = el.querySelector("[data-product-status]");
      if (statusEl) {
        statusEl.textContent = product.statusLabel;
      }

      const installEl = el.querySelector("[data-product-install]");
      if (installEl && product.installUrl && installEl.tagName === "A") {
        installEl.setAttribute("href", product.installUrl);
      }
    });
  });
})();
