import { SITE_CONFIG, AUTOMATION_BRANCHES } from "./data/branches.js";

const sortedBranches = [...AUTOMATION_BRANCHES].sort((a, b) => a.order - b.order);

const appState = {
  viewMode: "all", // 'all' | 'focused'
  activeBranchId: sortedBranches[0]?.id || "",
};

const simStates = {};

/* ==================== Utilities ==================== */
function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMoney(amount) {
  const num = Number(amount) || 0;
  return `$${num.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function buildWhatsAppUrl(message) {
  const base = SITE_CONFIG.contact.whatsappBaseUrl.replace(/\/$/, "");
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.classList.remove("is-visible");
  }, 2800);
}

function copyToClipboard(text, successMsg) {
  if (navigator.clipboard?.writeText) {
    navigator.clipboard
      .writeText(text)
      .then(() => showToast(successMsg))
      .catch(() => showToast(successMsg));
  } else {
    showToast(successMsg);
  }
}

/* ==================== Theme & Global Binding ==================== */
function applySiteConfig() {
  const { theme, brandName, slogan, serviceMode, logoPath, contact } = SITE_CONFIG;
  const root = document.documentElement;
  if (theme) {
    root.style.setProperty("--primary-blue", theme.primaryBlue);
    root.style.setProperty("--tech-cyan", theme.techCyan);
    root.style.setProperty("--amber-accent", theme.amberAccent);
    root.style.setProperty("--deep-navy", theme.deepNavy);
    root.style.setProperty("--light-bg", theme.lightBg);
    root.style.setProperty("--surface-white", theme.surfaceWhite);
  }

  document.title = `${brandName} · Portafolio Interactivo`;

  const headerLogo = document.getElementById("headerLogo");
  if (headerLogo && logoPath) {
    headerLogo.src = logoPath;
    headerLogo.alt = `${brandName} Logo`;
  }

  const footerLogo = document.getElementById("footerLogo");
  if (footerLogo && logoPath) {
    footerLogo.src = logoPath;
    footerLogo.alt = `${brandName} Logo`;
  }

  const heroSlogan = document.getElementById("heroSlogan");
  if (heroSlogan) heroSlogan.textContent = slogan;

  const footerSlogan = document.getElementById("footerSlogan");
  if (footerSlogan) footerSlogan.textContent = slogan;

  const headerService = document.getElementById("headerServiceMode");
  if (headerService) {
    headerService.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span>${escapeHtml(
      serviceMode
    )}`;
  }

  const heroService = document.getElementById("heroServiceMode");
  if (heroService) heroService.textContent = serviceMode;

  const footerService = document.getElementById("footerServiceMode");
  if (footerService) footerService.textContent = serviceMode;

  const branchCountPill = document.getElementById("branchCountPill");
  if (branchCountPill) branchCountPill.textContent = `${sortedBranches.length} ramas`;

  const defaultMsg = `Hola ${brandName}, vi su portafolio interactivo y me gustaría conversar sobre una solución para mi negocio.`;
  const waHref = buildWhatsAppUrl(defaultMsg);

  ["headerWhatsappBtn", "heroWhatsappBtn", "contactWhatsappBtn", "floatingWhatsapp"].forEach(
    (id) => {
      const btn = document.getElementById(id);
      if (btn) btn.href = waHref;
    }
  );

  const emailBtn = document.getElementById("contactEmailBtn");
  if (emailBtn) emailBtn.href = `mailto:${contact.email}`;

  const igLink = document.getElementById("footerInstagramLink");
  if (igLink) igLink.href = contact.instagramUrl;

  const footerYear = document.getElementById("footerYear");
  if (footerYear) footerYear.textContent = `© ${new Date().getFullYear()} ${brandName}`;

  const detailsGrid = document.getElementById("contactDetailsGrid");
  if (detailsGrid) {
    detailsGrid.innerHTML = `
      <a class="contact-item" href="${waHref}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="contact-item-label">WhatsApp Directo</span>
          <span class="contact-item-val">${escapeHtml(contact.phoneDisplay)}</span>
        </div>
        <span aria-hidden="true">↗</span>
      </a>
      <a class="contact-item" href="mailto:${escapeHtml(contact.email)}">
        <div>
          <span class="contact-item-label">Correo Electrónico</span>
          <span class="contact-item-val">${escapeHtml(contact.email)}</span>
        </div>
        <span aria-hidden="true">↗</span>
      </a>
      <a class="contact-item" href="${escapeHtml(contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">
        <div>
          <span class="contact-item-label">Instagram</span>
          <span class="contact-item-val">@${escapeHtml(brandName.toLowerCase())} · Ver perfil</span>
        </div>
        <span aria-hidden="true">↗</span>
      </a>
      <div class="contact-item">
        <div>
          <span class="contact-item-label">Modalidad</span>
          <span class="contact-item-val">${escapeHtml(serviceMode)} · Atención personalizada</span>
        </div>
        <span aria-hidden="true">⚡</span>
      </div>
    `;
  }
}

/* ==================== Navigation & Quick Hub ==================== */
function renderHeroQuickNav() {
  const list = document.getElementById("heroQuickNav");
  if (!list) return;

  list.innerHTML = sortedBranches
    .map(
      (b) => `
      <button type="button" class="hub-item" data-jump-branch="${escapeHtml(b.id)}">
        <span class="hub-step">0${b.order}</span>
        <span>
          <span class="hub-item-title">${escapeHtml(b.title)}</span>
          <span class="hub-item-cat">${escapeHtml(b.category)} · ${escapeHtml(b.badge)}</span>
        </span>
        <span class="hub-arrow" aria-hidden="true">→</span>
      </button>
    `
    )
    .join("");

  list.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-jump-branch]");
    if (!btn) return;
    jumpToBranch(btn.dataset.jumpBranch);
  });
}

function renderBranchPills() {
  const container = document.getElementById("branchPills");
  if (!container) return;

  container.innerHTML = sortedBranches
    .map(
      (b) => `
      <button
        type="button"
        class="branch-pill ${b.id === appState.activeBranchId ? "is-active" : ""}"
        data-pill-branch="${escapeHtml(b.id)}"
      >
        <span class="branch-pill-num">0${b.order}</span>
        <span>${escapeHtml(b.category)}</span>
      </button>
    `
    )
    .join("");

  container.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-pill-branch]");
    if (!btn) return;
    jumpToBranch(btn.dataset.pillBranch);
  });
}

function bindViewModeToggle() {
  document.querySelectorAll("[data-view-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      appState.viewMode = btn.dataset.viewMode;
      document.querySelectorAll("[data-view-mode]").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.viewMode === appState.viewMode);
      });
      syncBranchVisibility();
    });
  });
}

function syncBranchVisibility() {
  document.querySelectorAll(".branch-card").forEach((card) => {
    const id = card.dataset.branchId;
    const isActive = id === appState.activeBranchId;
    card.classList.toggle("is-highlighted", isActive);
    card.classList.toggle("is-hidden", appState.viewMode === "focused" && !isActive);
  });

  document.querySelectorAll(".branch-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.pillBranch === appState.activeBranchId);
  });
}

function jumpToBranch(branchId) {
  appState.activeBranchId = branchId;
  syncBranchVisibility();
  const target = document.getElementById(branchId);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

/* ==================== Branch Cards Rendering ==================== */
function initSimulatorStates() {
  sortedBranches.forEach((branch) => {
    const data = branch.simulatorData;
    if (branch.simulatorType === "catalog") {
      simStates[branch.id] = {
        search: "",
        category: "Todos",
        cart: { "jd-01": 1 },
        showPreview: false,
      };
    } else if (branch.simulatorType === "excel-transform") {
      const defaults = data.afterFormDefaults;
      simStates[branch.id] = {
        mode: "after", // 'before' | 'after'
        activeStep: 2,
        form: {
          client: defaults.client,
          service: defaults.service,
          quantity: defaults.quantity,
          unitPrice: defaults.unitPrice,
        },
        records: [
          {
            id: "REG-001",
            client: defaults.client,
            service: defaults.service,
            quantity: defaults.quantity,
            unitPrice: defaults.unitPrice,
            total: defaults.quantity * defaults.unitPrice,
            status: defaults.status,
          },
        ],
      };
    } else if (branch.simulatorType === "analytics") {
      simStates[branch.id] = {
        tab: "dashboard", // 'report' | 'dashboard'
        severityFilter: "todas",
        liveSales: 2840,
        liveOrders: 19,
        hourlyBars: [34, 48, 42, 65, 58, 76, 84],
        resolvedSkus: new Set(),
      };
    } else if (branch.simulatorType === "architecture") {
      simStates[branch.id] = {
        selectedNodeId: "node-3",
      };
    } else if (branch.simulatorType === "inventory") {
      simStates[branch.id] = {
        filter: "todos",
        items: data.items.map((item) => ({ ...item })),
      };
    }
  });
}

function renderAllBranches() {
  const container = document.getElementById("branchesContainer");
  if (!container) return;

  container.innerHTML = sortedBranches
    .map((branch) => {
      const hasMedia =
        (branch.mediaType === "image" || branch.mediaType === "video") &&
        Boolean(branch.mediaUrl);
      const waHref = buildWhatsAppUrl(branch.ctaMessage);

      return `
        <article
          class="branch-card ${branch.id === appState.activeBranchId ? "is-highlighted" : ""}"
          id="${escapeHtml(branch.id)}"
          data-branch-id="${escapeHtml(branch.id)}"
        >
          <div class="branch-grid">
            <div class="branch-info">
              <div>
                <div class="branch-meta">
                  <span class="branch-order">0${branch.order}</span>
                  <span class="branch-category">${escapeHtml(branch.category)}</span>
                  <span class="branch-badge">${escapeHtml(branch.badge)}</span>
                </div>

                <h2 class="branch-title">${escapeHtml(branch.title)}</h2>
                <p class="branch-subtitle">${escapeHtml(branch.subtitle)}</p>

                <div class="ps-grid">
                  <div class="ps-box ps-box-problem">
                    <span class="ps-label">⚠ El problema habitual</span>
                    <p>${escapeHtml(branch.problem)}</p>
                  </div>
                  <div class="ps-box ps-box-solution">
                    <span class="ps-label">✦ Solución EnlacApp</span>
                    <p>${escapeHtml(branch.solution)}</p>
                  </div>
                </div>

                <ul class="highlights-list">
                  ${branch.highlights
                    .map(
                      (item) => `
                    <li>
                      <span class="check-icon" aria-hidden="true">✓</span>
                      <span>${escapeHtml(item)}</span>
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              </div>

              <div class="branch-cta-area">
                <div class="branch-cta-buttons">
                  <button
                    type="button"
                    class="btn btn-preview-toggle btn-md"
                    data-toggle-preview="${escapeHtml(branch.id)}"
                    aria-expanded="false"
                    aria-controls="stage-${escapeHtml(branch.id)}"
                  >
                    👁 Ver vista previa interactiva
                  </button>
                  <a
                    href="./demo.html?branch=${encodeURIComponent(branch.id)}"
                    class="btn btn-amber btn-md"
                  >
                    ⚡ Realizar demo
                  </a>
                  <a
                    href="./videos.html?branch=${encodeURIComponent(branch.id)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-soft btn-md"
                  >
                    🎬 Ver video de demo
                  </a>
                  <a
                    href="${waHref}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="btn btn-primary btn-md"
                  >
                    ${escapeHtml(branch.ctaText)} →
                  </a>
                </div>
                <span class="cta-note">Demos en memoria sin base de datos · En móvil la vista previa es compacta</span>
              </div>
            </div>

            <div class="branch-stage" id="stage-${escapeHtml(branch.id)}" hidden>
              <div class="stage-toolbar">
                <div class="stage-title-wrap">
                  <span class="live-chip">
                    <span class="pulse-dot" aria-hidden="true"></span>
                    Vista previa interactiva
                  </span>
                  <span class="stage-caption">${escapeHtml(branch.mediaCaption)}</span>
                </div>
                <div class="stage-toolbar-right">
                  ${
                    hasMedia
                      ? `
                    <div class="stage-tabs" data-media-switcher="${escapeHtml(branch.id)}">
                      <button type="button" class="stage-tab is-active" data-stage-tab="sim">
                        Demo interactiva
                      </button>
                      <button type="button" class="stage-tab" data-stage-tab="media">
                        Vista real
                      </button>
                    </div>
                  `
                      : ""
                  }
                  <a
                    href="./demo.html?branch=${encodeURIComponent(branch.id)}"
                    class="btn btn-soft btn-sm"
                  >
                    Realizar demo ↗
                  </a>
                  <button
                    type="button"
                    class="btn btn-outline-dark btn-sm"
                    data-close-preview="${escapeHtml(branch.id)}"
                  >
                    ✕ Ocultar
                  </button>
                </div>
              </div>

              <div class="stage-sim-slot" id="sim-${escapeHtml(branch.id)}"></div>
              ${hasMedia ? renderMediaSlot(branch) : ""}
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Bind interactive preview open/close toggles (open on desktop web, compact/closed on mobile)
  const manualPreviewOverrides = new Set();

  const setPreviewOpen = (branchId, shouldOpen, isUserAction = false) => {
    const card = document.querySelector(`.branch-card[data-branch-id="${branchId}"]`);
    const stage = document.getElementById(`stage-${branchId}`);
    const toggleBtn = document.querySelector(`[data-toggle-preview="${branchId}"]`);
    if (!card || !stage || !toggleBtn) return;

    if (isUserAction) manualPreviewOverrides.add(branchId);

    card.classList.toggle("is-preview-open", shouldOpen);
    stage.hidden = !shouldOpen;
    toggleBtn.setAttribute("aria-expanded", String(shouldOpen));
    toggleBtn.classList.toggle("is-open", shouldOpen);
    toggleBtn.textContent = shouldOpen
      ? "✕ Ocultar vista previa"
      : "👁 Ver vista previa interactiva";

    if (isUserAction && shouldOpen && window.innerWidth <= 1020) {
      stage.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  };

  const syncDefaultPreviewsForViewport = () => {
    const isDesktopWeb = window.innerWidth > 1020;
    sortedBranches.forEach((b) => {
      if (!manualPreviewOverrides.has(b.id)) {
        setPreviewOpen(b.id, isDesktopWeb, false);
      }
    });
  };

  document.querySelectorAll("[data-toggle-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.togglePreview;
      const isCurrentlyOpen = btn.getAttribute("aria-expanded") === "true";
      setPreviewOpen(id, !isCurrentlyOpen, true);
    });
  });

  document.querySelectorAll("[data-close-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setPreviewOpen(btn.dataset.closePreview, false, true);
    });
  });

  syncDefaultPreviewsForViewport();
  window.addEventListener("resize", syncDefaultPreviewsForViewport);

  // Bind media/sim tabs if Cloudinary media is configured
  document.querySelectorAll("[data-media-switcher]").forEach((switcher) => {
    const branchId = switcher.dataset.mediaSwitcher;
    switcher.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-stage-tab]");
      if (!btn) return;
      const mode = btn.dataset.stageTab;
      switcher.querySelectorAll("[data-stage-tab]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      const simSlot = document.getElementById(`sim-${branchId}`);
      const mediaSlot = document.getElementById(`media-${branchId}`);
      if (simSlot && mediaSlot) {
        simSlot.hidden = mode !== "sim";
        mediaSlot.hidden = mode !== "media";
      }
    });
  });

  // Render every interactive simulator
  sortedBranches.forEach((branch) => renderSimulator(branch));
}

function renderMediaSlot(branch) {
  const mediaHtml =
    branch.mediaType === "video"
      ? `<video src="${escapeHtml(branch.mediaUrl)}" controls playsinline preload="metadata"></video>`
      : `<img src="${escapeHtml(branch.mediaUrl)}" alt="${escapeHtml(branch.mediaCaption)}" loading="lazy" />`;

  return `
    <div class="media-frame" id="media-${escapeHtml(branch.id)}" hidden>
      ${mediaHtml}
      <div class="media-caption-bar">${escapeHtml(branch.mediaCaption)}</div>
    </div>
  `;
}

function renderSimulator(branch) {
  const slot = document.getElementById(`sim-${branch.id}`);
  if (!slot) return;

  switch (branch.simulatorType) {
    case "catalog":
      renderCatalogSimulator(branch, slot);
      break;
    case "excel-transform":
      renderExcelSimulator(branch, slot);
      break;
    case "analytics":
      renderAnalyticsSimulator(branch, slot);
      break;
    case "architecture":
      renderArchitectureSimulator(branch, slot);
      break;
    case "inventory":
      renderInventorySimulator(branch, slot);
      break;
    default:
      slot.innerHTML = "";
  }
}

/* ==================== Simulator 1: Mobile Catalog ==================== */
function renderCatalogSimulator(branch, slot) {
  const state = simStates[branch.id];
  const { storeName, categories, products } = branch.simulatorData;

  const filtered = products.filter((p) => {
    const matchesCat = state.category === "Todos" || p.category === state.category;
    const q = state.search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const cartEntries = Object.entries(state.cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const prod = products.find((p) => p.id === id);
      return prod ? { ...prod, qty, subtotal: prod.price * qty } : null;
    })
    .filter(Boolean);

  const totalItems = cartEntries.reduce((sum, i) => sum + i.qty, 0);
  const totalAmount = cartEntries.reduce((sum, i) => sum + i.subtotal, 0);

  const waOrderText =
    cartEntries.length > 0
      ? [
          `Hola ${storeName}, quiero realizar el siguiente pedido:`,
          "",
          ...cartEntries.map(
            (i) => `• ${i.qty}x ${i.name} — ${formatMoney(i.subtotal)}`
          ),
          "",
          `Total estimado: ${formatMoney(totalAmount)}`,
          "(Generado desde el catálogo web EnlacApp)",
        ].join("\n")
      : "Agrega productos al carrito para generar el mensaje de pedido automático.";

  slot.innerHTML = `
    <div class="phone-shell">
      <div class="phone-topbar">
        <div class="phone-notch" aria-hidden="true"></div>
        <div class="phone-store-row">
          <div>
            <div class="phone-store-name">${escapeHtml(storeName)}</div>
            <div class="phone-store-sub">Catálogo móvil · Stock en línea</div>
          </div>
          <button type="button" class="phone-cart-pill" data-cat-toggle-preview>
            🛒 ${totalItems} ${totalItems === 1 ? "item" : "items"}
          </button>
        </div>
      </div>

      <div class="phone-body">
        <input
          type="search"
          class="catalog-search"
          placeholder="Buscar fragancia o categoría..."
          value="${escapeHtml(state.search)}"
          data-cat-search
        />

        <div class="chip-row">
          ${categories
            .map(
              (cat) => `
            <button
              type="button"
              class="filter-chip ${state.category === cat ? "is-active" : ""}"
              data-cat-filter="${escapeHtml(cat)}"
            >
              ${escapeHtml(cat)}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="catalog-products">
          ${
            filtered.length
              ? filtered
                  .map((p) => {
                    const qty = state.cart[p.id] || 0;
                    const swatchClass = `swatch-${p.category.toLowerCase()}`;
                    return `
                    <div class="product-row">
                      <div class="product-swatch ${swatchClass}" aria-hidden="true">
                        ${escapeHtml(p.category.slice(0, 1))}
                      </div>
                      <div>
                        <span class="product-tag">${escapeHtml(p.tag)}</span>
                        <div class="product-name">${escapeHtml(p.name)}</div>
                        <div class="product-meta">
                          <strong>${formatMoney(p.price)}</strong> · Disp: ${p.stock} u.
                        </div>
                      </div>
                      <div class="qty-control">
                        <button
                          type="button"
                          class="qty-btn"
                          data-cat-dec="${escapeHtml(p.id)}"
                          aria-label="Restar ${escapeHtml(p.name)}"
                        >−</button>
                        <span class="qty-val">${qty}</span>
                        <button
                          type="button"
                          class="qty-btn is-add"
                          data-cat-inc="${escapeHtml(p.id)}"
                          aria-label="Agregar ${escapeHtml(p.name)}"
                        >+</button>
                      </div>
                    </div>
                  `;
                  })
                  .join("")
              : `<p style="font-size:0.84rem;color:#64748b;text-align:center;margin:1rem 0;">No se encontraron productos para esa búsqueda.</p>`
          }
        </div>
      </div>

      <div class="phone-cart-bar">
        <div class="cart-summary-row">
          <span>Pedido (${totalItems} productos)</span>
          <span class="cart-total">${formatMoney(totalAmount)}</span>
        </div>

        ${
          state.showPreview
            ? `<div class="wa-preview-box">${escapeHtml(waOrderText)}</div>`
            : ""
        }

        <div class="cart-btn-row">
          <a
            href="${buildWhatsAppUrl(waOrderText)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-amber btn-sm"
            style="width:100%;"
          >
            Enviar pedido a WhatsApp
          </a>
          <button type="button" class="btn btn-outline-light btn-sm" data-cat-toggle-preview>
            ${state.showPreview ? "Ocultar" : "Ver texto"}
          </button>
        </div>
      </div>
    </div>
  `;

  const searchInput = slot.querySelector("[data-cat-search]");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.search = e.target.value;
      renderCatalogSimulator(branch, slot);
      const nextInput = slot.querySelector("[data-cat-search]");
      if (nextInput) {
        nextInput.focus();
        nextInput.setSelectionRange(nextInput.value.length, nextInput.value.length);
      }
    });
  }

  slot.querySelectorAll("[data-cat-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.category = btn.dataset.catFilter;
      renderCatalogSimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-cat-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.catInc;
      const prod = products.find((p) => p.id === id);
      const current = state.cart[id] || 0;
      if (prod && current < prod.stock) {
        state.cart[id] = current + 1;
        renderCatalogSimulator(branch, slot);
      } else {
        showToast("Stock máximo alcanzado para este producto.");
      }
    });
  });

  slot.querySelectorAll("[data-cat-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.catDec;
      const current = state.cart[id] || 0;
      if (current > 0) {
        state.cart[id] = current - 1;
        renderCatalogSimulator(branch, slot);
      }
    });
  });

  slot.querySelectorAll("[data-cat-toggle-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.showPreview = !state.showPreview;
      renderCatalogSimulator(branch, slot);
    });
  });
}

/* ==================== Simulator 2: Excel -> Automated System ==================== */
function renderExcelSimulator(branch, slot) {
  const state = simStates[branch.id];
  const { steps, beforeMessyRows } = branch.simulatorData;
  const calculatedTotal =
    (Number(state.form.quantity) || 0) * (Number(state.form.unitPrice) || 0);
  const accumulatedTotal = state.records.reduce((sum, r) => sum + r.total, 0);

  slot.innerHTML = `
    <div class="sim-panel">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
        <div class="segmented-control" role="tablist">
          <button
            type="button"
            class="seg-btn ${state.mode === "before" ? "is-active" : ""}"
            data-excel-mode="before"
          >
            Antes: Excel manual
          </button>
          <button
            type="button"
            class="seg-btn ${state.mode === "after" ? "is-active" : ""}"
            data-excel-mode="after"
          >
            Después: Sistema EnlacApp
          </button>
        </div>
        <span style="font-size:0.76rem;color:#64748b;font-weight:600;">
          ${state.mode === "before" ? "3 errores críticos detectados" : `${state.records.length} registro(s) validados`}
        </span>
      </div>

      ${
        state.mode === "before"
          ? `
        <div class="excel-sheet">
          <div class="excel-sheet-bar">
            <span>Control_Despachos_FINAL_v4_REVISAR.xlsx</span>
            <span>⚠ Sin validación</span>
          </div>
          ${beforeMessyRows
            .map(
              (row) => `
            <div class="excel-row">
              <span class="excel-cell-ref">${escapeHtml(row.cell)}</span>
              <span>${escapeHtml(row.value)}</span>
              <span class="excel-issue-badge">${escapeHtml(row.issue)}</span>
            </div>
          `
            )
            .join("")}
        </div>
        <button type="button" class="btn btn-primary btn-md" data-excel-mode="after">
          Transformar a flujo inteligente de 3 pasos →
        </button>
      `
          : `
        <div class="step-track">
          ${steps
            .map(
              (s) => `
            <div class="step-card ${state.activeStep >= s.step ? "is-active" : ""}">
              <div class="step-card-head">
                <span class="step-num-dot">${s.step}</span>
                <span>${escapeHtml(s.label)}</span>
              </div>
              <p>${escapeHtml(s.description)}</p>
            </div>
          `
            )
            .join("")}
        </div>

        <form class="smart-form" data-excel-form>
          <div class="form-field is-full">
            <label for="ex-client">1. Captura · Cliente</label>
            <input
              id="ex-client"
              name="client"
              type="text"
              value="${escapeHtml(state.form.client)}"
              required
            />
          </div>
          <div class="form-field is-full">
            <label for="ex-service">Servicio / Concepto</label>
            <input
              id="ex-service"
              name="service"
              type="text"
              value="${escapeHtml(state.form.service)}"
              required
            />
          </div>
          <div class="form-field">
            <label for="ex-qty">Cantidad</label>
            <input
              id="ex-qty"
              name="quantity"
              type="number"
              min="1"
              step="1"
              value="${escapeHtml(state.form.quantity)}"
              required
            />
          </div>
          <div class="form-field">
            <label for="ex-price">Precio unitario (USD)</label>
            <input
              id="ex-price"
              name="unitPrice"
              type="number"
              min="0.5"
              step="0.5"
              value="${escapeHtml(state.form.unitPrice)}"
              required
            />
          </div>

          <div class="form-field is-full">
            <div class="auto-calc-bar">
              <div>
                <div style="font-size:0.74rem;font-weight:700;color:#065f46;">
                  2. Procesa · Validación y total automático
                </div>
                <div class="calc-total-num" data-excel-live-total>
                  ${formatMoney(calculatedTotal)}
                </div>
              </div>
              <button type="submit" class="btn btn-primary btn-sm">
                Procesar y analizar +
              </button>
            </div>
          </div>
        </form>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.45rem;">
            <strong style="font-size:0.82rem;color:#061830;">
              3. Analiza · Registros consolidados en tiempo real
            </strong>
            <span style="font-family:var(--font-mono);font-size:0.82rem;font-weight:700;color:#0056b3;">
              Acumulado: ${formatMoney(accumulatedTotal)}
            </span>
          </div>
          <div class="processed-log">
            ${state.records
              .slice(0, 4)
              .map(
                (r) => `
              <div class="log-row">
                <div>
                  <strong>${escapeHtml(r.client)}</strong>
                  <div style="font-size:0.73rem;color:#64748b;">
                    ${escapeHtml(r.service)} · ${r.quantity} u. × ${formatMoney(r.unitPrice)}
                  </div>
                </div>
                <div style="text-align:right;">
                  <strong style="font-family:var(--font-mono);color:#061830;">${formatMoney(r.total)}</strong>
                  <div style="font-size:0.7rem;color:#059669;font-weight:700;">✓ ${escapeHtml(r.status)}</div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      }
    </div>
  `;

  slot.querySelectorAll("[data-excel-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.excelMode;
      renderExcelSimulator(branch, slot);
    });
  });

  const form = slot.querySelector("[data-excel-form]");
  if (form) {
    form.addEventListener("input", (e) => {
      const { name, value } = e.target;
      if (name === "quantity" || name === "unitPrice") {
        state.form[name] = Number(value) || 0;
      } else if (name) {
        state.form[name] = value;
      }
      const totalEl = slot.querySelector("[data-excel-live-total]");
      if (totalEl) {
        totalEl.textContent = formatMoney(
          (Number(state.form.quantity) || 0) * (Number(state.form.unitPrice) || 0)
        );
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!state.form.client.trim() || state.form.quantity <= 0 || state.form.unitPrice <= 0) {
        showToast("Completa todos los campos con valores válidos.");
        return;
      }
      const total = state.form.quantity * state.form.unitPrice;
      state.records.unshift({
        id: `REG-00${state.records.length + 1}`,
        client: state.form.client.trim(),
        service: state.form.service.trim() || "Servicio operativo",
        quantity: state.form.quantity,
        unitPrice: state.form.unitPrice,
        total,
        status: "Validado automáticamente",
      });
      state.activeStep = 3;
      showToast(`Registro validado por ${formatMoney(total)} y sumado al análisis.`);
      renderExcelSimulator(branch, slot);
    });
  }
}

/* ==================== Simulator 3: Reportes vs Dashboards ==================== */
function renderAnalyticsSimulator(branch, slot) {
  const state = simStates[branch.id];
  const { companyExample, reportView, dashboardView } = branch.simulatorData;

  const filteredFindings = reportView.findings.filter(
    (f) => state.severityFilter === "todas" || f.severity === state.severityFilter
  );

  const liveKpis = dashboardView.kpis.map((kpi, idx) => {
    if (idx === 0) return { ...kpi, value: formatMoney(state.liveSales) };
    if (idx === 2) return { ...kpi, value: String(state.liveOrders) };
    return kpi;
  });

  const hours = ["9h", "10h", "11h", "12h", "13h", "14h", "Hoy"];

  slot.innerHTML = `
    <div class="sim-panel">
      <div class="analytics-header">
        <div class="segmented-control" role="tablist">
          <button
            type="button"
            class="seg-btn ${state.tab === "report" ? "is-active" : ""}"
            data-ana-tab="report"
          >
            Reporte Histórico
          </button>
          <button
            type="button"
            class="seg-btn ${state.tab === "dashboard" ? "is-active" : ""}"
            data-ana-tab="dashboard"
          >
            Dashboard en Vivo
          </button>
        </div>
        <span class="company-pill">🏢 ${escapeHtml(companyExample)}</span>
      </div>

      ${
        state.tab === "report"
          ? `
        <div class="question-banner question-banner-report">
          <div>
            <strong>${escapeHtml(reportView.question)}</strong>
            <div style="font-size:0.78rem;color:#93c5fd;">${escapeHtml(reportView.period)}</div>
          </div>
          <div style="text-align:right;">
            <span style="display:block;font-size:0.72rem;color:#94a3b8;">Total auditado</span>
            <strong style="font-family:var(--font-mono);color:#fcd34d;">${escapeHtml(
              reportView.totalClosed
            )}</strong>
          </div>
        </div>

        <div class="chip-row">
          ${["todas", "alta", "media", "baja"]
            .map(
              (sev) => `
            <button
              type="button"
              class="filter-chip ${state.severityFilter === sev ? "is-active" : ""}"
              data-ana-sev="${sev}"
            >
              Prioridad: ${sev}
            </button>
          `
            )
            .join("")}
        </div>

        <div class="findings-list">
          ${filteredFindings
            .map((f) => {
              const isResolved = state.resolvedSkus.has(f.sku);
              return `
              <div class="finding-row" style="${isResolved ? "opacity:0.65;" : ""}">
                <span class="sku-code">${escapeHtml(f.sku)}</span>
                <div>
                  <div style="font-size:0.84rem;font-weight:700;color:#061830;">
                    ${escapeHtml(f.detail)}
                  </div>
                  <div style="font-size:0.75rem;color:#64748b;">
                    Impacto: <strong>${escapeHtml(f.impact)}</strong>
                  </div>
                </div>
                <div style="display:flex;align-items:center;gap:0.45rem;">
                  <span class="severity-badge sev-${escapeHtml(f.severity)}">
                    ${escapeHtml(f.severity)}
                  </span>
                  <button
                    type="button"
                    class="mini-action-btn"
                    data-ana-resolve="${escapeHtml(f.sku)}"
                  >
                    ${isResolved ? "Auditado ✓" : "Revisar"}
                  </button>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      `
          : `
        <div class="question-banner question-banner-dashboard">
          <div>
            <strong>${escapeHtml(dashboardView.question)}</strong>
            <div style="font-size:0.78rem;opacity:0.9;">● ${escapeHtml(dashboardView.liveLabel)}</div>
          </div>
          <button type="button" class="btn btn-amber btn-sm" data-ana-sim-sale>
            + Simular venta ($185)
          </button>
        </div>

        <div class="kpi-grid">
          ${liveKpis
            .map((kpi) => {
              const warn = kpi.trend.toLowerCase().includes("atención");
              return `
              <div class="kpi-card">
                <div class="kpi-label">${escapeHtml(kpi.label)}</div>
                <div class="kpi-val-row">
                  <span class="kpi-value">${escapeHtml(kpi.value)}</span>
                  <span class="kpi-trend ${warn ? "is-warn" : ""}">${escapeHtml(kpi.trend)}</span>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>

        <div class="mini-chart-box">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <strong style="font-size:0.8rem;color:#061830;">Ritmo de ventas intradía</strong>
            <span style="font-size:0.74rem;color:#64748b;">Actualización instantánea</span>
          </div>
          <div class="mini-chart-bars">
            ${state.hourlyBars
              .map(
                (val, i) => `
              <div class="chart-col">
                <div class="chart-bar" style="height:${Math.min(100, val)}%;"></div>
                <span>${hours[i]}</span>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      }
    </div>
  `;

  slot.querySelectorAll("[data-ana-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.tab = btn.dataset.anaTab;
      renderAnalyticsSimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-ana-sev]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.severityFilter = btn.dataset.anaSev;
      renderAnalyticsSimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-ana-resolve]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sku = btn.dataset.anaResolve;
      if (state.resolvedSkus.has(sku)) {
        state.resolvedSkus.delete(sku);
      } else {
        state.resolvedSkus.add(sku);
        showToast(`Hallazgo ${sku} marcado como revisado en auditoría.`);
      }
      renderAnalyticsSimulator(branch, slot);
    });
  });

  const simSaleBtn = slot.querySelector("[data-ana-sim-sale]");
  if (simSaleBtn) {
    simSaleBtn.addEventListener("click", () => {
      state.liveSales += 185;
      state.liveOrders += 1;
      state.hourlyBars[state.hourlyBars.length - 1] = Math.min(
        100,
        state.hourlyBars[state.hourlyBars.length - 1] + 8
      );
      showToast("Nueva venta registrada en vivo (+$185.00).");
      renderAnalyticsSimulator(branch, slot);
    });
  }
}

/* ==================== Simulator 4: Architecture ==================== */
function renderArchitectureSimulator(branch, slot) {
  const state = simStates[branch.id];
  const { nodes } = branch.simulatorData;
  const activeIndex = Math.max(
    0,
    nodes.findIndex((n) => n.id === state.selectedNodeId)
  );
  const activeNode = nodes[activeIndex] || nodes[0];

  slot.innerHTML = `
    <div class="sim-panel">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">
        <strong style="font-size:0.86rem;color:#061830;">
          Haz clic en cada bloque del flujo operativo
        </strong>
        <span style="font-size:0.75rem;color:#b45309;font-weight:700;">
          🛡 Bloque 03 = Tu sistema intacto
        </span>
      </div>

      <div class="arch-nodes">
        ${nodes
          .map((node) => {
            const isProtected = node.id === "node-3";
            const isActive = node.id === activeNode.id;
            return `
            <button
              type="button"
              class="arch-node ${isProtected ? "is-protected" : ""} ${isActive ? "is-active" : ""}"
              data-arch-node="${escapeHtml(node.id)}"
            >
              <span class="arch-step">${escapeHtml(node.step)}</span>
              <span>
                <span style="display:block;font-weight:800;font-size:0.9rem;color:#061830;">
                  ${escapeHtml(node.title)}
                </span>
                <span style="display:block;font-size:0.76rem;color:#64748b;">
                  ${escapeHtml(node.role)}
                </span>
              </span>
              <span class="arch-owner">${escapeHtml(node.owner)}</span>
            </button>
          `;
          })
          .join("")}
      </div>

      <div class="arch-detail-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
          <span style="font-size:0.74rem;text-transform:uppercase;letter-spacing:0.07em;color:#38bdf8;font-weight:800;">
            Paso ${escapeHtml(activeNode.step)} · ${escapeHtml(activeNode.owner)}
          </span>
          <div style="display:flex;gap:0.35rem;">
            <button type="button" class="mini-action-btn" data-arch-step="-1">← Anterior</button>
            <button type="button" class="mini-action-btn" data-arch-step="1">Siguiente →</button>
          </div>
        </div>
        <h4>${escapeHtml(activeNode.title)}</h4>
        <p>${escapeHtml(activeNode.description)}</p>
      </div>

      <div class="scope-strip">
        <div class="scope-box scope-yes">
          <strong>✓ Qué SÍ hace EnlacApp</strong><br />
          Catálogos web, logística de pre-facturación, dashboards y reportes conectados a tus datos.
        </div>
        <div class="scope-box scope-no">
          <strong>✕ Qué NO reemplazamos</strong><br />
          Tu sistema administrativo, contable o facturación fiscal homologada permanecen 100% intactos.
        </div>
      </div>
    </div>
  `;

  slot.querySelectorAll("[data-arch-node]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedNodeId = btn.dataset.archNode;
      renderArchitectureSimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-arch-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const delta = Number(btn.dataset.archStep);
      const nextIdx = (activeIndex + delta + nodes.length) % nodes.length;
      state.selectedNodeId = nodes[nextIdx].id;
      renderArchitectureSimulator(branch, slot);
    });
  });
}

/* ==================== Simulator 5: Smart Inventory ==================== */
function recomputeInventoryItem(item) {
  if (item.currentStock < item.minStock) {
    item.status = "critico";
    item.suggestedReorder = Math.max(1, item.minStock * 2 - item.currentStock);
  } else if (item.dailySales <= 0.3 && item.currentStock >= item.minStock * 2) {
    item.status = "baja-rotacion";
    item.suggestedReorder = 0;
  } else {
    item.status = "optimo";
    item.suggestedReorder = 0;
  }
}

function renderInventorySimulator(branch, slot) {
  const state = simStates[branch.id];
  const counts = {
    todos: state.items.length,
    critico: state.items.filter((i) => i.status === "critico").length,
    "baja-rotacion": state.items.filter((i) => i.status === "baja-rotacion").length,
    optimo: state.items.filter((i) => i.status === "optimo").length,
  };

  const visibleItems = state.items.filter(
    (item) => state.filter === "todos" || item.status === state.filter
  );

  const reorderItems = state.items.filter((i) => i.suggestedReorder > 0);
  const totalReorderUnits = reorderItems.reduce((sum, i) => sum + i.suggestedReorder, 0);

  const statusLabels = {
    critico: "Stock crítico",
    "baja-rotacion": "Baja rotación",
    optimo: "Óptimo",
  };

  slot.innerHTML = `
    <div class="sim-panel">
      <div class="chip-row">
        <button type="button" class="filter-chip ${state.filter === "todos" ? "is-active" : ""}" data-inv-filter="todos">
          Todos (${counts.todos})
        </button>
        <button type="button" class="filter-chip ${state.filter === "critico" ? "is-active" : ""}" data-inv-filter="critico">
          🔴 Críticos (${counts.critico})
        </button>
        <button type="button" class="filter-chip ${state.filter === "baja-rotacion" ? "is-active" : ""}" data-inv-filter="baja-rotacion">
          🟡 Baja rotación (${counts["baja-rotacion"]})
        </button>
        <button type="button" class="filter-chip ${state.filter === "optimo" ? "is-active" : ""}" data-inv-filter="optimo">
          🟢 Óptimo (${counts.optimo})
        </button>
      </div>

      <div class="inv-list">
        ${visibleItems
          .map((item) => {
            const ratio = Math.min(
              100,
              Math.round((item.currentStock / Math.max(item.minStock * 2, 1)) * 100)
            );
            const daysCover =
              item.dailySales > 0
                ? (item.currentStock / item.dailySales).toFixed(1)
                : "∞";

            return `
            <div class="inv-row">
              <div class="inv-top">
                <div>
                  <div class="inv-title">${escapeHtml(item.name)}</div>
                  <div class="inv-sub">
                    ${escapeHtml(item.sku)} · Stock: <strong>${item.currentStock}</strong> / Mín: ${item.minStock} · Venta/día: ${item.dailySales}
                  </div>
                </div>
                <span class="status-pill status-${escapeHtml(item.status)}">
                  ${statusLabels[item.status] || item.status}
                </span>
              </div>

              <div class="stock-bar-track">
                <div class="stock-bar-fill fill-${escapeHtml(item.status)}" style="width:${ratio}%;"></div>
              </div>

              <div class="inv-bottom">
                <span>
                  Cobertura: <strong>${daysCover} días</strong>
                  ${
                    item.suggestedReorder > 0
                      ? ` · Sugerido pedir: <strong style="color:#dc2626;">+${item.suggestedReorder} u.</strong>`
                      : item.status === "baja-rotacion"
                      ? ` · <strong style="color:#d97706;">Frenar compra</strong>`
                      : ` · <strong style="color:#059669;">Nivel saludable</strong>`
                  }
                </span>
                <div class="inv-actions">
                  <button type="button" class="mini-action-btn" data-inv-sell="${escapeHtml(item.sku)}">
                    −2 salida
                  </button>
                  <button type="button" class="mini-action-btn is-restock" data-inv-restock="${escapeHtml(item.sku)}">
                    + Reponer
                  </button>
                </div>
              </div>
            </div>
          `;
          })
          .join("")}
      </div>

      <div class="reorder-summary">
        <div>
          <div style="font-size:0.75rem;color:#93c5fd;">Sugerencia automática de compras</div>
          <strong style="font-size:0.95rem;">
            ${
              reorderItems.length
                ? `${reorderItems.length} SKU(s) críticos · ${totalReorderUnits} unidades sugeridas`
                : "Sin alertas críticas de reposición"
            }
          </strong>
        </div>
        <button type="button" class="btn btn-amber btn-sm" data-inv-copy-order>
          Copiar orden sugerida
        </button>
      </div>
    </div>
  `;

  slot.querySelectorAll("[data-inv-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.filter = btn.dataset.invFilter;
      renderInventorySimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-inv-sell]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.items.find((i) => i.sku === btn.dataset.invSell);
      if (!item) return;
      item.currentStock = Math.max(0, item.currentStock - 2);
      recomputeInventoryItem(item);
      renderInventorySimulator(branch, slot);
    });
  });

  slot.querySelectorAll("[data-inv-restock]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.items.find((i) => i.sku === btn.dataset.invRestock);
      if (!item) return;
      const addQty = item.suggestedReorder > 0 ? item.suggestedReorder : 10;
      item.currentStock += addQty;
      recomputeInventoryItem(item);
      showToast(`Reposición simulada: +${addQty} u. en ${item.sku}.`);
      renderInventorySimulator(branch, slot);
    });
  });

  const copyOrderBtn = slot.querySelector("[data-inv-copy-order]");
  if (copyOrderBtn) {
    copyOrderBtn.addEventListener("click", () => {
      if (!reorderItems.length) {
        showToast("No hay productos críticos para reponer en este momento.");
        return;
      }
      const orderSummary = [
        "Orden de Reposición Sugerida — EnlacApp",
        ...reorderItems.map(
          (i) => `• ${i.sku} (${i.name}): pedir +${i.suggestedReorder} u. (actual: ${i.currentStock})`
        ),
      ].join("\n");
      copyToClipboard(orderSummary, "Orden de reposición copiada al portapapeles.");
    });
  }
}

/* ==================== Scroll Spy ==================== */
function initScrollSpy() {
  if (!("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver(
    (entries) => {
      if (appState.viewMode === "focused") return;
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        const id = visible.target.dataset.branchId;
        if (id && id !== appState.activeBranchId) {
          appState.activeBranchId = id;
          syncBranchVisibility();
        }
      }
    },
    { rootMargin: "-25% 0px -55% 0px", threshold: [0.15, 0.4] }
  );

  document.querySelectorAll(".branch-card").forEach((card) => observer.observe(card));
}

/* ==================== Mobile Drawer ==================== */
function initMobileDrawer() {
  const btn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  const closeDrawer = () => {
    drawer.hidden = true;
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "☰";
  };

  btn.addEventListener("click", () => {
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
    btn.textContent = willOpen ? "✕" : "☰";
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeDrawer);
  });
}

/* ==================== Bootstrap ==================== */
function init() {
  applySiteConfig();
  initMobileDrawer();
  initSimulatorStates();
  renderHeroQuickNav();
  renderBranchPills();
  bindViewModeToggle();
  renderAllBranches();
  syncBranchVisibility();
  initScrollSpy();
}

init();
