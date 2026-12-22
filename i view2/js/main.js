/* ==========================================================================
   OPTICAL PRODUCTS CATALOGUE — SHARED LAYOUT, NAV, SEARCH MODAL & COMPARE
   ========================================================================== */

(function () {
  "use strict";

  const COMPARE_KEY = "opticvue_compare_ids";

  const ICONS = {
    search: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
    chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
    menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>`,
    close: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
    compare: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
    arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>`,
    arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5m6 6-6-6 6-6"/></svg>`,
    shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    "shield-check": `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    sparkles: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
    droplet: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
    wind: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/></svg>`,
    sun: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"/></svg>`,
    hand: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="m9 15 6-6"/></svg>`,
    compass: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    focus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/></svg>`,
    eye: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
    cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2m0 16v2M2 15h2m16 0h2M2 9h2m16 0h2M9 2v2m0 16v2"/></svg>`,
    layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
    globe: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    microscope: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8M3 22h18m-7 0a7 7 0 1 0 0-14h-1m-4 6h2m-2-2a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Zm3-6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>`,
    award: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
    info: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></svg>`
  };

  function getRoot() {
    return document.body.getAttribute("data-root") || "./";
  }

  function resolveUrl(relPath) {
    if (!relPath) return "#";
    if (/^(https?:|mailto:|tel:|#)/.test(relPath)) return relPath;
    return getRoot() + relPath.replace(/^\.?\//, "");
  }

  function getActivePage() {
    return document.body.getAttribute("data-page") || "";
  }

  function logoMarkSvg() {
    return `
      <span class="brand-logo-mark" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <circle cx="9.5" cy="12" r="5.5" stroke="#ffffff" stroke-width="2"/>
          <circle cx="14.5" cy="12" r="5.5" stroke="#7cc4fa" stroke-width="2"/>
          <circle cx="12" cy="12" r="1.4" fill="#ffffff"/>
        </svg>
      </span>
    `;
  }

  /* ---------- Compare State (localStorage) ---------- */
  function getCompareIds() {
    try {
      const raw = localStorage.getItem(COMPARE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.slice(0, 2) : [];
    } catch {
      return [];
    }
  }

  function saveCompareIds(ids) {
    try {
      localStorage.setItem(COMPARE_KEY, JSON.stringify(ids.slice(0, 2)));
    } catch {
      /* ignore storage restrictions */
    }
    updateCompareBadges();
  }

  function toggleCompare(productId) {
    const data = window.CATALOG_DATA;
    const product = data && data.products.find((p) => p.id === productId);
    let ids = getCompareIds();

    if (ids.includes(productId)) {
      ids = ids.filter((id) => id !== productId);
      saveCompareIds(ids);
      showToast(`${product ? product.name : "Product"} removed from comparison`);
    } else {
      if (ids.length >= 2) {
        ids.shift();
      }
      ids.push(productId);
      saveCompareIds(ids);
      showToast(
        ids.length === 2
          ? `Added ${product ? product.name : "product"} — ready to compare 2 products`
          : `Added ${product ? product.name : "product"} to comparison`
      );
    }

    syncCompareButtons();
  }

  function updateCompareBadges() {
    const count = getCompareIds().length;
    document.querySelectorAll(".compare-count").forEach((el) => {
      el.textContent = String(count);
    });
  }

  function syncCompareButtons() {
    const ids = getCompareIds();
    document.querySelectorAll("[data-compare-id]").forEach((btn) => {
      const id = btn.getAttribute("data-compare-id");
      const active = ids.includes(id);
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      if (btn.hasAttribute("data-compare-label")) {
        btn.innerHTML = active
          ? `${ICONS.check} Added`
          : `${ICONS.compare} Compare`;
      }
    });
  }

  /* ---------- Toast ---------- */
  function showToast(message) {
    let toast = document.getElementById("site-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "site-toast";
      toast.className = "toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    toast.innerHTML = `${ICONS.check}<span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2800);
  }

  /* ---------- Inject Header & Footer ---------- */
  function renderHeader() {
    const headerHost = document.getElementById("site-header-mount");
    if (!headerHost) return;

    const active = getActivePage();
    const categories = (window.CATALOG_DATA && window.CATALOG_DATA.categories) || [];

    headerHost.innerHTML = `
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-highlight">
            <span class="topbar-dot"></span>
            <span>Featured Brand: <strong>Essilor</strong> — #1 in spectacle lenses worldwide &bull; India Reference Catalogue (₹)</span>
          </div>
          <div class="topbar-links">
            <a href="${resolveUrl("search.html")}">Search Index</a>
            <a href="${resolveUrl("contact.html")}">Enquiries</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="container header-inner">
          <a href="${resolveUrl("index.html")}" class="brand-logo" aria-label="i vue optical Home">
            ${logoMarkSvg()}
            <span class="brand-logo-text">
              <span class="brand-logo-name">i vue optical</span>
              <span class="brand-logo-sub">refer all brands</span>
            </span>
          </a>

          <nav class="main-nav" aria-label="Main navigation">
            <a href="${resolveUrl("index.html")}" class="nav-link ${active === "home" ? "active" : ""}">Home</a>

            <div class="nav-dropdown">
              <a href="${resolveUrl("brands/essilor.html")}" class="nav-link ${active === "brands" ? "active" : ""}">
                Brands ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown-menu" role="menu">
                <a href="${resolveUrl("brands/essilor.html")}">
                  <span>Essilor</span>
                  <span class="nav-tag">Available</span>
                </a>
                <div class="nav-dropdown-divider"></div>
                <a href="${resolveUrl("index.html#brands")}">
                  <span>All Brands Overview</span>
                </a>
              </div>
            </div>

            <div class="nav-dropdown">
              <a href="${resolveUrl("brands/essilor.html#categories")}" class="nav-link ${active === "categories" ? "active" : ""}">
                Categories ${ICONS.chevronDown}
              </a>
              <div class="nav-dropdown-menu" role="menu">
                ${categories
                  .slice(0, 5)
                  .map(
                    (cat) => `
                  <a href="${resolveUrl(cat.route)}">
                    <span>${cat.name}</span>
                    <span class="nav-tag">${cat.status === "full" ? "Full Data" : cat.status === "partial" ? "AI" : "Ref"}</span>
                  </a>`
                  )
                  .join("")}
                <div class="nav-dropdown-divider"></div>
                <a href="${resolveUrl("categories/other-products.html")}">
                  <span>All Other Collections</span>
                  <span class="nav-tag">4</span>
                </a>
              </div>
            </div>

            <a href="${resolveUrl("about.html")}" class="nav-link ${active === "about" ? "active" : ""}">About Us</a>
            <a href="${resolveUrl("contact.html")}" class="nav-link ${active === "contact" ? "active" : ""}">Contact Us</a>
          </nav>

          <div class="header-actions">
            <button type="button" class="header-search-btn" id="openSearchModalBtn" aria-label="Open product search">
              ${ICONS.search}
              <span class="header-search-label">Search lenses…</span>
              <span class="header-search-kbd">Ctrl K</span>
            </button>

            <button type="button" class="mobile-menu-toggle" id="openMobileMenuBtn" aria-label="Open menu">
              ${ICONS.menu}
            </button>
          </div>
        </div>
      </header>

      <!-- Mobile Drawer -->
      <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
        <div class="mobile-drawer-panel">
          <div class="mobile-drawer-header">
            <span class="brand-logo">
              ${logoMarkSvg()}
              <span class="brand-logo-text">
                <span class="brand-logo-name">i vue optical</span>
                <span class="brand-logo-sub">refer all brands</span>
              </span>
            </span>
            <button type="button" class="mobile-drawer-close" id="closeMobileMenuBtn" aria-label="Close menu">
              ${ICONS.close}
            </button>
          </div>

          <a href="${resolveUrl("index.html")}" class="mobile-nav-link ${active === "home" ? "active" : ""}">Home</a>
          <a href="${resolveUrl("brands/essilor.html")}" class="mobile-nav-link ${active === "brands" ? "active" : ""}">Essilor Brand Page</a>
          <a href="${resolveUrl("search.html")}" class="mobile-nav-link ${active === "search" ? "active" : ""}">Search Catalogue</a>

          <div class="mobile-nav-group-label">Essilor Categories</div>
          ${categories.map((cat) => `<a href="${resolveUrl(cat.route)}" class="mobile-nav-sub">${cat.name}</a>`).join("")}

          <div class="mobile-nav-group-label">Information</div>
          <a href="${resolveUrl("about.html")}" class="mobile-nav-sub">About Us</a>
          <a href="${resolveUrl("contact.html")}" class="mobile-nav-sub">Contact Us</a>
        </div>
      </div>

      <!-- Search Modal -->
      <div class="search-overlay" id="searchOverlay" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Search optical products">
        <div class="search-modal">
          <div class="search-modal-bar">
            ${ICONS.search}
            <input type="search" class="search-modal-input" id="searchModalInput" placeholder="Search by product, brand, category, or index (e.g. Crizal, 1.67, Eyezen)…" autocomplete="off" />
            <button type="button" class="search-modal-close" id="closeSearchModalBtn">Esc</button>
          </div>
          <div class="search-modal-results" id="searchModalResults"></div>
          <div class="search-modal-footer">
            <span>Search across brands, categories, products &amp; lens indices</span>
            <a href="${resolveUrl("search.html")}">Open full search page &rarr;</a>
          </div>
        </div>
      </div>
    `;
  }

  function renderFooter() {
    const footerHost = document.getElementById("site-footer-mount");
    if (!footerHost) return;

    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="${resolveUrl("index.html")}" class="brand-logo">
                ${logoMarkSvg()}
                <span class="brand-logo-text">
                  <span class="brand-logo-name" style="color:#fff;">i vue optical</span>
                  <span class="brand-logo-sub" style="color:rgba(255,255,255,0.6);">refer all brands</span>
                </span>
              </a>
              <p>
                A modern multi-brand optical products catalogue showcasing lens technologies, verified feature charts, stock power ranges, and India consumer reference pricing (₹).
              </p>
            </div>

            <div class="footer-col">
              <h4>Explore</h4>
              <ul>
                <li><a href="${resolveUrl("index.html")}">Home</a></li>
                <li><a href="${resolveUrl("brands/essilor.html")}">Essilor Brand</a></li>
                <li><a href="${resolveUrl("search.html")}">Search Catalogue</a></li>
                <li><a href="${resolveUrl("about.html")}">About Us</a></li>
                <li><a href="${resolveUrl("contact.html")}">Contact Us</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Essilor Collections</h4>
              <ul>
                <li><a href="${resolveUrl("categories/crizal.html")}">Crizal Coatings</a></li>
                <li><a href="${resolveUrl("categories/eyezen.html")}">Eyezen Lenses</a></li>
                <li><a href="${resolveUrl("categories/varilux.html")}">Varilux XR Series</a></li>
                <li><a href="${resolveUrl("categories/stellest.html")}">Stellest</a></li>
                <li><a href="${resolveUrl("categories/transitions-signature.html")}">Transitions Signature</a></li>
                <li><a href="${resolveUrl("categories/other-products.html")}">More Collections</a></li>
              </ul>
            </div>

            <div class="footer-col">
              <h4>Popular Products</h4>
              <ul>
                <li><a href="${resolveUrl("products/crizal-prevencia.html")}">Crizal Prevencia</a></li>
                <li><a href="${resolveUrl("products/crizal-sapphire.html")}">Crizal Sapphire HR</a></li>
                <li><a href="${resolveUrl("products/crizal-rock.html")}">Crizal Rock</a></li>
                <li><a href="${resolveUrl("products/crizal-easy-pro.html")}">Crizal Easy Pro</a></li>
                <li><a href="${resolveUrl("products/eyezen-start.html")}">Eyezen Start Stock</a></li>
                <li><a href="${resolveUrl("products/varilux-xr-series.html")}">Varilux XR Series</a></li>
              </ul>
            </div>
          </div>

          <div class="footer-bottom">
            <span>&copy; 2026 OpticVue Optical Catalogue (Static Reference Demo). Business logo &amp; contact details are placeholders.</span>
            <span>Consumer reference prices in ₹ (INR). Unsupplied booklet values are marked “Needs Verification”.</span>
          </div>
        </div>
      </footer>
    `;
  }

  /* ---------- Interactive Wireup ---------- */
  function bindEvents() {
    // Scroll shadow
    const header = document.getElementById("siteHeader");
    if (header) {
      const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 12);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    // Mobile drawer
    const drawer = document.getElementById("mobileDrawer");
    const openMenu = document.getElementById("openMobileMenuBtn");
    const closeMenu = document.getElementById("closeMobileMenuBtn");
    if (drawer && openMenu && closeMenu) {
      const toggleDrawer = (open) => {
        drawer.classList.toggle("open", open);
        drawer.setAttribute("aria-hidden", open ? "false" : "true");
        document.body.style.overflow = open ? "hidden" : "";
      };
      openMenu.addEventListener("click", () => toggleDrawer(true));
      closeMenu.addEventListener("click", () => toggleDrawer(false));
      drawer.addEventListener("click", (e) => {
        if (e.target === drawer) toggleDrawer(false);
      });
    }

    // Search modal
    const overlay = document.getElementById("searchOverlay");
    const openSearch = document.getElementById("openSearchModalBtn");
    const closeSearch = document.getElementById("closeSearchModalBtn");
    const modalInput = document.getElementById("searchModalInput");

    const setSearchOpen = (open) => {
      if (!overlay) return;
      overlay.classList.toggle("open", open);
      overlay.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.style.overflow = open ? "hidden" : "";
      if (open && modalInput) {
        setTimeout(() => modalInput.focus(), 40);
        if (window.OpticSearch && typeof window.OpticSearch.renderModalResults === "function") {
          window.OpticSearch.renderModalResults(modalInput.value);
        }
      }
    };

    if (openSearch) openSearch.addEventListener("click", () => setSearchOpen(true));
    if (closeSearch) closeSearch.addEventListener("click", () => setSearchOpen(false));
    if (overlay) {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) setSearchOpen(false);
      });
    }

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        if (drawer && drawer.classList.contains("open")) {
          drawer.classList.remove("open");
          document.body.style.overflow = "";
        }
      }
    });

    // Global click handler for compare buttons
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-compare-id]");
      if (!btn) return;
      e.preventDefault();
      toggleCompare(btn.getAttribute("data-compare-id"));
    });
  }

  /* ---------- Expose Shared Helpers ---------- */
  window.OpticUI = {
    ICONS,
    getRoot,
    resolveUrl,
    getCompareIds,
    saveCompareIds,
    toggleCompare,
    syncCompareButtons,
    updateCompareBadges,
    showToast
  };

  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    bindEvents();
    updateCompareBadges();
    syncCompareButtons();
  });
})();
