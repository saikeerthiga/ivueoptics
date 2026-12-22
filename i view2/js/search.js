/* ==========================================================================
   OPTICAL PRODUCTS CATALOGUE — SEARCH ENGINE (MODAL + FULL PAGE)
   Searches across Product Name, Brand, Category, Features, and Lens Index
   ========================================================================== */

(function () {
  "use strict";

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function buildSearchItems() {
    const data = window.CATALOG_DATA;
    if (!data) return [];

    const items = [];

    data.products.forEach((p) => {
      const brand = data.brands.find((b) => b.id === p.brandId);
      const cat = data.categories.find((c) => c.id === p.categoryId);
      items.push({
        type: "Product",
        id: p.id,
        name: p.name,
        brandId: p.brandId,
        brandName: brand ? brand.name : p.brandId,
        categoryId: p.categoryId,
        categoryName: cat ? cat.name : p.categoryId,
        indices: p.indices || [],
        desc: p.shortDesc,
        route: p.route,
        image: p.image,
        badge: p.priceRangeLabel,
        productObj: p,
        haystack: [
          p.name,
          p.shortName,
          brand ? brand.name : "",
          cat ? cat.name : "",
          p.shortDesc,
          p.tagline,
          (p.indices || []).join(" "),
          (p.keyPoints || []).join(" ")
        ]
          .join(" ")
          .toLowerCase()
      });
    });

    data.categories.forEach((c) => {
      const brand = data.brands.find((b) => b.id === c.brandId);
      items.push({
        type: "Category",
        id: c.id,
        name: c.name,
        brandId: c.brandId,
        brandName: brand ? brand.name : c.brandId,
        categoryId: c.id,
        categoryName: c.name,
        indices: [],
        desc: c.shortIntro,
        route: c.route,
        image: c.image,
        badge: "Category",
        haystack: [c.name, c.title, brand ? brand.name : "", c.shortIntro, c.description]
          .join(" ")
          .toLowerCase()
      });
    });

    return items;
  }

  function renderModalResults(query) {
    const host = document.getElementById("searchModalResults");
    if (!host) return;

    const q = (query || "").trim().toLowerCase();
    const items = buildSearchItems();
    const url = (p) => (window.OpticUI ? window.OpticUI.resolveUrl(p) : p);

    const matches = q
      ? items.filter((item) => item.haystack.includes(q))
      : items.slice(0, 8);

    if (!matches.length) {
      host.innerHTML = `
        <div class="empty-state" style="border:0;background:transparent;padding:34px 20px;">
          <h3>No matches found for “${escapeHtml(query)}”</h3>
          <p>Try searching for <strong>Crizal</strong>, <strong>Eyezen</strong>, <strong>Varilux</strong>, <strong>Prevencia</strong>, or an index like <strong>1.56</strong> or <strong>1.67</strong>.</p>
        </div>
      `;
      return;
    }

    host.innerHTML = matches
      .slice(0, 10)
      .map(
        (item) => `
        <a href="${url(item.route)}" class="search-result-item">
          <div class="search-result-thumb">
            <img src="${url(item.image)}" alt="${escapeHtml(item.name)}" />
          </div>
          <div class="search-result-meta">
            <div class="search-result-title">${escapeHtml(item.name)}</div>
            <div class="search-result-desc">${escapeHtml(item.brandName)} &bull; ${escapeHtml(item.categoryName)} — ${escapeHtml(item.desc)}</div>
          </div>
          <span class="search-result-badge">${escapeHtml(item.type === "Product" ? item.badge : "Category")}</span>
        </a>
      `
      )
      .join("");
  }

  function initFullSearchPage() {
    const qInput = document.getElementById("pageSearchQuery");
    const brandSelect = document.getElementById("pageSearchBrand");
    const catSelect = document.getElementById("pageSearchCategory");
    const idxSelect = document.getElementById("pageSearchIndex");
    const resetBtn = document.getElementById("pageSearchReset");
    const resultsHost = document.getElementById("pageSearchResults");
    const countEl = document.getElementById("pageSearchCount");
    const catResultsHost = document.getElementById("pageSearchCategories");

    if (!resultsHost) return;

    const data = window.CATALOG_DATA;

    // Populate filter dropdowns
    if (brandSelect) {
      brandSelect.innerHTML =
        `<option value="all">All Brands</option>` +
        data.brands.map((b) => `<option value="${escapeHtml(b.id)}">${escapeHtml(b.name)}</option>`).join("");
    }
    if (catSelect) {
      catSelect.innerHTML =
        `<option value="all">All Categories</option>` +
        data.categories.map((c) => `<option value="${escapeHtml(c.id)}">${escapeHtml(c.name)}</option>`).join("");
    }

    // Read URL query params if passed
    const params = new URLSearchParams(window.location.search);
    if (params.get("q") && qInput) qInput.value = params.get("q");
    if (params.get("category") && catSelect) catSelect.value = params.get("category");
    if (params.get("index") && idxSelect) idxSelect.value = params.get("index");

    function runFilter() {
      const q = (qInput ? qInput.value : "").trim().toLowerCase();
      const brand = brandSelect ? brandSelect.value : "all";
      const cat = catSelect ? catSelect.value : "all";
      const idx = idxSelect ? idxSelect.value : "all";

      const matchedProducts = data.products.filter((p) => {
        if (brand !== "all" && p.brandId !== brand) return false;
        if (cat !== "all" && p.categoryId !== cat) return false;
        if (idx !== "all" && !(p.indices || []).includes(idx)) return false;
        if (q) {
          const catObj = data.categories.find((c) => c.id === p.categoryId);
          const brandObj = data.brands.find((b) => b.id === p.brandId);
          const text = [
            p.name,
            p.tagline,
            p.shortDesc,
            catObj ? catObj.name : "",
            brandObj ? brandObj.name : "",
            (p.indices || []).join(" "),
            (p.keyPoints || []).join(" ")
          ]
            .join(" ")
            .toLowerCase();
          if (!text.includes(q)) return false;
        }
        return true;
      });

      const matchedCategories =
        idx === "all"
          ? data.categories.filter((c) => {
              if (brand !== "all" && c.brandId !== brand) return false;
              if (cat !== "all" && c.id !== cat) return false;
              if (q) {
                const text = [c.name, c.title, c.shortIntro].join(" ").toLowerCase();
                if (!text.includes(q)) return false;
              }
              return true;
            })
          : [];

      if (countEl) {
        countEl.textContent = `${matchedProducts.length} product${matchedProducts.length === 1 ? "" : "s"} found`;
      }

      if (matchedProducts.length) {
        resultsHost.innerHTML = matchedProducts
          .map((p) => window.OpticRender.renderProductCard(p))
          .join("");
      } else {
        resultsHost.innerHTML = `
          <div class="empty-state" style="grid-column:1 / -1;">
            <h3>No products match your current filters</h3>
            <p>Try clearing the index filter or searching with a broader term like <strong>Crizal</strong>, <strong>Eyezen</strong>, or <strong>Varilux</strong>.</p>
            <button type="button" class="btn btn-primary btn-sm" id="emptyResetBtn">Reset Filters</button>
          </div>
        `;
        const er = document.getElementById("emptyResetBtn");
        if (er) er.addEventListener("click", resetFilters);
      }

      if (catResultsHost) {
        const wrapper = document.getElementById("pageSearchCategoriesSection");
        if (matchedCategories.length && (q || cat !== "all")) {
          if (wrapper) wrapper.style.display = "block";
          catResultsHost.innerHTML = matchedCategories
            .map((c) => window.OpticRender.renderCategoryCard(c))
            .join("");
        } else {
          if (wrapper) wrapper.style.display = "none";
          catResultsHost.innerHTML = "";
        }
      }

      if (window.OpticUI) window.OpticUI.syncCompareButtons();
    }

    function resetFilters() {
      if (qInput) qInput.value = "";
      if (brandSelect) brandSelect.value = "all";
      if (catSelect) catSelect.value = "all";
      if (idxSelect) idxSelect.value = "all";
      runFilter();
    }

    if (qInput) qInput.addEventListener("input", runFilter);
    if (brandSelect) brandSelect.addEventListener("change", runFilter);
    if (catSelect) catSelect.addEventListener("change", runFilter);
    if (idxSelect) idxSelect.addEventListener("change", runFilter);
    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    runFilter();
  }

  window.OpticSearch = { renderModalResults };

  document.addEventListener("DOMContentLoaded", () => {
    // Wire modal input once main.js injects header
    setTimeout(() => {
      const modalInput = document.getElementById("searchModalInput");
      if (modalInput) {
        modalInput.addEventListener("input", () => renderModalResults(modalInput.value));
      }
    }, 0);

    initFullSearchPage();
  });
})();
