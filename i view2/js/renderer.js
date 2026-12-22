/* ==========================================================================
   OPTICAL PRODUCTS CATALOGUE — REUSABLE COMPONENT & TABLE RENDERERS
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

  function icon(name) {
    return (window.OpticUI && window.OpticUI.ICONS[name]) || "";
  }

  function url(path) {
    return window.OpticUI ? window.OpticUI.resolveUrl(path) : path;
  }

  /* ---------- Category Card ---------- */
  function renderCategoryCard(cat) {
    const badgeClass =
      cat.status === "full"
        ? "badge-blue"
        : cat.status === "partial"
        ? "badge-navy"
        : "badge-amber";

    return `
      <article class="category-card">
        <a href="${url(cat.route)}" class="category-card-img" aria-label="View ${escapeHtml(cat.name)}">
          <img src="${url(cat.image)}" alt="${escapeHtml(cat.name)} optical lens category" loading="lazy" />
        </a>
        <div class="category-card-body">
          <div class="category-card-top">
            <span class="badge ${badgeClass}">${escapeHtml(cat.badge)}</span>
          </div>
          <h3>${escapeHtml(cat.name)}</h3>
          <p>${escapeHtml(cat.shortIntro)}</p>
          <a href="${url(cat.route)}" class="btn btn-soft btn-sm">
            View Products ${icon("arrowRight")}
          </a>
        </div>
      </article>
    `;
  }

  /* ---------- Product Card ---------- */
  function renderProductCard(product) {
    const cat = window.CATALOG_DATA.categories.find((c) => c.id === product.categoryId);
    const ids = window.OpticUI ? window.OpticUI.getCompareIds() : [];
    const inCompare = ids.includes(product.id);
    const isVerification = product.priceRangeLabel === "Needs Verification";

    return `
      <article class="product-card">
        <a href="${url(product.route)}" class="product-card-media" aria-label="View ${escapeHtml(product.name)} details">
          <span class="badge ${isVerification ? "badge-amber" : "badge-navy"} product-card-badge">${escapeHtml(product.badge)}</span>
          <img src="${url(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy" />
        </a>
        <div class="product-card-body">
          <div class="product-card-cat">${escapeHtml(cat ? cat.name : product.categoryId)}</div>
          <h3>${escapeHtml(product.name)}</h3>
          <p class="product-card-desc">${escapeHtml(product.shortDesc)}</p>
          <ul class="product-feature-list">
            ${product.keyPoints
              .slice(0, 4)
              .map((pt) => `<li>${icon("check")}<span>${escapeHtml(pt)}</span></li>`)
              .join("")}
          </ul>
          <div class="product-card-price">
            <span>Consumer Ref. Price</span>
            <strong>${escapeHtml(product.priceRangeLabel)}</strong>
          </div>
          <div class="product-card-actions">
            <a href="${url(product.route)}" class="btn btn-primary btn-sm">View Details</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- Feature Cards Grid ---------- */
  function renderFeatureCards(container, features) {
    if (!container || !Array.isArray(features)) return;
    container.innerHTML = features
      .map(
        (f) => `
        <div class="feature-card">
          <div class="feature-card-icon">${icon(f.icon || "shield")}</div>
          <h4>${escapeHtml(f.title)}</h4>
          <p>${escapeHtml(f.desc)}</p>
        </div>
      `
      )
      .join("");
  }

  /* ---------- Table A: FSV Crizal Innovation Range ---------- */
  function renderFsvPricingTable(container) {
    if (!container) return;
    const t = window.CATALOG_DATA.fsvCrizalPricing;
    const formatPrice = (val) =>
      val === "-"
        ? `<td class="na-cell">-</td>`
        : `<td class="price-cell">₹${escapeHtml(val)}</td>`;

    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(t.title)}</h3>
            <p>${escapeHtml(t.subtitle)}</p>
          </div>
          <span class="badge badge-blue">INR (₹)</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                ${t.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${t.rows
                .map(
                  (r) => `
                <tr>
                  <td class="index-cell">${escapeHtml(r.index)}</td>
                  ${formatPrice(r.easy)}
                  ${formatPrice(r.rock)}
                  ${formatPrice(r.sapphire)}
                  ${formatPrice(r.prevencia)}
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-footnote">
          ${t.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  /* ---------- Table B: Eyezen Start Stock Price Table ---------- */
  function renderEyezenPricingTable(container) {
    if (!container) return;
    const t = window.CATALOG_DATA.eyezenStartPricing;
    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(t.title)}</h3>
            <p>${escapeHtml(t.subtitle)}</p>
          </div>
          <span class="badge badge-blue">INR (₹)</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                ${t.columns.map((c) => `<th>${escapeHtml(c)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${t.rows
                .map(
                  (r) => `
                <tr>
                  <td class="index-cell">${escapeHtml(r.index)}</td>
                  <td class="price-cell">₹${escapeHtml(r.sapphire)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-footnote">
          ${t.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  /* ---------- Table C: Crizal with Blue Protection Power Range ---------- */
  function renderCrizalBlueTable(container, options = {}) {
    if (!container) return;
    const t = window.CATALOG_DATA.crizalBluePowerRange;
    const filterGroups = options.productFilter || null;
    const baseRows = filterGroups
      ? t.rows.filter((r) => filterGroups.includes(r.product))
      : t.rows;
    const showFilters = options.showFilters !== false && !filterGroups;
    const indices = ["All", ...Array.from(new Set(baseRows.map((r) => r.index)))];
    const tableId = options.id || "crizalBlueTable";

    const buildRowsHtml = (rows) => {
      let lastGroup = "";
      return rows
        .map((r) => {
          let groupHeader = "";
          if (r.product !== lastGroup) {
            lastGroup = r.product;
            groupHeader = `<tr class="group-row"><td colspan="6">${escapeHtml(r.product)}</td></tr>`;
          }
          return `${groupHeader}
            <tr>
              <td class="wrap">${escapeHtml(r.product)}</td>
              <td class="index-cell">${escapeHtml(r.index)}</td>
              <td>${escapeHtml(r.dia)}</td>
              <td>${escapeHtml(r.powerRange)}</td>
              <td>${escapeHtml(r.rp)}</td>
              <td class="${r.maxCyl === "NA" ? "na-cell" : ""}">${escapeHtml(r.maxCyl)}</td>
            </tr>`;
        })
        .join("");
    };

    container.innerHTML = `
      <div class="table-block" id="${escapeHtml(tableId)}">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(options.title || t.title)}</h3>
            <p>${escapeHtml(options.subtitle || t.subtitle)}</p>
          </div>
          ${
            showFilters
              ? `<div class="table-filter-bar" role="group" aria-label="Filter by index">
                  ${indices
                    .map(
                      (idx, i) =>
                        `<button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-idx-filter="${escapeHtml(idx)}">${escapeHtml(idx === "All" ? "All Indices" : idx)}</button>`
                    )
                    .join("")}
                </div>`
              : `<span class="badge badge-neutral">${baseRows.length} rows</span>`
          }
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>INDEX</th>
                <th>DIA</th>
                <th>POWER RANGE</th>
                <th>RP+</th>
                <th>MAX CYL</th>
              </tr>
            </thead>
            <tbody>${buildRowsHtml(baseRows)}</tbody>
          </table>
        </div>
        <div class="table-footnote">
          ${t.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `;

    if (showFilters) {
      const tbody = container.querySelector("tbody");
      container.querySelectorAll("[data-idx-filter]").forEach((btn) => {
        btn.addEventListener("click", () => {
          container.querySelectorAll("[data-idx-filter]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const chosen = btn.getAttribute("data-idx-filter");
          const filtered = chosen === "All" ? baseRows : baseRows.filter((r) => r.index === chosen);
          tbody.innerHTML = buildRowsHtml(filtered);
        });
      });
    }
  }

  /* ---------- Table D: Crizal Clear Power Range ---------- */
  function renderCrizalClearTable(container, options = {}) {
    if (!container) return;
    const t = window.CATALOG_DATA.crizalClearPowerRange;
    const filterGroups = options.productFilter || null;
    const rows = filterGroups
      ? t.rows.filter((r) => filterGroups.includes(r.product))
      : t.rows;

    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(options.title || t.title)}</h3>
            <p>${escapeHtml(options.subtitle || t.subtitle)}</p>
          </div>
          <span class="badge badge-blue">${rows.length} rows</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>PRODUCT</th>
                <th>INDEX</th>
                <th>DIA</th>
                <th>POWER RANGE</th>
                <th>RP+</th>
                <th>MAX CYL</th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td>${escapeHtml(r.product)}</td>
                  <td class="index-cell">${escapeHtml(r.index)}</td>
                  <td>${escapeHtml(r.dia)}</td>
                  <td>${escapeHtml(r.powerRange)}</td>
                  <td>${escapeHtml(r.rp)}</td>
                  <td>${escapeHtml(r.maxCyl)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-footnote">
          ${t.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  /* ---------- Table E: Eyezen Start Stock Power Range ---------- */
  function renderEyezenPowerTable(container, options = {}) {
    if (!container) return;
    const t = window.CATALOG_DATA.eyezenStartPowerRange;
    const indices = ["All", ...Array.from(new Set(t.rows.map((r) => r.index)))];
    const showFilters = options.showFilters !== false;

    const buildRows = (rows) =>
      rows
        .map(
          (r) => `
        <tr>
          <td class="index-cell">${escapeHtml(r.index)}</td>
          <td>${escapeHtml(r.dia)}</td>
          <td>${escapeHtml(r.powerRange)}</td>
          <td>${escapeHtml(r.rp)}</td>
          <td class="${r.maxCyl === "NA" ? "na-cell" : ""}">${escapeHtml(r.maxCyl)}</td>
        </tr>
      `
        )
        .join("");

    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(t.title)}</h3>
            <p>${escapeHtml(t.subtitle)}</p>
          </div>
          ${
            showFilters
              ? `<div class="table-filter-bar" role="group" aria-label="Filter Eyezen by index">
                  ${indices
                    .map(
                      (idx, i) =>
                        `<button type="button" class="filter-chip ${i === 0 ? "active" : ""}" data-eyezen-idx="${escapeHtml(idx)}">${escapeHtml(idx === "All" ? "All Indices" : idx)}</button>`
                    )
                    .join("")}
                </div>`
              : `<span class="badge badge-blue">${t.rows.length} rows</span>`
          }
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>INDEX</th>
                <th>DIA</th>
                <th>POWER RANGE</th>
                <th>RP+</th>
                <th>MAX CYL</th>
              </tr>
            </thead>
            <tbody>${buildRows(t.rows)}</tbody>
          </table>
        </div>
        <div class="table-footnote">
          ${t.notes.map((n) => `<span>${escapeHtml(n)}</span>`).join("")}
        </div>
      </div>
    `;

    if (showFilters) {
      const tbody = container.querySelector("tbody");
      container.querySelectorAll("[data-eyezen-idx]").forEach((btn) => {
        btn.addEventListener("click", () => {
          container.querySelectorAll("[data-eyezen-idx]").forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
          const chosen = btn.getAttribute("data-eyezen-idx");
          const filtered = chosen === "All" ? t.rows : t.rows.filter((r) => r.index === chosen);
          tbody.innerHTML = buildRows(filtered);
        });
      });
    }
  }

  /* ---------- Crizal Feature Matrix Chart ---------- */
  function renderCrizalFeatureMatrix(container) {
    if (!container) return;
    const data = window.CATALOG_DATA;
    const orderedIds = ["crizal-easy-pro", "crizal-rock", "crizal-sapphire", "crizal-prevencia"];
    const prods = orderedIds.map((id) => data.products.find((p) => p.id === id)).filter(Boolean);

    const pill = (val) => {
      if (val === "Included" || val === "Allowed" || val === "Complete UV Protection") {
        return `<span class="matrix-check matrix-yes">${icon("check")} ${escapeHtml(val)}</span>`;
      }
      if (val === "Enhanced" || val === "Optimal Transparency") {
        return `<span class="matrix-check matrix-enhanced">${escapeHtml(val)}</span>`;
      }
      if (val === "Light Scan Technology" || val === "BlueUV Capture") {
        return `<span class="matrix-check matrix-tech">${escapeHtml(val)}</span>`;
      }
      return `<span class="text-muted text-small">${escapeHtml(val)}</span>`;
    };

    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>Crizal Product Feature Chart</h3>
            <p>Exact feature mapping from the supplied reference summary — no assumptions made for unlisted attributes.</p>
          </div>
          <span class="badge badge-navy">4 Coatings</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>FEATURE</th>
                ${prods.map((p) => `<th>${escapeHtml(p.name)}</th>`).join("")}
              </tr>
            </thead>
            <tbody>
              ${data.crizalFeatureMatrix
                .map(
                  (row) => `
                <tr>
                  <td class="index-cell wrap">${escapeHtml(row.label)}</td>
                  ${prods.map((p) => `<td>${pill(p.matrix[row.key])}</td>`).join("")}
                </tr>
              `
                )
                .join("")}
              <tr>
                <td class="index-cell wrap">Signature Technology</td>
                ${prods.map((p) => `<td class="wrap"><strong>${escapeHtml(p.matrix.specialTech)}</strong></td>`).join("")}
              </tr>
            </tbody>
          </table>
        </div>
        <div class="table-footnote">
          <span>Note: For Crizal Rock and Crizal Easy Pro, the supplied overview specifies “BlueUV Capture” without explicitly repeating “allows essential blue light,” so it is labeled transparently rather than assumed.</span>
        </div>
      </div>
    `;
  }

  /* ---------- Product Individual Pricing Table ---------- */
  function renderProductPricingTable(container, product) {
    if (!container || !product) return;
    container.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(product.name)} — Consumer Reference Pricing</h3>
            <p>Original reference values in ₹ (INR) from the supplied India booklet overview</p>
          </div>
          <span class="badge badge-blue">INR (₹)</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th>INDEX</th>
                <th>CONSUMER REF. PRICE (₹)</th>
                <th>SOURCE NOTE</th>
              </tr>
            </thead>
            <tbody>
              ${product.prices
                .map(
                  (p) => `
                <tr>
                  <td class="index-cell">${escapeHtml(p.index)}</td>
                  <td class="${p.price === "-" || p.price === "Needs Verification" ? "na-cell" : "price-cell"}">${escapeHtml(p.price)}</td>
                  <td class="wrap">${escapeHtml(p.note)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---------- Initialize Auto-Mount Data Attributes ---------- */
  function autoInit() {
    const data = window.CATALOG_DATA;
    if (!data) return;

    // Categories grid
    document.querySelectorAll("[data-render-categories]").forEach((el) => {
      const brandId = el.getAttribute("data-brand") || "essilor";
      const list = data.categories.filter((c) => c.brandId === brandId);
      el.innerHTML = list.map(renderCategoryCard).join("");
    });

    // Products grid by category
    document.querySelectorAll("[data-render-products]").forEach((el) => {
      const catId = el.getAttribute("data-category");
      const list = catId ? data.products.filter((p) => p.categoryId === catId) : data.products;
      el.innerHTML = list.map(renderProductCard).join("");
    });

    // Full catalogue tables
    document.querySelectorAll("[data-render-table]").forEach((el) => {
      const type = el.getAttribute("data-render-table");
      if (type === "fsv-crizal-pricing") renderFsvPricingTable(el);
      else if (type === "eyezen-pricing") renderEyezenPricingTable(el);
      else if (type === "crizal-blue-power") renderCrizalBlueTable(el);
      else if (type === "crizal-clear-power") renderCrizalClearTable(el);
      else if (type === "eyezen-power") renderEyezenPowerTable(el);
      else if (type === "crizal-matrix") renderCrizalFeatureMatrix(el);
    });

    // Product detail hydration
    const productId = document.body.getAttribute("data-product-id");
    if (productId) {
      const product = data.products.find((p) => p.id === productId);
      if (product) {
        const featEl = document.getElementById("productFeaturesGrid");
        if (featEl) renderFeatureCards(featEl, product.features);

        const priceEl = document.getElementById("productPricingTable");
        if (priceEl) renderProductPricingTable(priceEl, product);

        const clearEl = document.getElementById("productClearPowerTable");
        if (clearEl && product.clearRowsFilter) {
          renderCrizalClearTable(clearEl, {
            title: `${product.name} — Crizal Clear Power Range`,
            productFilter: product.clearRowsFilter
          });
        }

        const blueEl = document.getElementById("productBluePowerTable");
        if (blueEl && product.blueRowsFilter) {
          renderCrizalBlueTable(blueEl, {
            title: `${product.name} — Crizal with Blue Protection Power Range`,
            subtitle: "Matching stock availability rows from the complete Blue Protection table (shared group labels preserved verbatim).",
            productFilter: product.blueRowsFilter,
            showFilters: false
          });
        }

        const eyezenPowerEl = document.getElementById("productEyezenPowerTable");
        if (eyezenPowerEl && product.isEyezenStart) {
          renderEyezenPowerTable(eyezenPowerEl, { showFilters: true });
        }

        // Related products
        const relEl = document.getElementById("relatedProductsGrid");
        if (relEl) {
          const related = data.products.filter((p) => p.id !== product.id && p.categoryId === product.categoryId);
          const fallback = data.products.filter((p) => p.id !== product.id && p.categoryId !== product.categoryId).slice(0, 3);
          relEl.innerHTML = (related.length ? related : fallback).slice(0, 3).map(renderProductCard).join("");
        }
      }
    }

    if (window.OpticUI) window.OpticUI.syncCompareButtons();
  }

  window.OpticRender = {
    renderCategoryCard,
    renderProductCard,
    renderFeatureCards,
    renderFsvPricingTable,
    renderEyezenPricingTable,
    renderCrizalBlueTable,
    renderCrizalClearTable,
    renderEyezenPowerTable,
    renderCrizalFeatureMatrix,
    renderProductPricingTable,
    escapeHtml
  };

  document.addEventListener("DOMContentLoaded", autoInit);
})();
