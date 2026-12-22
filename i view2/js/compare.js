/* ==========================================================================
   OPTICAL PRODUCTS CATALOGUE — SIDE-BY-SIDE PRODUCT COMPARISON
   Compares any two products using verified catalog data only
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

  function url(path) {
    return window.OpticUI ? window.OpticUI.resolveUrl(path) : path;
  }

  function summarizePowerRange(product) {
    const data = window.CATALOG_DATA;
    if (product.isEyezenStart) {
      return `11 stock rows across indices 1.56, 1.60, 1.67** (DIA 65–80; up to -12 Only SPH / +6*)`;
    }
    const parts = [];
    if (product.clearRowsFilter) {
      const count = data.crizalClearPowerRange.rows.filter((r) =>
        product.clearRowsFilter.includes(r.product)
      ).length;
      parts.push(`Crizal Clear: ${count} rows (1.56)`);
    }
    if (product.blueRowsFilter) {
      const count = data.crizalBluePowerRange.rows.filter((r) =>
        product.blueRowsFilter.includes(r.product)
      ).length;
      parts.push(`Blue Protection: ${count} rows`);
    }
    return parts.length ? parts.join(" • ") : "Needs Verification";
  }

  function getPriceByIndex(product, index) {
    const entry = (product.prices || []).find((p) => p.index === index);
    return entry ? entry.price : "-";
  }

  function renderComparison(idA, idB) {
    const host = document.getElementById("compareTableMount");
    if (!host) return;
    const data = window.CATALOG_DATA;
    const pA = data.products.find((p) => p.id === idA);
    const pB = data.products.find((p) => p.id === idB);

    if (!pA || !pB) {
      host.innerHTML = `<div class="empty-state"><h3>Select two products to compare</h3><p>Use the dropdown selectors above to view a side-by-side comparison.</p></div>`;
      return;
    }

    const catA = data.categories.find((c) => c.id === pA.categoryId);
    const catB = data.categories.find((c) => c.id === pB.categoryId);

    const rows = [
      { label: "Category", a: catA ? catA.name : pA.categoryId, b: catB ? catB.name : pB.categoryId },
      { label: "Signature Technology", a: pA.matrix.specialTech, b: pB.matrix.specialTech },
      { label: "Consumer Ref. Price Range (₹)", a: pA.priceRangeLabel, b: pB.priceRangeLabel, highlight: true },
      { label: "Available Indices", a: pA.indices.length ? pA.indices.join(", ") : "Needs Verification", b: pB.indices.length ? pB.indices.join(", ") : "Needs Verification" },
      { label: "Power Range Coverage", a: summarizePowerRange(pA), b: summarizePowerRange(pB) },
      { label: "Reduced Reflection", a: pA.matrix.reducedReflection, b: pB.matrix.reducedReflection },
      { label: "Scratch Resistance", a: pA.matrix.scratchResistance, b: pB.matrix.scratchResistance },
      { label: "Smudge Resistance", a: pA.matrix.smudgeResistance, b: pB.matrix.smudgeResistance },
      { label: "Water Repellency", a: pA.matrix.waterRepellency, b: pB.matrix.waterRepellency },
      { label: "Dust Repellency", a: pA.matrix.dustRepellency, b: pB.matrix.dustRepellency },
      { label: "Blue-Violet Light Filtering", a: pA.matrix.blueVioletFilter, b: pB.matrix.blueVioletFilter },
      { label: "Essential Blue Light", a: pA.matrix.essentialBlueLight, b: pB.matrix.essentialBlueLight },
      { label: "UV Protection", a: pA.matrix.uvProtection, b: pB.matrix.uvProtection },
      { label: "Price — Index 1.50", a: getPriceByIndex(pA, "1.50"), b: getPriceByIndex(pB, "1.50") },
      { label: "Price — Index 1.56", a: getPriceByIndex(pA, "1.56"), b: getPriceByIndex(pB, "1.56") },
      { label: "Price — Index 1.59", a: getPriceByIndex(pA, "1.59"), b: getPriceByIndex(pB, "1.59") },
      { label: "Price — Index 1.60", a: getPriceByIndex(pA, "1.60"), b: getPriceByIndex(pB, "1.60") },
      { label: "Price — Index 1.67", a: getPriceByIndex(pA, "1.67"), b: getPriceByIndex(pB, "1.67") }
    ];

    host.innerHTML = `
      <div class="table-block">
        <div class="table-block-header">
          <div>
            <h3>${escapeHtml(pA.name)} vs. ${escapeHtml(pB.name)}</h3>
            <p>Comparison based strictly on supplied Essilor reference information. Missing booklet values appear as “Needs Verification”.</p>
          </div>
          <span class="badge badge-navy">Side-by-Side</span>
        </div>
        <div class="table-scroll">
          <table class="data-table">
            <thead>
              <tr>
                <th style="width:24%;">Specification</th>
                <th style="width:38%;background:#112d52;">
                  <div class="compare-product-head">
                    <img src="${url(pA.image)}" alt="${escapeHtml(pA.name)}" />
                    <span style="font-size:1rem;text-transform:none;letter-spacing:0;">${escapeHtml(pA.name)}</span>
                    <a href="${url(pA.route)}" class="btn btn-outline-light btn-sm">View Full Details</a>
                  </div>
                </th>
                <th style="width:38%;background:#005ca9;">
                  <div class="compare-product-head">
                    <img src="${url(pB.image)}" alt="${escapeHtml(pB.name)}" />
                    <span style="font-size:1rem;text-transform:none;letter-spacing:0;">${escapeHtml(pB.name)}</span>
                    <a href="${url(pB.route)}" class="btn btn-outline-light btn-sm">View Full Details</a>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td class="index-cell wrap">${escapeHtml(r.label)}</td>
                  <td class="wrap ${r.highlight ? "price-cell" : ""}">${escapeHtml(r.a)}</td>
                  <td class="wrap ${r.highlight ? "price-cell" : ""}">${escapeHtml(r.b)}</td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
        <div class="table-footnote">
          <span>Note: For complete row-by-row DIA, Power Range, RP+, and MAX CYL values, open each product's full details page above.</span>
        </div>
      </div>
    `;
  }

  function initComparePage() {
    const selA = document.getElementById("compareSelectA");
    const selB = document.getElementById("compareSelectB");
    if (!selA || !selB) return;

    const data = window.CATALOG_DATA;
    const optionsHtml = data.products
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`)
      .join("");
    selA.innerHTML = optionsHtml;
    selB.innerHTML = optionsHtml;

    const stored = window.OpticUI ? window.OpticUI.getCompareIds() : [];
    const defaultA = stored[0] || "crizal-sapphire";
    const defaultB =
      stored[1] || (defaultA === "crizal-prevencia" ? "crizal-rock" : "crizal-prevencia");

    selA.value = defaultA;
    selB.value = defaultB;

    const update = () => {
      if (window.OpticUI) window.OpticUI.saveCompareIds([selA.value, selB.value]);
      renderComparison(selA.value, selB.value);
    };

    selA.addEventListener("change", update);
    selB.addEventListener("change", update);
    update();
  }

  document.addEventListener("DOMContentLoaded", initComparePage);
})();
