import { SITE_CONFIG, AUTOMATION_BRANCHES } from "./data/branches.js";

const sortedBranches = [...AUTOMATION_BRANCHES].sort((a, b) => a.order - b.order);

const SYSTEM_PROFILES = {
  "catalogo-web": {
    dropdownLabel: "01 · Ventas, Carrito y Salidas de Stock — JD Parfum (Perfumería Retail)",
    rubro: "Perfumería Retail · Ventas y Despacho",
    company: "JD Parfum",
    nature: "Tienda con carrito, emisión de salidas y gráfico Entrada vs. Salida",
    bannerClass: "banner-retail",
  },
  "excel-a-sistema": {
    dropdownLabel: "02 · Control Logístico y Estados de Despacho — DistriPartes Express (Repuestos)",
    rubro: "Logística y Distribución Automotriz",
    company: "DistriPartes Express",
    nature: "Tablero de despacho por listas desplegables y cantidades exactas por etapa",
    bannerClass: "banner-logistics",
  },
  "reportes-vs-dashboards": {
    dropdownLabel: "03 · Centro Gerencial y Auditoría de Turnos — FarmaVital 360 (Farmacias)",
    rubro: "Consumo Masivo y Red de Sucursales",
    company: "FarmaVital 360",
    nature: "Centro de mando dual: KPIs en vivo + inspector de auditoría histórica",
    bannerClass: "banner-audit",
  },
  "arquitectura-integral": {
    dropdownLabel: "04 · Ecosistema Conectado Sin Migración — Alimentos Andinos (Mayorista)",
    rubro: "Distribución Mayorista + ERP Existente",
    company: "Alimentos Andinos C.A.",
    nature: "Simulador de integración sobre Saint / Profit / A2 sin alterar el núcleo fiscal",
    bannerClass: "banner-arch",
  },
  "control-inventario": {
    dropdownLabel: "05 · Matriz Semáforo y Simulador de Demanda — FerroTech Industrial (Ferretería)",
    rubro: "Almacén e Insumos Industriales",
    company: "FerroTech Industrial",
    nature: "Proyección de quiebres a N días, escenarios de demanda y orden de compra",
    bannerClass: "banner-warehouse",
  },
};

let activeBranchId = getInitialBranchId();

// Datos 100% ficticios en memoria temporal (nunca se guardan en base de datos)
const memoryStore = {};

/* ==================== Utilities ==================== */
function getInitialBranchId() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("branch");
  return sortedBranches.some((b) => b.id === requested) ? requested : sortedBranches[0].id;
}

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
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

function nowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}

let toastTimer = null;
function showToast(message) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2800);
}

/* ==================== Initial Fictional In-Memory States ==================== */
function createSeedState(branchId) {
  switch (branchId) {
    case "catalogo-web": {
      const branch = sortedBranches.find((b) => b.id === branchId);
      const products = branch.simulatorData.products.map((p) => ({
        ...p,
        entries: p.stock + 6,
        exits: 6,
      }));
      return {
        categoryFilter: "Todos",
        cart: { "jd-01": 2, "jd-02": 1 },
        dispatchOpen: true,
        pendingOrders: [
          {
            code: "PED-4819",
            time: "10:12",
            client: "Carlos Méndez",
            phone: "0414-5521900",
            outType: "Delivery Express",
            items: [{ id: "jd-01", name: "Aroma Nocturno EDP 100ml", qty: 1, price: 42 }],
            qty: 1,
            total: 42,
            status: "pendiente",
          },
        ],
        products,
        movements: [
          {
            id: "MOV-901",
            time: "09:10",
            type: "entrada",
            productId: "jd-01",
            productName: "Aroma Nocturno EDP 100ml",
            qty: 20,
            detail: "Reposición proveedor",
          },
          {
            id: "MOV-902",
            time: "10:45",
            type: "salida",
            productId: "jd-01",
            productName: "Aroma Nocturno EDP 100ml",
            qty: 6,
            detail: "Venta Web · Instagram",
          },
          {
            id: "MOV-903",
            time: "11:20",
            type: "entrada",
            productId: "jd-02",
            productName: "Brisa Floral Intense 100ml",
            qty: 15,
            detail: "Ingreso lote mensual",
          },
          {
            id: "MOV-904",
            time: "12:05",
            type: "salida",
            productId: "jd-02",
            productName: "Brisa Floral Intense 100ml",
            qty: 6,
            detail: "Despacho Express",
          },
        ],
      };
    }

    case "excel-a-sistema":
      return {
        statusFilter: "todos", // 'todos' | 'despacho' | 'carga' | 'despachado'
        sortBy: "date-desc", // 'date-desc' | 'date-asc' | 'qty-desc' | 'qty-asc' | 'amount-desc' | 'amount-asc'
        searchQuery: "",
        catalog: [
          { name: "Kit Frenos Cerámicos", unitPrice: 55 },
          { name: "Batería 12V Reforzada", unitPrice: 95 },
          { name: "Aceite Sintético 5W-30 (Caja)", unitPrice: 68 },
          { name: "Filtro de Aire Industrial", unitPrice: 28 },
          { name: "Amortiguador Delantero HD", unitPrice: 74 },
        ],
        shipments: [
          {
            id: "REG-405",
            date: "2026-12-22",
            client: "AutoRepuestos Lara C.A.",
            product: "Amortiguador Delantero HD",
            qty: 32,
            amount: 2368,
            driver: "Carlos Méndez",
            route: "Zona Industrial I",
            status: "despachado",
            updatedAt: "12:10",
          },
          {
            id: "REG-404",
            date: "2026-12-21",
            client: "Inversiones Motor Centro",
            product: "Filtro de Aire Industrial",
            qty: 40,
            amount: 1120,
            driver: "Luis Herrera",
            route: "Envío Nacional",
            status: "carga",
            updatedAt: "11:40",
          },
          {
            id: "REG-403",
            date: "2026-12-20",
            client: "Frenos & Embragues Oeste",
            product: "Batería 12V Reforzada",
            qty: 15,
            amount: 1425,
            driver: "Pedro Salas",
            route: "Centro-Oeste",
            status: "carga",
            updatedAt: "11:00",
          },
          {
            id: "REG-402",
            date: "2026-12-19",
            client: "Lubricantes Cabudare S.R.L.",
            product: "Aceite Sintético 5W-30 (Caja)",
            qty: 18,
            amount: 1224,
            driver: "Carlos Méndez",
            route: "Ruta Cabudare",
            status: "despacho",
            updatedAt: "10:15",
          },
          {
            id: "REG-401",
            date: "2026-12-18",
            client: "Taller Diesel El Este",
            product: "Kit Frenos Cerámicos",
            qty: 24,
            amount: 1320,
            driver: "Luis Herrera",
            route: "Zona Industrial I",
            status: "despacho",
            updatedAt: "09:30",
          },
        ],
      };

    case "reportes-vs-dashboards":
      return {
        activePanel: "ventas", // 'ventas' | 'compras' | 'facturacion' | 'cobranza' | 'metas' | 'alertas'
        branchFilter: "Todas",
        clientFilter: "Todos",
        sellerFilter: "Todos",
        periodFilter: "Mes actual",
        selectedFindingId: "AUD-1",
        inventorySummary: { totalUnits: 1420, lowStock: 18, expiringLots: 4 },
        alerts: [
          {
            id: "AL-1",
            severity: "critica",
            category: "Cobranza CxC",
            title: "Mora > 45 días · Salud Integral C.A.",
            detail: "2 facturas vencidas sin abono registrado en el sistema administrativo.",
            branch: "Sucursal Norte",
            impact: "$3,820",
            reviewed: false,
          },
          {
            id: "AL-2",
            severity: "preventiva",
            category: "Inventario",
            title: "14 SKUs bajo mínimo y 4 lotes por vencer",
            detail: "SKU FAR-890 acumula 42 días sin salida con vencimiento próximo.",
            branch: "Sucursal Centro",
            impact: "14 SKUs",
            reviewed: false,
          },
          {
            id: "AL-3",
            severity: "critica",
            category: "Facturación",
            title: "Diferencia de precio en 3 facturas (#FAC-8842)",
            detail: "Desviación detectada en turno mañana respecto a lista vigente.",
            branch: "Sucursal Este",
            impact: "-$145",
            reviewed: false,
          },
          {
            id: "AL-4",
            severity: "preventiva",
            category: "Metas",
            title: "Sucursal Norte al 82% de la meta mensual",
            detail: "Brecha de $2,280 faltando 4 días hábiles para el cierre.",
            branch: "Sucursal Norte",
            impact: "82%",
            reviewed: false,
          },
        ],
        dailyMoves: [
          { id: "FAC-9401", type: "Venta", client: "Clínica El Este", branch: "Sucursal Este", seller: "Marcos Silva", amount: 1450, time: "08:42" },
          { id: "COB-412", type: "Cobro CxC", client: "Seguros Horizonte", branch: "Sucursal Centro", seller: "Carla Ruiz", amount: 850, time: "09:15" },
          { id: "OC-899", type: "Compra (+180 u.)", client: "Droguería Nena", branch: "Sucursal Norte", seller: "Pedro León", amount: 5030, time: "09:50" },
          { id: "FAC-9408", type: "Venta", client: "Clínica El Este", branch: "Sucursal Este", seller: "Marcos Silva", amount: 920, time: "10:28" },
          { id: "NC-104", type: "Nota Crédito", client: "Salud Integral C.A.", branch: "Sucursal Norte", seller: "Pedro León", amount: -145, time: "11:05" },
        ],
        purchases: [
          { oc: "OC-891", supplier: "Droguería Nena", branch: "Sucursal Este", units: 420, total: 12450, status: "Recibida" },
          { oc: "OC-894", supplier: "FarmaDistribuciones", branch: "Sucursal Centro", units: 310, total: 8920, status: "Recibida" },
          { oc: "OC-899", supplier: "Insumos Médicos C.A.", branch: "Sucursal Norte", units: 180, total: 5030, status: "En tránsito" },
        ],
        collections: { collected: 31400, dueSoon: 7210, overdue: 3820 },
        receivables: [
          { client: "Seguros Horizonte", branch: "Sucursal Este", total: 14800, status: "Al día" },
          { client: "Clínica El Este", branch: "Sucursal Centro", total: 7210, status: "Por vencer" },
          { client: "Salud Integral C.A.", branch: "Sucursal Norte", total: 3820, status: "Vencido" },
        ],
        goals: [
          { branch: "Sucursal Este", target: 20500, achieved: 21480 },
          { branch: "Sucursal Centro", target: 18000, achieved: 15920 },
          { branch: "Sucursal Norte", target: 13500, achieved: 11220 },
        ],
        hourlySales: [
          { label: "08h", value: 1120 },
          { label: "10h", value: 1680 },
          { label: "12h", value: 2340 },
          { label: "14h", value: 1950 },
          { label: "16h", value: 2890 },
        ],
        branchesData: [
          { name: "Sucursal Este", sales: 4480, margin: 33.4 },
          { name: "Sucursal Centro", sales: 3210, margin: 29.8 },
          { name: "Sucursal Norte", sales: 2290, margin: 31.2 },
        ],
        findings: [
          {
            id: "AUD-1",
            sku: "FAR-402",
            branch: "Sucursal Este",
            title: "Diferencia de precio en 3 facturas turno mañana",
            amount: 145,
            severity: "alta",
            status: "Pendiente",
          },
          {
            id: "AUD-2",
            sku: "FAR-118",
            branch: "Sucursal Centro",
            title: "Nota de entrega duplicada en recepción",
            amount: 82,
            severity: "media",
            status: "En revisión",
          },
          {
            id: "AUD-3",
            sku: "FAR-890",
            branch: "Sucursal Norte",
            title: "Lote próximo a vencer con baja rotación (42 días)",
            amount: 210,
            severity: "baja",
            status: "Pendiente",
          },
          {
            id: "AUD-4",
            sku: "FAR-215",
            branch: "Sucursal Este",
            title: "Descuento manual fuera de política",
            amount: 65,
            severity: "media",
            status: "Conciliado",
          },
        ],
      };

    case "arquitectura-integral":
      return {
        erpName: "Profit Plus",
        activePulseStage: 4,
        expandedDebtBuckets: { "0-15": false, "15-20": false, "20+": true },
        weeklySales: [
          { label: "Semana 1", amount: 11400, delta: "+6.2%" },
          { label: "Semana 2", amount: 13250, delta: "+16.2%" },
          { label: "Semana 3", amount: 12680, delta: "-4.3%" },
          { label: "Semana 4", amount: 15920, delta: "+25.5%" },
        ],
        debtBuckets: [
          {
            id: "0-15",
            label: "0 a 15 días de deuda",
            tone: "optimo",
            total: 8420,
            items: [
              { client: "Supermercado Andino C.A.", doc: "FAC-4452", date: "16/12", days: 6, billed: 4200, paid: 1080, balance: 3120 },
              { client: "Bodegón La Colina", doc: "FAC-4458", date: "11/12", days: 11, billed: 3600, paid: 800, balance: 2800 },
              { client: "Inversiones El Valle C.A.", doc: "FAC-4461", date: "08/12", days: 14, billed: 4050, paid: 1550, balance: 2500 },
            ],
          },
          {
            id: "15-20",
            label: "15 a 20 días de deuda",
            tone: "alerta",
            total: 4190,
            items: [
              { client: "Distribuidora Los Andes", doc: "FAC-4398", date: "05/12", days: 17, billed: 3490, paid: 1000, balance: 2490 },
              { client: "Inversiones El Valle C.A.", doc: "FAC-4410", date: "03/12", days: 19, billed: 2550, paid: 850, balance: 1700 },
            ],
          },
          {
            id: "20+",
            label: "20 a más días de deuda",
            tone: "critico",
            total: 5640,
            items: [
              { client: "Comercializadora Lara C.A.", doc: "FAC-4312", date: "24/11", days: 28, billed: 3840, paid: 1200, balance: 2640 },
              { client: "Abastos San José", doc: "FAC-4335", date: "28/11", days: 24, billed: 2450, paid: 600, balance: 1850 },
              { client: "Mercado Central Mayorista", doc: "FAC-4349", date: "01/12", days: 21, billed: 1950, paid: 800, balance: 1150 },
            ],
          },
        ],
        stageStats: {
          1: { packets: 14, items: 128 },
          2: { packets: 11, items: 96 },
          3: { packets: 25, items: 224 },
          4: { packets: 25, items: 224 },
        },
        fiscalWrites: 0,
        transactions: [
          {
            id: "TX-701",
            time: "10:12",
            event: "Pedido móvil desde Catálogo Web",
            items: 18,
            stage: 2,
            erp: "Profit Plus",
          },
          {
            id: "TX-702",
            time: "11:05",
            event: "Lectura segura para Dashboard de Ventas y Deudas",
            items: 45,
            stage: 4,
            erp: "Profit Plus",
          },
          {
            id: "TX-703",
            time: "11:48",
            event: "Validación logística de Pre-facturación",
            items: 24,
            stage: 3,
            erp: "Profit Plus",
          },
        ],
      };

    case "control-inventario":
      return {
        scenarioMultiplier: 1.0,
        scenarioLabel: "Demanda normal (1.0x)",
        stockFilter: "todos", // 'todos' | 'critico' | 'baja-rotacion' | 'optimo'
        supplierFilter: "Todos",
        familyFilter: "Todas",
        projectionDays: 10,
        items: [
          {
            sku: "FER-101",
            name: "Empaque Industrial 500u",
            family: "Empaques",
            supplier: "Empaques del Norte C.A.",
            stock: 12,
            minStock: 25,
            reorderPoint: 35,
            maxStock: 60,
            dailySales: 4.0,
            unitCost: 14.5,
            decision: "Reponer automático",
          },
          {
            sku: "FER-204",
            name: "Válvula Bronce 1/2 Pulg",
            family: "Válvulas",
            supplier: "Válvulas & Fluidos S.A.",
            stock: 14,
            minStock: 20,
            reorderPoint: 28,
            maxStock: 50,
            dailySales: 2.2,
            unitCost: 11.0,
            decision: "Reponer automático",
          },
          {
            sku: "FER-309",
            name: "Tornillo Especial Ed. Ant.",
            family: "Fijaciones",
            supplier: "Fijaciones Centro C.A.",
            stock: 72,
            minStock: 12,
            reorderPoint: 18,
            maxStock: 35,
            dailySales: 0.15,
            unitCost: 6.5,
            decision: "Promoción / Liquidar",
          },
          {
            sku: "FER-415",
            name: "Breaker Trifásico 40A",
            family: "Eléctricos",
            supplier: "ElectroIndustrial S.A.",
            stock: 46,
            minStock: 20,
            reorderPoint: 28,
            maxStock: 55,
            dailySales: 2.5,
            unitCost: 22.0,
            decision: "En observación",
          },
          {
            sku: "FER-520",
            name: "Brida Acero 2 Pulgadas",
            family: "Válvulas",
            supplier: "Válvulas & Fluidos S.A.",
            stock: 9,
            minStock: 18,
            reorderPoint: 25,
            maxStock: 45,
            dailySales: 1.8,
            unitCost: 19.0,
            decision: "Reponer automático",
          },
          {
            sku: "FER-608",
            name: "Rollo Cinta Aislante Pro",
            family: "Eléctricos",
            supplier: "ElectroIndustrial S.A.",
            stock: 85,
            minStock: 15,
            reorderPoint: 22,
            maxStock: 40,
            dailySales: 0.2,
            unitCost: 4.0,
            decision: "Promoción / Liquidar",
          },
        ],
      };

    default:
      return {};
  }
}

function getState(branchId) {
  if (!memoryStore[branchId]) {
    memoryStore[branchId] = createSeedState(branchId);
  }
  return memoryStore[branchId];
}

/* ==================== Theme & Top Chrome ==================== */
function applySiteConfig() {
  const { theme, brandName, logoPath } = SITE_CONFIG;
  const root = document.documentElement;
  if (theme) {
    root.style.setProperty("--primary-blue", theme.primaryBlue);
    root.style.setProperty("--tech-cyan", theme.techCyan);
    root.style.setProperty("--amber-accent", theme.amberAccent);
    root.style.setProperty("--deep-navy", theme.deepNavy);
    root.style.setProperty("--light-bg", theme.lightBg);
    root.style.setProperty("--surface-white", theme.surfaceWhite);
  }
  const logo = document.getElementById("demoHeaderLogo");
  if (logo && logoPath) {
    logo.src = logoPath;
    logo.alt = `${brandName} Logo`;
  }
}

function populateSystemDropdown() {
  const select = document.getElementById("demoSystemSelect");
  const trigger = document.getElementById("systemDropdownTrigger");
  const menu = document.getElementById("systemDropdownMenu");
  const backdrop = document.getElementById("systemSheetBackdrop");
  const closeBtn = document.getElementById("systemSheetClose");
  const optionsList = document.getElementById("systemOptionsList");
  if (!select) return;

  select.innerHTML = sortedBranches
    .map((b) => {
      const prof = SYSTEM_PROFILES[b.id];
      return `<option value="${escapeHtml(b.id)}" ${
        b.id === activeBranchId ? "selected" : ""
      }>${escapeHtml(prof?.dropdownLabel || b.title)}</option>`;
    })
    .join("");

  const selectSystem = (branchId) => {
    activeBranchId = branchId;
    select.value = branchId;
    const url = new URL(window.location.href);
    url.searchParams.set("branch", activeBranchId);
    window.history.replaceState({}, "", url);
    closeSheet();
    renderActiveSystem();
  };

  const dropdownHost = document.getElementById("customSystemDropdown");

  const syncSheetPortal = () => {
    if (!menu || !backdrop || !dropdownHost) return;
    if (window.innerWidth <= 720) {
      if (backdrop.parentElement !== document.body) document.body.appendChild(backdrop);
      if (menu.parentElement !== document.body) document.body.appendChild(menu);
    } else {
      if (backdrop.parentElement !== dropdownHost) dropdownHost.appendChild(backdrop);
      if (menu.parentElement !== dropdownHost) dropdownHost.appendChild(menu);
    }
  };

  const openSheet = () => {
    if (!menu || !trigger) return;
    syncSheetPortal();
    menu.hidden = false;
    if (backdrop) backdrop.hidden = false;
    trigger.setAttribute("aria-expanded", "true");
    if (window.innerWidth <= 720) {
      document.body.style.overflow = "hidden";
    }
  };

  const closeSheet = () => {
    if (!menu || !trigger) return;
    menu.hidden = true;
    if (backdrop) backdrop.hidden = true;
    trigger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  window.addEventListener("resize", syncSheetPortal);

  if (optionsList) {
    optionsList.innerHTML = sortedBranches
      .map((b) => {
        const prof = SYSTEM_PROFILES[b.id];
        return `
          <button
            type="button"
            class="system-option-item ${b.id === activeBranchId ? "is-selected" : ""}"
            role="option"
            aria-selected="${b.id === activeBranchId ? "true" : "false"}"
            data-pick-system="${escapeHtml(b.id)}"
          >
            <span class="system-option-num">0${b.order}</span>
            <span class="system-option-copy">
              <strong>${escapeHtml(prof.company)} · ${escapeHtml(b.category)}</strong>
              <span>${escapeHtml(prof.nature)}</span>
            </span>
            <span class="system-option-check" aria-hidden="true">${
              b.id === activeBranchId ? "✓" : ""
            }</span>
          </button>
        `;
      })
      .join("");

    optionsList.addEventListener("click", (e) => {
      const item = e.target.closest("[data-pick-system]");
      if (!item) return;
      selectSystem(item.dataset.pickSystem);
    });
  }

  trigger?.addEventListener("click", () => {
    if (menu?.hidden) openSheet();
    else closeSheet();
  });

  backdrop?.addEventListener("click", closeSheet);
  closeBtn?.addEventListener("click", closeSheet);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu && !menu.hidden) closeSheet();
  });

  document.addEventListener("click", (e) => {
    if (
      menu &&
      !menu.hidden &&
      window.innerWidth > 720 &&
      !e.target.closest("#customSystemDropdown")
    ) {
      closeSheet();
    }
  });

  select.addEventListener("change", (e) => {
    selectSystem(e.target.value);
  });
}

function syncCustomSystemDropdown(branch) {
  const prof = SYSTEM_PROFILES[branch.id];
  const badge = document.getElementById("systemTriggerBadge");
  const title = document.getElementById("systemTriggerTitle");
  const sub = document.getElementById("systemTriggerSub");
  if (badge) badge.textContent = `0${branch.order}`;
  if (title) title.textContent = `${prof.company} · ${branch.category}`;
  if (sub) sub.textContent = prof.rubro;

  document.querySelectorAll("[data-pick-system]").forEach((btn) => {
    const isSelected = btn.dataset.pickSystem === branch.id;
    btn.classList.toggle("is-selected", isSelected);
    btn.setAttribute("aria-selected", isSelected ? "true" : "false");
    const chk = btn.querySelector(".system-option-check");
    if (chk) chk.textContent = isSelected ? "✓" : "";
  });
}

function renderBanner(branch) {
  const banner = document.getElementById("demoBanner");
  const prof = SYSTEM_PROFILES[branch.id];
  if (!banner || !prof) return;

  banner.className = `demo-hero-banner ${prof.bannerClass}`;
  document.title = `${prof.company} · Demo ${SITE_CONFIG.brandName}`;

  const waUrl = buildWhatsAppUrl(
    `${branch.ctaMessage} (Probé la demo interactiva de ${prof.company})`
  );
  const topWa = document.getElementById("demoWhatsappBtn");
  const botWa = document.getElementById("demoBottomWhatsappBtn");
  if (topWa) topWa.href = waUrl;
  if (botWa) botWa.href = waUrl;

  const videoUrl = `./videos.html?branch=${encodeURIComponent(branch.id)}`;
  const topVideosBtn = document.getElementById("demoHeaderVideosBtn");
  if (topVideosBtn) topVideosBtn.href = videoUrl;

  banner.innerHTML = `
    <div>
      <div class="demo-banner-meta">
        <span class="demo-banner-pill">Sistema 0${branch.order} · ${escapeHtml(prof.rubro)}</span>
        <span class="demo-banner-pill demo-banner-amber">${escapeHtml(branch.badge)}</span>
      </div>
      <h1>${escapeHtml(prof.company)} — ${escapeHtml(branch.title)}</h1>
      <p>${escapeHtml(prof.nature)}</p>
      <div style="margin-top:0.85rem;">
        <a
          href="${videoUrl}"
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn-amber btn-sm"
        >
          🎬 Ver video de demo de este sistema ↗
        </a>
      </div>
    </div>
    <div class="banner-rubro-box">
      <span>Naturaleza del sistema</span>
      <strong>${escapeHtml(branch.category)}</strong>
      <small>Cambia de sistema arriba en la lista desplegable para comparar cómo varía cada solución.</small>
    </div>
  `;
}

/* ==================== SYSTEM 1: SALES CART + EMIT DISPATCH OUTPUT + IN/OUT CHART ==================== */
function renderInOutGroupedChart(products) {
  const width = 520;
  const height = 215;
  const padL = 36;
  const padR = 16;
  const padT = 24;
  const padB = 46;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const maxVal = Math.max(...products.flatMap((p) => [p.entries, p.exits]), 10);
  const groupW = plotW / products.length;
  const barW = Math.min(28, groupW * 0.28);

  const groupsSvg = products
    .map((p, idx) => {
      const cx = padL + idx * groupW + groupW / 2;
      const inH = (p.entries / maxVal) * plotH;
      const outH = (p.exits / maxVal) * plotH;
      const inX = cx - barW - 3;
      const outX = cx + 3;
      const shortName = p.name.split(" ").slice(0, 2).join(" ");

      return `
        <rect x="${inX.toFixed(1)}" y="${(padT + plotH - inH).toFixed(1)}" width="${barW}" height="${Math.max(
          2,
          inH
        ).toFixed(1)}" rx="5" fill="#059669" />
        <text x="${(inX + barW / 2).toFixed(1)}" y="${(padT + plotH - inH - 5).toFixed(
          1
        )}" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46" font-family="JetBrains Mono, monospace">+${
          p.entries
        }</text>

        <rect x="${outX.toFixed(1)}" y="${(padT + plotH - outH).toFixed(1)}" width="${barW}" height="${Math.max(
          2,
          outH
        ).toFixed(1)}" rx="5" fill="#F59E0B" />
        <text x="${(outX + barW / 2).toFixed(1)}" y="${(padT + plotH - outH - 5).toFixed(
          1
        )}" text-anchor="middle" font-size="10" font-weight="700" fill="#b45309" font-family="JetBrains Mono, monospace">−${
          p.exits
        }</text>

        <text x="${cx.toFixed(1)}" y="${height - 18}" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">${escapeHtml(
          shortName
        )}</text>
        <text x="${cx.toFixed(1)}" y="${height - 5}" text-anchor="middle" font-size="9" fill="#64748b">Disp: ${
          p.stock
        } u.</text>
      `;
    })
    .join("");

  return `
    <svg class="grouped-bars-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Movimientos de entrada y salida">
      <line x1="${padL}" y1="${padT}" x2="${width - padR}" y2="${padT}" stroke="#e2ecf6" stroke-dasharray="4 4" />
      <line x1="${padL}" y1="${padT + plotH / 2}" x2="${width - padR}" y2="${padT + plotH / 2}" stroke="#e2ecf6" stroke-dasharray="4 4" />
      <line x1="${padL}" y1="${padT + plotH}" x2="${width - padR}" y2="${padT + plotH}" stroke="#cbd5e1" />
      ${groupsSvg}
    </svg>
  `;
}

function renderRetailSystem(branch, root) {
  const state = getState(branch.id);
  const categories = branch.simulatorData.categories;
  const visibleProducts = state.products.filter(
    (p) => state.categoryFilter === "Todos" || p.category === state.categoryFilter
  );

  const cartLines = Object.entries(state.cart)
    .filter(([, q]) => q > 0)
    .map(([id, q]) => {
      const prod = state.products.find((p) => p.id === id);
      return prod ? { ...prod, qty: q, subtotal: prod.price * q } : null;
    })
    .filter(Boolean);

  const cartTotalQty = cartLines.reduce((s, l) => s + l.qty, 0);
  const cartTotalUsd = cartLines.reduce((s, l) => s + l.subtotal, 0);
  const totalIn = state.products.reduce((s, p) => s + p.entries, 0);
  const totalOut = state.products.reduce((s, p) => s + p.exits, 0);
  const totalStock = state.products.reduce((s, p) => s + p.stock, 0);

  root.innerHTML = `
    <!-- Barra de acciones rápidas: filtrar categoría + registrar entrada de inventario -->
    <div class="control-strip">
      <div class="control-group">
        <label for="ret-cat-filter">Filtrar vitrina por categoría</label>
        <select id="ret-cat-filter" class="control-select">
          ${categories
            .map(
              (c) =>
                `<option value="${escapeHtml(c)}" ${
                  state.categoryFilter === c ? "selected" : ""
                }>${escapeHtml(c)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="ret-entry-prod">Simular Entrada (Reposición de mercancía)</label>
        <select id="ret-entry-prod" class="control-select">
          ${state.products
            .map(
              (p) =>
                `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (Stock: ${p.stock})</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group" style="max-width:130px;">
        <label for="ret-entry-qty">Cant. entrada</label>
        <input id="ret-entry-qty" type="number" min="1" max="100" value="10" class="control-input" />
      </div>
      <button type="button" class="btn btn-soft btn-md" id="retBtnAddEntry">
        + Registrar Entrada
      </button>
    </div>

    <!-- Zona superior: Vitrina de Productos + Carrito y Panel para Emitir Salida -->
    <div class="retail-top-grid">
      <div class="lab-card">
        <div class="lab-card-head">
          <div>
            <h2>1. Selecciona productos y arma el pedido</h2>
            <p class="lab-card-sub">Suma unidades al carrito para generar la orden y emitir una salida de inventario.</p>
          </div>
          <span class="live-chip">Stock total: ${totalStock} u.</span>
        </div>

        <div class="retail-products-grid">
          ${visibleProducts
            .map((p) => {
              const qty = state.cart[p.id] || 0;
              const swClass = `swatch-${p.category.toLowerCase()}`;
              return `
              <div class="retail-card">
                <div class="retail-card-top">
                  <div class="retail-swatch ${swClass}" aria-hidden="true">${escapeHtml(
                    p.category.slice(0, 1)
                  )}</div>
                  <div>
                    <span class="product-tag">${escapeHtml(p.tag)}</span>
                    <div class="product-name">${escapeHtml(p.name)}</div>
                    <div class="product-meta"><strong>${formatMoney(p.price)}</strong> · ${escapeHtml(
                      p.category
                    )}</div>
                  </div>
                </div>
                <div class="retail-stock-line">
                  <span>Disponible: <strong>${p.stock} u.</strong></span>
                  <div class="qty-control">
                    <button type="button" class="qty-btn" data-ret-dec="${escapeHtml(p.id)}">−</button>
                    <span class="qty-val">${qty}</span>
                    <button type="button" class="qty-btn is-add" data-ret-inc="${escapeHtml(p.id)}">+</button>
                  </div>
                </div>
              </div>
            `;
            })
            .join("")}
        </div>
      </div>

      <!-- Carrito + Panel de Emisión de Salida -->
      <aside class="retail-cart-panel">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <div>
            <span style="font-size:0.72rem;text-transform:uppercase;color:#38bdf8;font-weight:800;">
              2. Carrito de Pedido
            </span>
            <h3 style="margin:0.15rem 0 0;font-size:1.1rem;">${cartTotalQty} unidad(es) seleccionada(s)</h3>
          </div>
          <span style="font-family:var(--font-mono);font-size:1.25rem;font-weight:800;color:#fcd34d;">
            ${formatMoney(cartTotalUsd)}
          </span>
        </div>

        <div class="cart-lines">
          ${
            cartLines.length
              ? cartLines
                  .map(
                    (l) => `
                <div class="cart-line">
                  <span><strong>${l.qty}×</strong> ${escapeHtml(l.name)}</span>
                  <span style="font-family:var(--font-mono);color:#fde68a;">${formatMoney(
                    l.subtotal
                  )}</span>
                </div>
              `
                  )
                  .join("")
              : `<div style="font-size:0.83rem;color:#94a3b8;">Agrega productos desde la vitrina para armar el pedido.</div>`
          }
        </div>

        <button
          type="button"
          class="btn btn-amber btn-md"
          id="retToggleDispatchBtn"
          ${cartLines.length ? "" : "disabled"}
        >
          ${state.dispatchOpen ? "Ocultar panel de salida" : "Armar pedido y Emitir Salida →"}
        </button>

        ${
          state.dispatchOpen && cartLines.length
            ? `
          <form class="emit-output-panel" id="retEmitOutputForm">
            <strong style="font-size:0.86rem;color:#ffffff;">📥 Registrar en Bandeja de Pedidos Pendientes</strong>
            <div>
              <label for="ret-client">Nombre del cliente</label>
              <input id="ret-client" name="client" type="text" value="Mariana Rivas" required />
            </div>
            <div>
              <label for="ret-phone">Teléfono de contacto</label>
              <input id="ret-phone" name="phone" type="text" value="0414-8203319" required />
            </div>
            <div>
              <label for="ret-out-type">Modalidad de entrega</label>
              <select id="ret-out-type" name="outType">
                <option value="Delivery Express">Delivery Express</option>
                <option value="Envío Nacional (MRW / Zoom)">Envío Nacional (MRW / Zoom)</option>
                <option value="Retiro en Tienda">Retiro directo en tienda</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary btn-md" style="width:100%;">
              ✓ Enviar pedido a Bandeja de Pendientes (${cartTotalQty} u.)
            </button>
          </form>
        `
            : ""
        }
      </aside>
    </div>

    <!-- Bandeja de Pedidos Pendientes por Enviar -->
    <div class="lab-card">
      <div class="lab-card-head">
        <div>
          <h3>📥 Bandeja de Pedidos Pendientes por Enviar (${state.pendingOrders.filter((o) => o.status === "pendiente").length} pendiente/s)</h3>
          <p class="lab-card-sub">
            Los pedidos del catálogo llegan aquí con toda la información seleccionada. Desde aquí contactas al cliente para enviarle los datos de envío y emites la salida.
          </p>
        </div>
      </div>
      <div class="movement-feed" style="max-height:none;">
        ${state.pendingOrders
          .map((ord) => {
            const itemsSummary = ord.items.map((i) => `${i.qty}× ${i.name}`).join(" · ");
            const contactMsg = `Hola ${ord.client}, te escribimos de JD Parfum sobre tu pedido ${ord.code} (${itemsSummary} — Total ${formatMoney(ord.total)}). Aquí te enviamos los datos de envío (${ord.outType}):`;
            return `
            <div class="movement-item" style="flex-wrap:wrap;align-items:flex-start;">
              <div class="movement-main">
                <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                  <strong>${escapeHtml(ord.code)} · ${escapeHtml(ord.client)}</strong>
                  <span class="${ord.status === "enviado" ? "mov-badge-in" : "mov-badge-out"}">
                    ${ord.status === "enviado" ? "✓ Salida emitida / Enviado" : "Pendiente por enviar"}
                  </span>
                </div>
                <div style="font-size:0.76rem;color:#475569;margin-top:0.2rem;">
                  📞 ${escapeHtml(ord.phone)} · ${escapeHtml(ord.outType)} · <strong>${formatMoney(ord.total)}</strong><br/>
                  ${escapeHtml(itemsSummary)}
                </div>
              </div>
              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                <a
                  href="${buildWhatsAppUrl(contactMsg)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mini-action-btn is-restock"
                >
                  💬 Contactar cliente (Datos de envío) ↗
                </a>
                ${
                  ord.status === "pendiente"
                    ? `<button type="button" class="mini-action-btn" data-ret-dispatch="${escapeHtml(ord.code)}">
                        ✓ Emitir salida (−${ord.qty} u.)
                      </button>`
                    : ""
                }
              </div>
            </div>
          `;
          })
          .join("")}
      </div>
    </div>

    <!-- Zona inferior: Gráfico Entrada vs Salida + Bitácora de Movimientos -->
    <div class="retail-bottom-grid">
      <div class="lab-card">
        <div class="lab-card-head">
          <div>
            <h3>3. Gráfico en vivo: Movimientos de Entrada vs. Salida</h3>
            <p class="lab-card-sub">
              <strong style="color:#059669;">■ Entradas (${totalIn} u.)</strong> vs.
              <strong style="color:#d97706;">■ Salidas emitidas (${totalOut} u.)</strong> por producto
            </p>
          </div>
        </div>
        ${renderInOutGroupedChart(state.products)}
      </div>

      <div class="lab-card">
        <div class="lab-card-head">
          <div>
            <h3>Historial reciente de Entradas y Salidas</h3>
            <p class="lab-card-sub">Cada salida emitida o reposición aparece aquí al instante.</p>
          </div>
        </div>
        <div class="movement-feed">
          ${state.movements
            .slice(0, 8)
            .map(
              (m) => `
            <div class="movement-item">
              <div>
                <strong>${escapeHtml(m.productName)}</strong>
                <div style="font-size:0.74rem;color:#64748b;">
                  ${escapeHtml(m.time)} · ${escapeHtml(m.detail)}
                </div>
              </div>
              <span class="${m.type === "entrada" ? "mov-badge-in" : "mov-badge-out"}">
                ${m.type === "entrada" ? `+${m.qty} Entrada` : `−${m.qty} Salida`}
              </span>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    </div>
  `;

  document.getElementById("ret-cat-filter")?.addEventListener("change", (e) => {
    state.categoryFilter = e.target.value;
    renderRetailSystem(branch, root);
  });

  document.getElementById("retBtnAddEntry")?.addEventListener("click", () => {
    const prodId = document.getElementById("ret-entry-prod").value;
    const qty = Math.max(1, Number(document.getElementById("ret-entry-qty").value) || 1);
    const prod = state.products.find((p) => p.id === prodId);
    if (!prod) return;
    prod.stock += qty;
    prod.entries += qty;
    state.movements.unshift({
      id: `MOV-${Math.floor(100 + Math.random() * 900)}`,
      time: nowTime(),
      type: "entrada",
      productId: prod.id,
      productName: prod.name,
      qty,
      detail: "Entrada / Reposición manual",
    });
    showToast(`Entrada registrada: +${qty} u. en ${prod.name}.`);
    renderRetailSystem(branch, root);
  });

  root.querySelectorAll("[data-ret-inc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.retInc;
      const prod = state.products.find((p) => p.id === id);
      const cur = state.cart[id] || 0;
      if (prod && cur < prod.stock) {
        state.cart[id] = cur + 1;
        state.dispatchOpen = true;
        renderRetailSystem(branch, root);
      } else {
        showToast("No hay más stock disponible para sumar. Registra una entrada arriba.");
      }
    });
  });

  root.querySelectorAll("[data-ret-dec]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.retDec;
      const cur = state.cart[id] || 0;
      if (cur > 0) {
        state.cart[id] = cur - 1;
        renderRetailSystem(branch, root);
      }
    });
  });

  document.getElementById("retToggleDispatchBtn")?.addEventListener("click", () => {
    state.dispatchOpen = !state.dispatchOpen;
    renderRetailSystem(branch, root);
  });

  document.getElementById("retEmitOutputForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const client = form.client.value.trim() || "Cliente Demo";
    const phone = form.phone.value.trim() || "0414-0000000";
    const outType = form.outType.value;
    const code = `PED-${Math.floor(4820 + Math.random() * 900)}`;

    state.pendingOrders.unshift({
      code,
      time: nowTime(),
      client,
      phone,
      outType,
      items: cartLines.map((l) => ({ id: l.id, name: l.name, qty: l.qty, price: l.price })),
      qty: cartTotalQty,
      total: cartTotalUsd,
      status: "pendiente",
    });

    state.cart = {};
    state.dispatchOpen = false;
    showToast(`Pedido ${code} recibido en la Bandeja de Pendientes por Enviar.`);
    renderRetailSystem(branch, root);
  });

  root.querySelectorAll("[data-ret-dispatch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ord = state.pendingOrders.find((o) => o.code === btn.dataset.retDispatch);
      if (!ord || ord.status === "enviado") return;
      ord.items.forEach((line) => {
        const prod = state.products.find((p) => p.id === line.id);
        if (!prod) return;
        const take = Math.min(prod.stock, line.qty);
        if (take <= 0) return;
        prod.stock -= take;
        prod.exits += take;
        state.movements.unshift({
          id: ord.code,
          time: nowTime(),
          type: "salida",
          productId: prod.id,
          productName: prod.name,
          qty: take,
          detail: `${ord.outType} · ${ord.client}`,
        });
      });
      ord.status = "enviado";
      showToast(`Salida emitida para ${ord.code} y graficada en Entrada vs. Salida.`);
      renderRetailSystem(branch, root);
    });
  });
}

/* ==================== SYSTEM 2: EXCEL-STYLE INTERACTIVE FORM, STATUS & HISTORICAL TABLE ==================== */
function renderLogisticsSystem(branch, root) {
  const state = getState(branch.id);

  const stages = [
    { key: "despacho", label: "En proceso de despacho", icon: "📦", laneClass: "lane-despacho", color: "#D97706" },
    { key: "carga", label: "En proceso de carga", icon: "🚚", laneClass: "lane-carga", color: "#0056B3" },
    { key: "despachado", label: "Despachado", icon: "✅", laneClass: "lane-despachado", color: "#059669" },
  ];

  const stats = stages.map((st) => {
    const items = state.shipments.filter((s) => s.status === st.key);
    const totalQty = items.reduce((acc, s) => acc + s.qty, 0);
    const totalAmount = items.reduce((acc, s) => acc + (s.amount || 0), 0);
    return { ...st, items, count: items.length, totalQty, totalAmount };
  });

  const grandTotalQty = stats.reduce((s, st) => s + st.totalQty, 0);
  const grandTotalAmount = stats.reduce((s, st) => s + st.totalAmount, 0);
  const totalRecords = state.shipments.length;

  // Filtrado y ordenamiento del Histórico de Registros
  const q = (state.searchQuery || "").trim().toLowerCase();
  const filteredHistory = state.shipments
    .filter((s) => state.statusFilter === "todos" || s.status === state.statusFilter)
    .filter((s) => {
      if (!q) return true;
      return (
        s.id.toLowerCase().includes(q) ||
        s.client.toLowerCase().includes(q) ||
        s.product.toLowerCase().includes(q) ||
        s.driver.toLowerCase().includes(q) ||
        s.route.toLowerCase().includes(q)
      );
    })
    .slice()
    .sort((a, b) => {
      switch (state.sortBy) {
        case "date-asc":
          return a.date.localeCompare(b.date) || a.id.localeCompare(b.id);
        case "qty-desc":
          return b.qty - a.qty;
        case "qty-asc":
          return a.qty - b.qty;
        case "amount-desc":
          return (b.amount || 0) - (a.amount || 0);
        case "amount-asc":
          return (a.amount || 0) - (b.amount || 0);
        case "date-desc":
        default:
          return b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
      }
    });

  const filteredUnits = filteredHistory.reduce((acc, s) => acc + s.qty, 0);
  const filteredAmount = filteredHistory.reduce((acc, s) => acc + (s.amount || 0), 0);

  // Breakdown by product across the 3 exact points
  const byProduct = {};
  state.shipments.forEach((s) => {
    if (!byProduct[s.product]) {
      byProduct[s.product] = { despacho: 0, carga: 0, despachado: 0, total: 0, amount: 0 };
    }
    byProduct[s.product][s.status] += s.qty;
    byProduct[s.product].total += s.qty;
    byProduct[s.product].amount += s.amount || 0;
  });

  const formatDateEs = (iso) => {
    if (!iso || !iso.includes("-")) return iso || "—";
    const [y, m, d] = iso.split("-");
    return `${d}/${m}/${y}`;
  };

  root.innerHTML = `
    <!-- 1. Resumen Informativo de Todos los Registros Realizados -->
    <div class="kpi-row-4">
      <div class="stat-tile tile-blue">
        <span class="stat-tile-label">📋 Total Registros</span>
        <span class="stat-tile-val">${totalRecords}</span>
        <span class="stat-tile-sub">${grandTotalQty} unidades acumuladas</span>
      </div>
      <div class="stat-tile tile-cyan">
        <span class="stat-tile-label">💵 Monto Registrado</span>
        <span class="stat-tile-val">${formatMoney(grandTotalAmount)}</span>
        <span class="stat-tile-sub">Promedio: ${formatMoney(totalRecords ? grandTotalAmount / totalRecords : 0)}/reg.</span>
      </div>
      <div class="stat-tile tile-amber">
        <span class="stat-tile-label">📦 Despacho / 🚚 Carga</span>
        <span class="stat-tile-val">${stats[0].totalQty + stats[1].totalQty} u.</span>
        <span class="stat-tile-sub">${stats[0].count} en despacho · ${stats[1].count} en carga</span>
      </div>
      <div class="stat-tile tile-green">
        <span class="stat-tile-label">✅ Despachados</span>
        <span class="stat-tile-val">${stats[2].totalQty} u.</span>
        <span class="stat-tile-sub">${stats[2].count} lote(s) · ${formatMoney(stats[2].totalAmount)}</span>
      </div>
    </div>

    <!-- 2. Formulario de Ingreso de Data -->
    <div class="lab-card" style="display:grid;gap:0.9rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h2>📝 1. Formulario de Ingreso de Data</h2>
          <p class="lab-card-sub">
            Captura cada pedido o despacho con campos guiados y validación automática; al registrar se refleja de inmediato en la tabla histórica, el dashboard y los reportes.
          </p>
        </div>
        <span class="live-chip">Ingreso guiado</span>
      </div>

      <form class="control-strip" id="logAddShipmentForm" style="padding:0.9rem;background:#f8fbff;">
        <div class="control-group">
          <label for="log-date">Fecha</label>
          <input id="log-date" name="date" type="date" value="2026-12-22" class="control-input" required />
        </div>
        <div class="control-group">
          <label for="log-client">Cliente / Destino</label>
          <input id="log-client" name="client" type="text" value="AutoRepuestos El Centro C.A." placeholder="Nombre del cliente…" class="control-input" required />
        </div>
        <div class="control-group">
          <label for="log-prod">Producto / Repuesto</label>
          <select id="log-prod" name="product" class="control-select">
            ${state.catalog
              .map(
                (p) =>
                  `<option value="${escapeHtml(p.name)}" data-price="${p.unitPrice}">${escapeHtml(p.name)} ($${p.unitPrice}/u)</option>`
              )
              .join("")}
          </select>
        </div>
        <div class="control-group">
          <label for="log-qty">Cantidad (u.)</label>
          <input id="log-qty" name="qty" type="number" min="1" max="500" value="20" class="control-input" required />
        </div>
        <div class="control-group">
          <label for="log-driver">Chofer asignado</label>
          <select id="log-driver" name="driver" class="control-select">
            <option value="Carlos Méndez">Carlos Méndez</option>
            <option value="Luis Herrera">Luis Herrera</option>
            <option value="Pedro Salas">Pedro Salas</option>
            <option value="José Navarro">José Navarro</option>
          </select>
        </div>
        <div class="control-group">
          <label for="log-route">Ruta / Destino</label>
          <select id="log-route" name="route" class="control-select">
            <option value="Zona Industrial I">Zona Industrial I</option>
            <option value="Ruta Cabudare">Ruta Cabudare</option>
            <option value="Centro-Oeste">Centro-Oeste</option>
            <option value="Envío Nacional">Envío Nacional</option>
          </select>
        </div>
        <div class="control-group">
          <label for="log-stage">Estatus inicial</label>
          <select id="log-stage" name="status" class="control-select">
            <option value="despacho">📦 En proceso de despacho</option>
            <option value="carga">🚚 En proceso de carga</option>
            <option value="despachado">✅ Despachado</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary btn-md">+ Registrar en Histórico</button>
      </form>
    </div>

    <!-- 3. Tabla Histórica Completa con Filtros de Estatus, Ordenamiento y Cambio de Estatus Directo -->
    <div class="lab-card" style="display:grid;gap:0.95rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h2>📊 2. Tabla Histórica de Registros · Filtros, Ordenamiento y Cambio de Estatus</h2>
          <p class="lab-card-sub">
            Mostrando <strong>${filteredHistory.length}</strong> de ${totalRecords} registros (${filteredUnits} u. · ${formatMoney(filteredAmount)}). Cambia cualquier estatus directamente en la fila.
          </p>
        </div>
        <span class="live-chip">Cálculo automático</span>
      </div>

      <!-- Controles de Filtro por Estatus, Búsqueda y Ordenamiento -->
      <div class="control-strip" style="padding:0.8rem;background:#f8fafc;">
        <div class="control-group">
          <label for="log-filter-status">Filtrar por estatus</label>
          <select id="log-filter-status" class="control-select">
            <option value="todos" ${state.statusFilter === "todos" ? "selected" : ""}>Todos los estatus (${totalRecords})</option>
            <option value="despacho" ${state.statusFilter === "despacho" ? "selected" : ""}>📦 En proceso de despacho (${stats[0].count})</option>
            <option value="carga" ${state.statusFilter === "carga" ? "selected" : ""}>🚚 En proceso de carga (${stats[1].count})</option>
            <option value="despachado" ${state.statusFilter === "despachado" ? "selected" : ""}>✅ Despachado (${stats[2].count})</option>
          </select>
        </div>
        <div class="control-group">
          <label for="log-sort-by">Ordenar registros</label>
          <select id="log-sort-by" class="control-select">
            <option value="date-desc" ${state.sortBy === "date-desc" ? "selected" : ""}>📅 Fecha: última a primera (más reciente)</option>
            <option value="date-asc" ${state.sortBy === "date-asc" ? "selected" : ""}>📅 Fecha: primera a última (más antigua)</option>
            <option value="qty-desc" ${state.sortBy === "qty-desc" ? "selected" : ""}>⬇ Cantidad: mayor a menor</option>
            <option value="qty-asc" ${state.sortBy === "qty-asc" ? "selected" : ""}>⬆ Cantidad: menor a mayor</option>
            <option value="amount-desc" ${state.sortBy === "amount-desc" ? "selected" : ""}>💵 Monto USD: mayor a menor</option>
            <option value="amount-asc" ${state.sortBy === "amount-asc" ? "selected" : ""}>💵 Monto USD: menor a mayor</option>
          </select>
        </div>
        <div class="control-group">
          <label for="log-search">Buscar cliente / lote / producto</label>
          <input id="log-search" type="search" value="${escapeHtml(state.searchQuery)}" placeholder="Ej. Lara, Batería, REG-405…" class="control-input" />
        </div>
      </div>

      <div class="table-scroll">
        <table class="demo-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Fecha</th>
              <th>Cliente</th>
              <th>Producto</th>
              <th>Cant.</th>
              <th>Monto</th>
              <th>Chofer / Ruta</th>
              <th>Estatus (Editable)</th>
            </tr>
          </thead>
          <tbody>
            ${
              filteredHistory.length
                ? filteredHistory
                    .map(
                      (s) => `
                  <tr>
                    <td class="mono-cell">${escapeHtml(s.id)}</td>
                    <td class="mono-cell">${escapeHtml(formatDateEs(s.date))}</td>
                    <td><strong>${escapeHtml(s.client)}</strong></td>
                    <td>${escapeHtml(s.product)}</td>
                    <td class="mono-cell">${s.qty} u.</td>
                    <td class="mono-cell">${formatMoney(s.amount || 0)}</td>
                    <td>${escapeHtml(s.driver)} · <span style="color:#64748b;">${escapeHtml(s.route)}</span></td>
                    <td>
                      <select
                        class="shipment-status-select is-status-${escapeHtml(s.status)}"
                        data-log-change-status="${escapeHtml(s.id)}"
                        aria-label="Cambiar estatus de ${escapeHtml(s.id)}"
                      >
                        <option value="despacho" ${s.status === "despacho" ? "selected" : ""}>📦 En despacho</option>
                        <option value="carga" ${s.status === "carga" ? "selected" : ""}>🚚 En carga</option>
                        <option value="despachado" ${s.status === "despachado" ? "selected" : ""}>✅ Despachado</option>
                      </select>
                    </td>
                  </tr>
                `
                    )
                    .join("")
                : `<tr><td colspan="8" style="text-align:center;color:#64748b;padding:1rem;">No se encontraron registros para el filtro aplicado.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>

    <!-- 4. Dashboard y Emisión de Reportes de Todos los Registros Realizados -->
    <div class="lab-card" style="display:grid;gap:1rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h3>📈 3. Dashboard y Reporte Informativo de Todos los Registros</h3>
          <p class="lab-card-sub">
            Distribución en vivo de los ${totalRecords} registros (${grandTotalQty} unidades · ${formatMoney(grandTotalAmount)}) por estatus y por artículo, listo para emitir reporte.
          </p>
        </div>
        <button type="button" class="btn btn-amber btn-sm" id="logEmitReportBtn">
          📄 Emitir Reporte Resumen
        </button>
      </div>

      <div class="kpi-row-3">
        ${stats
          .map(
            (st) => `
          <div class="stat-tile ${
            st.key === "despacho" ? "tile-amber" : st.key === "carga" ? "tile-blue" : "tile-green"
          }">
            <span class="stat-tile-label">${st.icon} ${escapeHtml(st.label)}</span>
            <span class="stat-tile-val">${st.totalQty} u.</span>
            <span class="stat-tile-sub">
              <strong>${st.count}</strong> registro(s) · ${formatMoney(st.totalAmount)} (${
                grandTotalQty ? Math.round((st.totalQty / grandTotalQty) * 100) : 0
              }%)
            </span>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="pipeline-bar-track">
        ${stats
          .map((st) => {
            const pct = grandTotalQty ? (st.totalQty / grandTotalQty) * 100 : 0;
            return pct > 0
              ? `<div class="pipeline-seg" style="width:${pct.toFixed(1)}%;background:${st.color};">${
                  st.totalQty
                } u.</div>`
              : "";
          })
          .join("")}
      </div>

      <div class="table-scroll">
        <table class="demo-table">
          <thead>
            <tr>
              <th>Producto</th>
              <th>📦 En despacho</th>
              <th>🚚 En carga</th>
              <th>✅ Despachado</th>
              <th>Total unidades</th>
              <th>Total USD</th>
            </tr>
          </thead>
          <tbody>
            ${Object.entries(byProduct)
              .map(
                ([prod, q]) => `
              <tr>
                <td><strong>${escapeHtml(prod)}</strong></td>
                <td class="mono-cell" style="color:#b45309;">${q.despacho} u.</td>
                <td class="mono-cell" style="color:#0056b3;">${q.carga} u.</td>
                <td class="mono-cell" style="color:#059669;">${q.despachado} u.</td>
                <td class="mono-cell">${q.total} u.</td>
                <td class="mono-cell">${formatMoney(q.amount)}</td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById("logAddShipmentForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.target;
    const id = `REG-${Math.floor(410 + Math.random() * 580)}`;
    const qty = Math.max(1, Number(form.qty.value) || 1);
    const prodName = form.product.value;
    const catItem = state.catalog.find((c) => c.name === prodName);
    const unitPrice = catItem ? catItem.unitPrice : 50;
    state.shipments.unshift({
      id,
      date: form.date.value || "2026-12-22",
      client: form.client.value.trim() || "Cliente General",
      product: prodName,
      qty,
      amount: qty * unitPrice,
      driver: form.driver.value,
      route: form.route.value,
      status: form.status.value,
      updatedAt: nowTime(),
    });
    showToast(`Registro ${id} guardado en el histórico (${qty} u. · ${formatMoney(qty * unitPrice)}).`);
    renderLogisticsSystem(branch, root);
  });

  document.getElementById("log-filter-status")?.addEventListener("change", (e) => {
    state.statusFilter = e.target.value;
    renderLogisticsSystem(branch, root);
  });

  document.getElementById("log-sort-by")?.addEventListener("change", (e) => {
    state.sortBy = e.target.value;
    renderLogisticsSystem(branch, root);
  });

  document.getElementById("log-search")?.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderLogisticsSystem(branch, root);
    const input = document.getElementById("log-search");
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  });

  document.getElementById("logEmitReportBtn")?.addEventListener("click", () => {
    showToast(
      `Reporte generado: ${totalRecords} registros · ${grandTotalQty} u. · ${formatMoney(
        grandTotalAmount
      )} (${stats[2].count} despachados, ${stats[1].count} en carga, ${stats[0].count} en despacho).`
    );
  });

  root.querySelectorAll("[data-log-change-status]").forEach((sel) => {
    sel.addEventListener("change", (e) => {
      const item = state.shipments.find((s) => s.id === sel.dataset.logChangeStatus);
      if (!item) return;
      item.status = e.target.value;
      item.updatedAt = nowTime();
      const label = stages.find((st) => st.key === item.status)?.label || item.status;
      showToast(`${item.id} (${item.qty} u.) actualizado a "${label}".`);
      renderLogisticsSystem(branch, root);
    });
  });
}

/* ==================== SYSTEM 3: AUDIT & FINANCIAL DUAL COMMAND CENTER ==================== */
function renderMarginGauge(marginPct) {
  const clamped = Math.max(0, Math.min(50, marginPct));
  const pct = clamped / 50;
  const arcLen = Math.PI * 80;
  const dash = pct * arcLen;
  return `
    <div class="gauge-wrap">
      <svg class="gauge-svg" viewBox="0 0 200 115" role="img" aria-label="Margen operativo">
        <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#e2ecf6" stroke-width="18" stroke-linecap="round" />
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#00B4D8"
          stroke-width="18"
          stroke-linecap="round"
          stroke-dasharray="${dash.toFixed(1)} ${arcLen.toFixed(1)}"
        />
        <text x="100" y="84" text-anchor="middle" font-size="24" font-weight="800" fill="#061830" font-family="JetBrains Mono, monospace">
          ${marginPct.toFixed(1)}%
        </text>
        <text x="100" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748b">
          MARGEN OPERATIVO VIVO
        </text>
      </svg>
    </div>
  `;
}

function renderSalesCurveSvg(points) {
  const width = 460;
  const height = 175;
  const padX = 32;
  const padT = 22;
  const padB = 28;
  const plotW = width - padX * 2;
  const plotH = height - padT - padB;
  const maxVal = Math.max(...points.map((p) => p.value), 1000);
  const coords = points.map((p, i) => ({
    ...p,
    x: padX + (i / Math.max(1, points.length - 1)) * plotW,
    y: padT + plotH - (p.value / maxVal) * plotH,
  }));
  const poly = coords.map((c) => `${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
  const area = `${coords[0].x},${padT + plotH} ${poly} ${coords[coords.length - 1].x},${padT + plotH}`;

  return `
    <svg class="line-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Ventas intradía">
      <defs>
        <linearGradient id="farmaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#0056B3" stop-opacity="0.3" />
          <stop offset="100%" stop-color="#00B4D8" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <polygon points="${area}" fill="url(#farmaGrad)" />
      <polyline points="${poly}" fill="none" stroke="#0056B3" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />
      ${coords
        .map(
          (c) => `
        <circle cx="${c.x.toFixed(1)}" cy="${c.y.toFixed(1)}" r="4.5" fill="#ffffff" stroke="#0056B3" stroke-width="2.5" />
        <text x="${c.x.toFixed(1)}" y="${(c.y - 9).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#061830" font-family="JetBrains Mono, monospace">$${c.value}</text>
        <text x="${c.x.toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="9.5" fill="#64748b">${escapeHtml(
            c.label
          )}</text>
      `
        )
        .join("")}
    </svg>
  `;
}

function renderAuditSystem(branch, root) {
  const state = getState(branch.id);
  const filteredFindings = state.findings.filter(
    (f) => state.branchFilter === "Todas" || f.branch === state.branchFilter
  );
  const selectedFinding =
    filteredFindings.find((f) => f.id === state.selectedFindingId) || filteredFindings[0];

  const totalBranchSales = state.branchesData
    .filter((b) => state.branchFilter === "Todas" || b.name === state.branchFilter)
    .reduce((s, b) => s + b.sales, 0);

  const avgMargin =
    state.branchesData.reduce((s, b) => s + b.margin, 0) / state.branchesData.length;
  const pendingImpact = filteredFindings
    .filter((f) => f.status !== "Conciliado")
    .reduce((s, f) => s + f.amount, 0);
  const recoveredImpact = filteredFindings
    .filter((f) => f.status === "Conciliado")
    .reduce((s, f) => s + f.amount, 0);

  const maxBranchSales = Math.max(...state.branchesData.map((b) => b.sales), 1);

  const periodMult =
    state.periodFilter === "Hoy (En vivo)"
      ? 0.22
      : state.periodFilter === "Últimos 7 días"
      ? 0.65
      : 1;

  const visibleAlerts = state.alerts.filter(
    (a) => state.branchFilter === "Todas" || a.branch === state.branchFilter
  );
  const openAlertsCount = visibleAlerts.filter((a) => !a.reviewed).length;

  const panelTabs = [
    { id: "ventas", label: "📈 Ventas" },
    { id: "compras", label: "🛒 Compras e Inventario" },
    { id: "facturacion", label: "🧾 Facturación y Auditoría" },
    { id: "cobranza", label: "💳 Cobranza (CxC)" },
    { id: "metas", label: "🎯 Metas" },
    { id: "alertas", label: `🔔 Alertas (${openAlertsCount})` },
  ];

  const visiblePurchases = state.purchases.filter(
    (p) => state.branchFilter === "Todas" || p.branch === state.branchFilter
  );
  const visibleReceivables = state.receivables.filter(
    (r) => state.branchFilter === "Todas" || r.branch === state.branchFilter
  );
  const visibleGoals = state.goals.filter(
    (g) => state.branchFilter === "Todas" || g.branch === state.branchFilter
  );
  const totalGoalTarget = visibleGoals.reduce((s, g) => s + g.target, 0);
  const totalGoalAchieved = visibleGoals.reduce((s, g) => s + g.achieved, 0);
  const goalPct = totalGoalTarget ? Math.round((totalGoalAchieved / totalGoalTarget) * 100) : 0;

  let activePanelContent = "";
  if (state.activePanel === "compras") {
    activePanelContent = `
      <div class="lab-card" style="display:grid;gap:1rem;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>🛒 Panel Compras e Inventarios Actuales (${escapeHtml(state.branchFilter)} · ${escapeHtml(state.periodFilter)})</h2>
            <p class="lab-card-sub">Movimientos de entradas, recepciones de proveedores y stock en almacenes.</p>
          </div>
          <span class="live-chip">Stock actual: ${state.inventorySummary.totalUnits.toLocaleString("en-US")} u.</span>
        </div>
        <div class="table-scroll">
          <table class="demo-table">
            <thead>
              <tr><th>Orden</th><th>Proveedor</th><th>Sucursal</th><th>Unidades</th><th>Monto</th><th>Estatus</th></tr>
            </thead>
            <tbody>
              ${visiblePurchases
                .map(
                  (p) => `
                <tr>
                  <td class="mono-cell">${escapeHtml(p.oc)}</td>
                  <td><strong>${escapeHtml(p.supplier)}</strong></td>
                  <td>${escapeHtml(p.branch)}</td>
                  <td class="mono-cell">+${p.units} u.</td>
                  <td class="mono-cell">${formatMoney(p.total * periodMult)}</td>
                  <td><span class="status-pill ${p.status === "Recibida" ? "status-optimo" : "status-baja-rotacion"}">${escapeHtml(p.status)}</span></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.activePanel === "cobranza") {
    const cTotal = state.collections.collected + state.collections.dueSoon + state.collections.overdue;
    const pC = Math.round((state.collections.collected / Math.max(1, cTotal)) * 100);
    const pD = Math.round((state.collections.dueSoon / Math.max(1, cTotal)) * 100);
    const pO = Math.max(0, 100 - pC - pD);
    activePanelContent = `
      <div class="lab-card" style="display:grid;gap:1rem;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>💳 Panel de Cobranza y Cartera CxC (${escapeHtml(state.branchFilter)})</h2>
            <p class="lab-card-sub">Distribución de cartera cobrada (${pC}%), por vencer (${pD}%) y vencida (${pO}%).</p>
          </div>
        </div>
        <div class="pipeline-bar-track">
          <div class="pipeline-seg" style="width:${pC}%;background:#059669;">Cobrado ${pC}%</div>
          <div class="pipeline-seg" style="width:${pD}%;background:#d97706;">${pD}%</div>
          <div class="pipeline-seg" style="width:${pO}%;background:#dc2626;">${pO}%</div>
        </div>
        <div class="table-scroll">
          <table class="demo-table">
            <thead>
              <tr><th>Cliente / Aseguradora</th><th>Sucursal</th><th>Saldo</th><th>Estatus Cobranza</th></tr>
            </thead>
            <tbody>
              ${visibleReceivables
                .map(
                  (r) => `
                <tr>
                  <td><strong>${escapeHtml(r.client)}</strong></td>
                  <td>${escapeHtml(r.branch)}</td>
                  <td class="mono-cell">${formatMoney(r.total * periodMult)}</td>
                  <td><span class="status-pill ${r.status === "Al día" ? "status-optimo" : r.status === "Por vencer" ? "status-baja-rotacion" : "status-critico"}">${escapeHtml(r.status)}</span></td>
                </tr>
              `
                )
                .join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  } else if (state.activePanel === "metas") {
    activePanelContent = `
      <div class="lab-card" style="display:grid;gap:1rem;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>🎯 Panel de Metas y Cumplimiento Comercial (${goalPct}% global)</h2>
            <p class="lab-card-sub">Ejecutado: ${formatMoney(totalGoalAchieved * periodMult)} de ${formatMoney(totalGoalTarget * periodMult)} (${escapeHtml(state.periodFilter)}).</p>
          </div>
        </div>
        <div class="bar-chart-list">
          ${visibleGoals
            .map((g) => {
              const pct = Math.round((g.achieved / Math.max(1, g.target)) * 100);
              const color = pct >= 100 ? "#059669" : pct >= 85 ? "#0056b3" : "#d97706";
              return `
                <div>
                  <div class="hbar-top">
                    <span><strong>${escapeHtml(g.branch)}</strong> · ${formatMoney(g.achieved * periodMult)} / ${formatMoney(g.target * periodMult)}</span>
                    <span class="mono-cell" style="color:${color};">${pct}%</span>
                  </div>
                  <div class="hbar-track">
                    <div class="hbar-fill" style="width:${Math.min(100, pct)}%;background:${color};"></div>
                  </div>
                </div>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  } else if (state.activePanel === "alertas") {
    activePanelContent = `
      <div class="lab-card" style="display:grid;gap:0.9rem;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>🔔 Centro de Alertas Automáticas (${openAlertsCount} activa/s)</h2>
            <p class="lab-card-sub">Detectadas automáticamente al leer los movimientos del sistema administrativo (${escapeHtml(state.branchFilter)}).</p>
          </div>
          <span class="status-pill ${openAlertsCount ? "status-critico" : "status-optimo"}">
            ${openAlertsCount ? `${openAlertsCount} por atender` : "Todo atendido ✓"}
          </span>
        </div>
        <div class="movement-feed" style="max-height:none;">
          ${visibleAlerts
            .map(
              (a) => `
            <div class="movement-item" style="flex-wrap:wrap;align-items:flex-start;border-left:4px solid ${
              a.reviewed ? "#059669" : a.severity === "critica" ? "#dc2626" : "#d97706"
            };">
              <div class="movement-main">
                <div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">
                  <span class="status-pill ${
                    a.reviewed ? "status-optimo" : a.severity === "critica" ? "status-critico" : "status-baja-rotacion"
                  }">
                    ${a.reviewed ? "✓ Revisada" : a.severity === "critica" ? "🔴 Crítica" : "🟠 Preventiva"}
                  </span>
                  <strong>${escapeHtml(a.title)}</strong>
                </div>
                <div style="font-size:0.78rem;color:#475569;margin-top:0.2rem;">
                  ${escapeHtml(a.category)} · ${escapeHtml(a.branch)} · ${escapeHtml(a.detail)}
                </div>
              </div>
              <div style="display:flex;align-items:center;gap:0.5rem;">
                <strong class="mono-cell" style="color:${a.severity === "critica" ? "#dc2626" : "#b45309"};">${escapeHtml(a.impact)}</strong>
                <button type="button" class="mini-action-btn" data-fv-ack-alert="${escapeHtml(a.id)}">
                  ${a.reviewed ? "Reabrir" : "✓ Marcar revisada"}
                </button>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `;
  }

  const alertsStripCard =
    state.activePanel !== "alertas"
      ? `
    <div class="lab-card" style="display:grid;gap:0.75rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h3>🔔 Alertas Detectadas del Sistema Administrativo (${openAlertsCount} activa/s)</h3>
          <p class="lab-card-sub">Monitoreo automático sobre cobranza vencida, inventario bajo mínimo, facturación y metas.</p>
        </div>
        <button type="button" class="mini-action-btn" data-fv-panel="alertas">Ver panel de alertas →</button>
      </div>
      <div class="alerts-strip-grid">
        ${visibleAlerts
          .map(
            (a) => `
          <div style="padding:0.7rem 0.85rem;border-radius:12px;background:${
            a.reviewed ? "#f0fdf4" : a.severity === "critica" ? "#fef2f2" : "#fffbeb"
          };border:1px solid ${
              a.reviewed ? "#bbf7d0" : a.severity === "critica" ? "#fecaca" : "#fde68a"
            };display:grid;gap:0.25rem;">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
              <span style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:${
                a.reviewed ? "#059669" : a.severity === "critica" ? "#dc2626" : "#b45309"
              };">${a.reviewed ? "✓ Revisada" : a.severity === "critica" ? "🔴 Crítica" : "🟠 Preventiva"} · ${escapeHtml(a.category)}</span>
              <strong class="mono-cell" style="font-size:0.8rem;">${escapeHtml(a.impact)}</strong>
            </div>
            <strong style="font-size:0.83rem;color:#061830;">${escapeHtml(a.title)}</strong>
            <span style="font-size:0.74rem;color:#475569;">${escapeHtml(a.branch)} · ${escapeHtml(a.detail)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    </div>
  `
      : "";

  const filteredDailyMoves = state.dailyMoves.filter(
    (m) =>
      (state.branchFilter === "Todas" || m.branch === state.branchFilter) &&
      (state.clientFilter === "Todos" || m.client === state.clientFilter) &&
      (state.sellerFilter === "Todos" || m.seller === state.sellerFilter)
  );

  const dailyMovesCard = `
    <div class="lab-card" style="display:grid;gap:0.8rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h3>🔄 Vista de Movimientos Cargados desde el Sistema Administrativo (${filteredDailyMoves.length} registro/s)</h3>
          <p class="lab-card-sub">
            Lectura automática (sin tipeo manual) · Filtro: ${escapeHtml(state.clientFilter)} · ${escapeHtml(state.branchFilter)} · ${escapeHtml(state.sellerFilter)} · ${escapeHtml(state.periodFilter)}
          </p>
        </div>
        <span class="live-chip">Solo Lectura ERP</span>
      </div>
      <div class="table-scroll">
        <table class="demo-table">
          <thead>
            <tr><th>Doc.</th><th>Hora</th><th>Movimiento</th><th>Cliente / Proveedor</th><th>Sucursal</th><th>Vendedor</th><th>Monto</th></tr>
          </thead>
          <tbody>
            ${
              filteredDailyMoves.length
                ? filteredDailyMoves
                    .map(
                      (m) => `
                  <tr>
                    <td class="mono-cell">${escapeHtml(m.id)}</td>
                    <td class="mono-cell">${escapeHtml(m.time)}</td>
                    <td><span class="status-pill ${
                      m.type === "Cobro CxC"
                        ? "status-optimo"
                        : m.type === "Nota Crédito"
                        ? "status-critico"
                        : "sku-code"
                    }">${escapeHtml(m.type)}</span></td>
                    <td><strong>${escapeHtml(m.client)}</strong></td>
                    <td>${escapeHtml(m.branch)}</td>
                    <td>${escapeHtml(m.seller)}</td>
                    <td class="mono-cell">${m.amount < 0 ? `-${formatMoney(Math.abs(m.amount))}` : formatMoney(m.amount)}</td>
                  </tr>
                `
                    )
                    .join("")
                : `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:1rem;">Sin movimientos del sistema administrativo para esta combinación de filtros.</td></tr>`
            }
          </tbody>
        </table>
      </div>
    </div>
  `;

  root.innerHTML = `
    <!-- Navegación por paneles BI: Ventas, Compras, Facturación, Cobranza, Metas -->
    <div class="lab-card" style="padding:0.85rem 1rem;">
      <div class="branch-pills" role="tablist" aria-label="Paneles del Dashboard FarmaVital 360">
        ${panelTabs
          .map(
            (t) => `
          <button
            type="button"
            role="tab"
            aria-selected="${state.activePanel === t.id ? "true" : "false"}"
            class="branch-pill ${state.activePanel === t.id ? "is-active" : ""}"
            data-fv-panel="${t.id}"
          >
            ${t.label}
          </button>
        `
          )
          .join("")}
      </div>
    </div>

    <!-- Barra de filtros desplegables completos: Cliente, Sucursal, Vendedor y Período -->
    <div class="control-strip">
      <div class="control-group">
        <label for="aud-client-filter">Filtrar cliente</label>
        <select id="aud-client-filter" class="control-select">
          ${["Todos", "Clínica El Este", "Seguros Horizonte", "Salud Integral C.A."]
            .map(
              (c) =>
                `<option value="${escapeHtml(c)}" ${
                  state.clientFilter === c ? "selected" : ""
                }>${escapeHtml(c === "Todos" ? "Todos los clientes" : c)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="aud-branch-filter">Filtrar sucursal</label>
        <select id="aud-branch-filter" class="control-select">
          <option value="Todas" ${state.branchFilter === "Todas" ? "selected" : ""}>Todas las sucursales</option>
          ${state.branchesData
            .map(
              (b) =>
                `<option value="${escapeHtml(b.name)}" ${
                  state.branchFilter === b.name ? "selected" : ""
                }>${escapeHtml(b.name)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="aud-seller-filter">Filtrar vendedor</label>
        <select id="aud-seller-filter" class="control-select">
          ${["Todos", "Marcos Silva", "Carla Ruiz", "Pedro León"]
            .map(
              (v) =>
                `<option value="${escapeHtml(v)}" ${
                  state.sellerFilter === v ? "selected" : ""
                }>${escapeHtml(v === "Todos" ? "Todos los vendedores" : v)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="aud-period-filter">Período de tiempo</label>
        <select id="aud-period-filter" class="control-select">
          ${["Hoy (En vivo)", "Últimos 7 días", "Mes actual"]
            .map(
              (p) =>
                `<option value="${escapeHtml(p)}" ${
                  state.periodFilter === p ? "selected" : ""
                }>${escapeHtml(p)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="aud-sim-event">Simular sincronización desde ERP</label>
        <select id="aud-sim-event" class="control-select">
          <option value="sale-peak">🔄 Cargar lote de ventas ERP (+$640)</option>
          <option value="inv-purchase">📦 Cargar recepción de compra ERP (+180 u.)</option>
          <option value="cxc-payment">💳 Cargar abono CxC desde ERP (+$520)</option>
          <option value="price-diff">🔔 Detectar nueva alerta de factura (-$120)</option>
          <option value="reconcile-all">✓ Marcar alertas y hallazgos revisados</option>
        </select>
      </div>
      <button type="button" class="btn btn-primary btn-md" id="audTriggerBtn">
        🔄 Sincronizar
      </button>
    </div>

    <div class="kpi-row-4">
      <div class="stat-tile tile-blue">
        <span class="stat-tile-label">🧾 Ventas ERP (${escapeHtml(state.periodFilter)})</span>
        <span class="stat-tile-val">${formatMoney(totalBranchSales * (periodMult === 1 ? 4.8 : periodMult * 4.8))}</span>
        <span class="stat-tile-sub">Meta global: ${goalPct}% cumplida</span>
      </div>
      <div class="stat-tile tile-cyan">
        <span class="stat-tile-label">📦 Inventario actual</span>
        <span class="stat-tile-val">${state.inventorySummary.totalUnits.toLocaleString("en-US")} u.</span>
        <span class="stat-tile-sub">${state.inventorySummary.lowStock} bajo mínimo · ${state.inventorySummary.expiringLots} lotes por vencer</span>
      </div>
      <div class="stat-tile tile-green">
        <span class="stat-tile-label">💳 Cobranza cobrada</span>
        <span class="stat-tile-val">${formatMoney(state.collections.collected * periodMult)}</span>
        <span class="stat-tile-sub">Por vencer: ${formatMoney(state.collections.dueSoon * periodMult)}</span>
      </div>
      <div class="stat-tile tile-red">
        <span class="stat-tile-label">🔔 Alertas / CxC Vencida</span>
        <span class="stat-tile-val">${openAlertsCount} alerta/s · ${formatMoney(state.collections.overdue * periodMult)}</span>
        <span class="stat-tile-sub">Desviación abierta: ${formatMoney(pendingImpact)}</span>
      </div>
    </div>

    ${alertsStripCard}
    ${activePanelContent}
    ${dailyMovesCard}

    <div class="command-split">
      <!-- Izquierda: Dashboard en Tiempo Real -->
      <div class="lab-card" style="display:grid;gap:1.1rem;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>Vista A · Dashboard Gerencial en Vivo</h2>
            <p class="lab-card-sub">Responde "¿Qué está pasando ahora?" con métricas instantáneas.</p>
          </div>
          <span class="live-chip"><span class="pulse-dot"></span>En vivo</span>
        </div>

        ${renderSalesCurveSvg(state.hourlySales)}

        <div class="gauge-bars-split">
          ${renderMarginGauge(avgMargin)}
          <div class="bar-chart-list">
            <strong style="font-size:0.82rem;color:#061830;">Comparativa por sucursal</strong>
            ${state.branchesData
              .map(
                (b) => `
              <div>
                <div class="hbar-top">
                  <span><strong>${escapeHtml(b.name)}</strong></span>
                  <span class="mono-cell">${formatMoney(b.sales)}</span>
                </div>
                <div class="hbar-track">
                  <div class="hbar-fill" style="width:${Math.round(
                    (b.sales / maxBranchSales) * 100
                  )}%;background:linear-gradient(90deg,#0056B3,#00B4D8);"></div>
                </div>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      </div>

      <!-- Derecha: Reporte Histórico + Inspector interactivo -->
      <div class="lab-card" style="display:grid;gap:1rem;align-content:start;">
        <div class="lab-card-head" style="margin-bottom:0;">
          <div>
            <h2>Vista B · Reporte e Inspector de Auditoría</h2>
            <p class="lab-card-sub">Haz clic en un hallazgo y cambia su estatus de auditoría abajo.</p>
          </div>
        </div>

        <div class="audit-ledger-list">
          ${filteredFindings
            .map(
              (f) => `
            <button
              type="button"
              class="audit-row-btn ${selectedFinding?.id === f.id ? "is-selected" : ""}"
              data-aud-select="${escapeHtml(f.id)}"
            >
              <span class="sku-code">${escapeHtml(f.sku)}</span>
              <span>
                <span style="display:block;font-weight:700;font-size:0.83rem;color:#061830;">${escapeHtml(
                  f.title
                )}</span>
                <span style="font-size:0.74rem;color:#64748b;">${escapeHtml(f.branch)} · ${formatMoney(
                  f.amount
                )}</span>
              </span>
              <span class="status-pill ${
                f.status === "Conciliado"
                  ? "status-optimo"
                  : f.severity === "alta"
                  ? "status-critico"
                  : "status-baja-rotacion"
              }">${escapeHtml(f.status)}</span>
            </button>
          `
            )
            .join("")}
        </div>

        ${
          selectedFinding
            ? `
          <div class="audit-inspector">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:0.74rem;color:#38bdf8;font-weight:800;text-transform:uppercase;">
                Inspector · ${escapeHtml(selectedFinding.sku)} (${escapeHtml(selectedFinding.branch)})
              </span>
              <strong style="font-family:var(--font-mono);color:#fcd34d;">
                Impacto: ${formatMoney(selectedFinding.amount)}
              </strong>
            </div>
            <div style="font-size:0.88rem;">${escapeHtml(selectedFinding.title)}</div>
            <div>
              <label for="aud-status-select" style="display:block;font-size:0.74rem;color:#bae6fd;margin-bottom:0.3rem;font-weight:700;">
                Cambiar resolución de auditoría:
              </label>
              <select id="aud-status-select" class="control-select" style="width:100%;">
                <option value="Pendiente" ${selectedFinding.status === "Pendiente" ? "selected" : ""}>
                  🔴 Pendiente de revisión
                </option>
                <option value="En revisión" ${selectedFinding.status === "En revisión" ? "selected" : ""}>
                  🟡 En investigación con administración
                </option>
                <option value="Conciliado" ${selectedFinding.status === "Conciliado" ? "selected" : ""}>
                  🟢 Conciliado y cerrado
                </option>
              </select>
            </div>
          </div>
        `
            : ""
        }
      </div>
    </div>
  `;

  root.querySelectorAll("[data-fv-panel]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activePanel = btn.dataset.fvPanel;
      renderAuditSystem(branch, root);
    });
  });

  root.querySelectorAll("[data-fv-ack-alert]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const al = state.alerts.find((a) => a.id === btn.dataset.fvAckAlert);
      if (!al) return;
      al.reviewed = !al.reviewed;
      showToast(al.reviewed ? `Alerta "${al.title}" marcada como revisada.` : `Alerta "${al.title}" reabierta.`);
      renderAuditSystem(branch, root);
    });
  });

  document.getElementById("aud-client-filter")?.addEventListener("change", (e) => {
    state.clientFilter = e.target.value;
    showToast(`Filtro aplicado: Cliente "${state.clientFilter}".`);
    renderAuditSystem(branch, root);
  });

  document.getElementById("aud-branch-filter")?.addEventListener("change", (e) => {
    state.branchFilter = e.target.value;
    renderAuditSystem(branch, root);
  });

  document.getElementById("aud-seller-filter")?.addEventListener("change", (e) => {
    state.sellerFilter = e.target.value;
    showToast(`Filtro aplicado: Vendedor "${state.sellerFilter}".`);
    renderAuditSystem(branch, root);
  });

  document.getElementById("aud-period-filter")?.addEventListener("change", (e) => {
    state.periodFilter = e.target.value;
    renderAuditSystem(branch, root);
  });

  document.getElementById("audTriggerBtn")?.addEventListener("click", () => {
    const ev = document.getElementById("aud-sim-event").value;
    if (ev === "sale-peak") {
      state.branchesData[0].sales += 640;
      state.hourlySales.push({ label: nowTime(), value: 2400 + Math.floor(Math.random() * 900) });
      if (state.hourlySales.length > 7) state.hourlySales.shift();
      state.dailyMoves.unshift({
        id: `V-${Math.floor(910 + Math.random() * 89)}`,
        type: "Venta",
        client: state.clientFilter === "Todos" ? "Clínica El Este" : state.clientFilter,
        branch: state.branchFilter === "Todas" ? "Sucursal Este" : state.branchFilter,
        seller: state.sellerFilter === "Todos" ? "Marcos Silva" : state.sellerFilter,
        amount: 640,
        time: nowTime(),
      });
      showToast("Venta diaria registrada (+$640) y reflejada en el sistema.");
    } else if (ev === "inv-purchase") {
      state.inventorySummary.totalUnits += 180;
      state.inventorySummary.lowStock = Math.max(0, state.inventorySummary.lowStock - 3);
      state.dailyMoves.unshift({
        id: `OC-${Math.floor(900 + Math.random() * 90)}`,
        type: "Compra (+180 u.)",
        client: "Droguería Nena",
        branch: state.branchFilter === "Todas" ? "Sucursal Este" : state.branchFilter,
        seller: "Pedro León",
        amount: 2450,
        time: nowTime(),
      });
      showToast("Recepción de compra sincronizada: +180 u. al inventario actual.");
    } else if (ev === "cxc-payment") {
      const pay = Math.min(520, state.collections.overdue);
      state.collections.overdue -= pay;
      state.collections.collected += pay;
      state.dailyMoves.unshift({
        id: `CB-${Math.floor(420 + Math.random() * 79)}`,
        type: "Cobro CxC",
        client: state.clientFilter === "Todos" ? "Seguros Horizonte" : state.clientFilter,
        branch: state.branchFilter === "Todas" ? "Sucursal Centro" : state.branchFilter,
        seller: state.sellerFilter === "Todos" ? "Carla Ruiz" : state.sellerFilter,
        amount: pay || 520,
        time: nowTime(),
      });
      showToast(`Cobro diario aplicado (+${formatMoney(pay || 520)}). Estatus CxC actualizado.`);
    } else if (ev === "price-diff" || ev === "shrink") {
      const id = `AUD-${Math.floor(10 + Math.random() * 90)}`;
      const isPrice = ev === "price-diff";
      state.findings.unshift({
        id,
        sku: `FAR-${Math.floor(300 + Math.random() * 600)}`,
        branch: state.branchFilter === "Todas" ? "Sucursal Centro" : state.branchFilter,
        title: isPrice
          ? "Diferencia de precio detectada en facturación"
          : "Merma detectada en conteo de lote",
        amount: isPrice ? 120 : 95,
        severity: isPrice ? "alta" : "media",
        status: "Pendiente",
      });
      state.selectedFindingId = id;
      showToast("Nuevo hallazgo registrado en el Reporte de Auditoría.");
    } else if (ev === "reconcile-all") {
      state.findings.forEach((f) => {
        f.status = "Conciliado";
      });
      state.alerts.forEach((a) => {
        a.reviewed = true;
      });
      showToast("Todas las alertas y hallazgos fueron marcados como revisados.");
    }
    renderAuditSystem(branch, root);
  });

  root.querySelectorAll("[data-aud-select]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedFindingId = btn.dataset.audSelect;
      renderAuditSystem(branch, root);
    });
  });

  document.getElementById("aud-status-select")?.addEventListener("change", (e) => {
    if (!selectedFinding) return;
    selectedFinding.status = e.target.value;
    showToast(`Hallazgo ${selectedFinding.sku} actualizado a "${selectedFinding.status}".`);
    renderAuditSystem(branch, root);
  });
}

/* ==================== SYSTEM 4: LIVE ARCHITECTURE ECOSYSTEM PIPELINE ==================== */
function renderArchitectureSystem(branch, root) {
  const state = getState(branch.id);
  const stageMeta = [
    { num: 1, title: "Catálogo Web", owner: "EnlacApp", desc: "Pedidos digitales móviles", intact: false },
    { num: 2, title: "Logística Pre-fact.", owner: "EnlacApp", desc: "Validación y despacho previo", intact: false },
    { num: 3, title: `BD ${state.erpName}`, owner: "Tu Sistema Intacto", desc: "Núcleo contable y fiscal protegido", intact: true },
    { num: 4, title: "Dashboards y Reportes", owner: "EnlacApp", desc: "Lectura segura en tiempo real", intact: false },
  ];

  root.innerHTML = `
    <!-- Control de ecosistema con listas desplegables -->
    <div class="control-strip">
      <div class="control-group">
        <label for="arch-erp">Tu sistema administrativo actual</label>
        <select id="arch-erp" class="control-select">
          ${["Saint Enterprise", "Profit Plus", "A2 Softway", "Galac / SQL Propio"]
            .map(
              (erp) =>
                `<option value="${escapeHtml(erp)}" ${
                  state.erpName === erp ? "selected" : ""
                }>${escapeHtml(erp)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="arch-event">Operación a simular en el ecosistema</label>
        <select id="arch-event" class="control-select">
          <option value="1|Pedido móvil desde Catálogo Web">01 · Nuevo pedido desde Catálogo Web</option>
          <option value="2|Validación logística de Pre-facturación">02 · Preparación y pre-facturación</option>
          <option value="3|Consulta segura de existencias al ERP">03 · Consulta de lectura a tu BD actual</option>
          <option value="4|Actualización de Dashboard Gerencial">04 · Generación de Dashboard y Reporte</option>
        </select>
      </div>
      <div class="control-group" style="max-width:140px;">
        <label for="arch-items">Ítems del lote</label>
        <select id="arch-items" class="control-select">
          <option value="10">10 ítems</option>
          <option value="25" selected>25 ítems</option>
          <option value="50">50 ítems</option>
          <option value="120">120 ítems</option>
        </select>
      </div>
      <button type="button" class="btn btn-amber btn-md" id="archRunBtn">
        ▶ Simular tráfico
      </button>
    </div>

    <!-- Lienzo visual de los 4 nodos conectados -->
    <div class="arch-canvas">
      ${stageMeta
        .map((st) => {
          const stat = state.stageStats[st.num];
          return `
          <div class="arch-stage-card ${st.intact ? "is-intact-core" : ""} ${
            state.activePulseStage === st.num ? "is-pulsing" : ""
          }">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;">
              <span class="arch-step">0${st.num}</span>
              <span class="arch-owner">${escapeHtml(st.owner)}</span>
            </div>
            <div>
              <strong style="display:block;font-size:0.96rem;color:#061830;">${escapeHtml(
                st.title
              )}</strong>
              <span style="font-size:0.76rem;color:#64748b;">${escapeHtml(st.desc)}</span>
            </div>
            <div style="padding-top:0.65rem;border-top:1px solid rgba(6,24,48,0.08);">
              <div class="arch-packet-count">${stat.items} ítems</div>
              <div style="font-size:0.75rem;color:#475569;font-weight:700;">
                ${stat.packets} eventos procesados
              </div>
            </div>
          </div>
        `;
        })
        .join("")}
    </div>

    <!-- Evidencia de seguridad fiscal + trazabilidad -->
    <div class="kpi-row-3">
      <div class="stat-tile tile-amber">
        <span class="stat-tile-label">🛡 Sistema Protegido</span>
        <span class="stat-tile-val" style="font-size:1.15rem;">${escapeHtml(state.erpName)}</span>
        <span class="stat-tile-sub">Sigue operando al 100% sin migración</span>
      </div>
      <div class="stat-tile tile-green">
        <span class="stat-tile-label">Alteraciones fiscales</span>
        <span class="stat-tile-val">${state.fiscalWrites}</span>
        <span class="stat-tile-sub">Solo lectura en base de datos oficial</span>
      </div>
      <div class="stat-tile tile-blue">
        <span class="stat-tile-label">Eventos sincronizados</span>
        <span class="stat-tile-val">${state.transactions.length}</span>
        <span class="stat-tile-sub">Trazabilidad completa en memoria</span>
      </div>
    </div>

    <div class="lab-card">
      <div class="lab-card-head">
        <div>
          <h3>Consola de Trazabilidad del Ecosistema</h3>
          <p class="lab-card-sub">Avanza cualquier paquete para ver cómo fluye sin tocar tu facturación fiscal.</p>
        </div>
      </div>
      <div class="table-scroll" style="margin-bottom:1rem;">
        <table class="demo-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Hora</th>
              <th>Evento</th>
              <th>ERP conectado</th>
              <th>Ítems</th>
              <th>Nodo actual</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            ${state.transactions
              .map(
                (tx) => `
              <tr>
                <td class="mono-cell">${escapeHtml(tx.id)}</td>
                <td class="mono-cell">${escapeHtml(tx.time)}</td>
                <td><strong>${escapeHtml(tx.event)}</strong></td>
                <td>${escapeHtml(tx.erp)}</td>
                <td class="mono-cell">${tx.items}</td>
                <td>
                  <span class="status-pill ${
                    tx.stage === 3 ? "status-baja-rotacion" : tx.stage === 4 ? "status-optimo" : "sku-code"
                  }">
                    0${tx.stage} · ${escapeHtml(stageMeta[tx.stage - 1].title)}
                  </span>
                </td>
                <td>
                  <button type="button" class="mini-action-btn is-restock" data-arch-advance="${escapeHtml(
                    tx.id
                  )}">
                    ${tx.stage < 4 ? "Avanzar nodo →" : "Completado ✓"}
                  </button>
                </td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="arch-log-stream">
        <div>[SAFE-READ] Conexión activa con <strong>${escapeHtml(state.erpName)}</strong> · Modo: Solo lectura de BD (0 modificaciones fiscales).</div>
        ${state.transactions
          .slice(0, 4)
          .map(
            (tx) =>
              `<div>[${escapeHtml(tx.time)}] ${escapeHtml(tx.id)} → Nodo 0${tx.stage} (${escapeHtml(
                stageMeta[tx.stage - 1].title
              )}) · ${tx.items} ítems · OK</div>`
          )
          .join("")}
      </div>
    </div>

    <!-- Dashboard Final Alimentos Andinos: Ventas Semana a Semana + Intervalos de Deudas Expandibles -->
    ${(() => {
      const totalWeeklySales = state.weeklySales.reduce((s, w) => s + w.amount, 0);
      const maxWeekSale = Math.max(...state.weeklySales.map((w) => w.amount), 1);
      const totalDebt = state.debtBuckets.reduce((s, b) => s + b.total, 0);
      return `
      <div class="command-split">
        <!-- Ventas Semana a Semana -->
        <div class="lab-card" style="display:grid;gap:1rem;align-content:start;">
          <div class="lab-card-head" style="margin-bottom:0;">
            <div>
              <h3>📈 Dashboard Alimentos Andinos · Ventas Semana a Semana</h3>
              <p class="lab-card-sub">Lectura automática desde ${escapeHtml(state.erpName)} · Total del mes: <strong>${formatMoney(totalWeeklySales)}</strong></p>
            </div>
            <span class="live-chip">+14.8% mensual</span>
          </div>

          <div class="bar-chart-list">
            ${state.weeklySales
              .map((w, idx) => {
                const pct = Math.round((w.amount / maxWeekSale) * 100);
                const barBg =
                  idx === state.weeklySales.length - 1
                    ? "linear-gradient(90deg,#f59e0b,#d97706)"
                    : "linear-gradient(90deg,#0056B3,#00B4D8)";
                return `
                  <div>
                    <div class="hbar-top">
                      <span><strong>${escapeHtml(w.label)}</strong> · <span style="font-size:0.76rem;color:${
                        w.delta.startsWith("-") ? "#dc2626" : "#059669"
                      };font-weight:700;">${escapeHtml(w.delta)}</span></span>
                      <span class="mono-cell">${formatMoney(w.amount)}</span>
                    </div>
                    <div class="hbar-track">
                      <div class="hbar-fill" style="width:${pct}%;background:${barBg};"></div>
                    </div>
                  </div>
                `;
              })
              .join("")}
          </div>

          <div class="kpi-row-3 mini-kpi-row">
            <div class="stat-tile tile-blue" style="padding:0.7rem;">
              <span class="stat-tile-label">Total mes</span>
              <span class="stat-tile-val" style="font-size:1.05rem;">${formatMoney(totalWeeklySales)}</span>
            </div>
            <div class="stat-tile tile-cyan" style="padding:0.7rem;">
              <span class="stat-tile-label">Prom. semanal</span>
              <span class="stat-tile-val" style="font-size:1.05rem;">${formatMoney(totalWeeklySales / state.weeklySales.length)}</span>
            </div>
            <div class="stat-tile tile-amber" style="padding:0.7rem;">
              <span class="stat-tile-label">Cartera CxC</span>
              <span class="stat-tile-val" style="font-size:1.05rem;">${formatMoney(totalDebt)}</span>
            </div>
          </div>
        </div>

        <!-- Intervalos de Deudas con Detalles Expandibles -->
        <div class="lab-card" style="display:grid;gap:0.85rem;align-content:start;">
          <div class="lab-card-head" style="margin-bottom:0;">
            <div>
              <h3>⏱ Antigüedad de Deudas por Intervalo (Detalles Expandibles)</h3>
              <p class="lab-card-sub">Haz clic en cualquier intervalo (0–15, 15–20 o 20+ días) para desplegar clientes, facturas y saldos.</p>
            </div>
          </div>

          <div style="display:grid;gap:0.7rem;">
            ${state.debtBuckets
              .map((bucket) => {
                const isOpen = !!state.expandedDebtBuckets[bucket.id];
                const pillClass =
                  bucket.tone === "optimo"
                    ? "status-optimo"
                    : bucket.tone === "alerta"
                    ? "status-baja-rotacion"
                    : "status-critico";
                const borderColor =
                  bucket.tone === "optimo" ? "#10b981" : bucket.tone === "alerta" ? "#f59e0b" : "#dc2626";
                return `
                <div style="border:1.5px solid rgba(6,24,48,0.12);border-left:5px solid ${borderColor};border-radius:14px;overflow:hidden;background:#ffffff;">
                  <button
                    type="button"
                    class="debt-bucket-toggle"
                    data-arch-bucket="${escapeHtml(bucket.id)}"
                    aria-expanded="${isOpen ? "true" : "false"}"
                    style="width:100%;border:0;background:${isOpen ? "#f8fbff" : "#ffffff"};padding:0.8rem 0.95rem;display:flex;justify-content:space-between;align-items:center;gap:0.7rem;cursor:pointer;text-align:left;"
                  >
                    <div style="display:flex;align-items:center;gap:0.55rem;flex-wrap:wrap;">
                      <span style="font-weight:900;color:#0056b3;">${isOpen ? "▾" : "▸"}</span>
                      <strong style="font-size:0.92rem;color:#061830;">${escapeHtml(bucket.label)}</strong>
                      <span class="status-pill ${pillClass}">${bucket.items.length} cuenta(s)</span>
                    </div>
                    <strong class="mono-cell" style="font-size:0.98rem;color:#061830;">Saldo: ${formatMoney(bucket.total)}</strong>
                  </button>
                  ${
                    isOpen
                      ? `
                    <div class="table-scroll" style="border-top:1px solid rgba(6,24,48,0.08);padding:0.5rem 0.75rem 0.75rem;">
                      <table class="demo-table">
                        <thead>
                          <tr><th>Cliente</th><th>Factura</th><th>Días</th><th>Facturado</th><th>Abonado</th><th>Saldo</th></tr>
                        </thead>
                        <tbody>
                          ${bucket.items
                            .map(
                              (item) => `
                            <tr>
                              <td><strong>${escapeHtml(item.client)}</strong></td>
                              <td class="mono-cell">${escapeHtml(item.doc)}</td>
                              <td class="mono-cell">${item.days} d</td>
                              <td class="mono-cell">${formatMoney(item.billed)}</td>
                              <td class="mono-cell" style="color:#059669;">${formatMoney(item.paid)}</td>
                              <td class="mono-cell"><strong>${formatMoney(item.balance)}</strong></td>
                            </tr>
                          `
                            )
                            .join("")}
                        </tbody>
                      </table>
                    </div>
                  `
                      : ""
                  }
                </div>
              `;
              })
              .join("")}
          </div>
        </div>
      </div>
      `;
    })()}
  `;

  root.querySelectorAll("[data-arch-bucket]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.archBucket;
      state.expandedDebtBuckets[id] = !state.expandedDebtBuckets[id];
      renderArchitectureSystem(branch, root);
    });
  });

  document.getElementById("arch-erp")?.addEventListener("change", (e) => {
    state.erpName = e.target.value;
    showToast(`Ecosistema configurado alrededor de ${state.erpName} (sin migración).`);
    renderArchitectureSystem(branch, root);
  });

  document.getElementById("archRunBtn")?.addEventListener("click", () => {
    const [stageStr, eventLabel] = document.getElementById("arch-event").value.split("|");
    const stage = Number(stageStr) || 1;
    const items = Number(document.getElementById("arch-items").value) || 25;
    state.activePulseStage = stage;
    state.stageStats[stage].packets += 1;
    state.stageStats[stage].items += items;
    state.transactions.unshift({
      id: `TX-${Math.floor(710 + Math.random() * 280)}`,
      time: nowTime(),
      event: eventLabel,
      items,
      stage,
      erp: state.erpName,
    });
    showToast(`Evento ejecutado en Nodo 0${stage} (${items} ítems). Núcleo ${state.erpName} intacto.`);
    renderArchitectureSystem(branch, root);
  });

  root.querySelectorAll("[data-arch-advance]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tx = state.transactions.find((t) => t.id === btn.dataset.archAdvance);
      if (!tx || tx.stage >= 4) return;
      tx.stage += 1;
      state.activePulseStage = tx.stage;
      state.stageStats[tx.stage].packets += 1;
      state.stageStats[tx.stage].items += tx.items;
      showToast(`${tx.id} avanzó al Nodo 0${tx.stage}.`);
      renderArchitectureSystem(branch, root);
    });
  });
}

/* ==================== SYSTEM 5: WAREHOUSE SHELF & DEMAND PROJECTION ==================== */
function evalWarehouseItem(item, multiplier, days) {
  const effectiveDaily = item.dailySales * multiplier;
  const projectedStock = Math.max(0, Math.round(item.stock - effectiveDaily * days));
  const daysLeft = effectiveDaily > 0 ? item.stock / effectiveDaily : 999;
  const maxLevel = item.maxStock || item.minStock * 2;
  const reorderPt = item.reorderPoint || Math.round(item.minStock * 1.35);

  let status = "optimo";
  let reorderQty = 0;
  if (item.stock <= reorderPt || projectedStock < item.minStock * 0.5) {
    status = "critico";
    reorderQty = Math.max(5, Math.ceil(maxLevel - item.stock));
  } else if (effectiveDaily <= 0.35 && item.stock >= item.minStock * 2) {
    status = "baja-rotacion";
    reorderQty = 0;
  }
  const daysAfterRestock =
    effectiveDaily > 0 ? (item.stock + reorderQty) / effectiveDaily : 999;
  return {
    effectiveDaily,
    projectedStock,
    daysLeft,
    daysAfterRestock,
    maxLevel,
    reorderPt,
    status,
    reorderQty,
  };
}

function renderWarehouseSystem(branch, root) {
  const state = getState(branch.id);
  const suppliers = [
    "Todos",
    ...Array.from(new Set(state.items.map((i) => i.supplier))),
  ];

  const allEvaluated = state.items.map((item) => ({
    ...item,
    calc: evalWarehouseItem(item, state.scenarioMultiplier, state.projectionDays),
  }));

  const evaluated = allEvaluated.filter(
    (item) =>
      (state.supplierFilter === "Todos" || item.supplier === state.supplierFilter) &&
      (state.stockFilter === "todos" || item.calc.status === state.stockFilter)
  );

  const criticalAll = allEvaluated.filter(
    (i) =>
      i.calc.status === "critico" &&
      (state.supplierFilter === "Todos" || i.supplier === state.supplierFilter)
  );
  const slow = evaluated.filter((i) => i.calc.status === "baja-rotacion");
  const optimal = evaluated.filter((i) => i.calc.status === "optimo");

  const purchaseTotalUsd = criticalAll.reduce(
    (s, i) => s + i.calc.reorderQty * i.unitCost,
    0
  );
  const frozenCapitalUsd = slow.reduce((s, i) => s + i.stock * i.unitCost, 0);

  // Agrupar sugerencias de pedido por proveedor
  const supplierSuggestionsMap = new Map();
  criticalAll.forEach((item) => {
    if (!supplierSuggestionsMap.has(item.supplier)) {
      supplierSuggestionsMap.set(item.supplier, {
        supplier: item.supplier,
        items: [],
        totalUnits: 0,
        totalUsd: 0,
      });
    }
    const bucket = supplierSuggestionsMap.get(item.supplier);
    bucket.items.push(item);
    bucket.totalUnits += item.calc.reorderQty;
    bucket.totalUsd += item.calc.reorderQty * item.unitCost;
  });
  const supplierSuggestions = Array.from(supplierSuggestionsMap.values());

  const statusLabels = {
    critico: "🔴 Bajo stock",
    "baja-rotacion": "🟡 Baja rotación",
    optimo: "🟢 Nivel óptimo",
  };

  root.innerHTML = `
    <!-- Filtros de Productos Bajo Stock, Proveedor y Predicción de Consumo -->
    <div class="control-strip">
      <div class="control-group">
        <label for="wh-stock-filter">Filtro de stock (Sugerencia)</label>
        <select id="wh-stock-filter" class="control-select">
          <option value="todos" ${state.stockFilter === "todos" ? "selected" : ""}>Todos los productos (${allEvaluated.length})</option>
          <option value="critico" ${state.stockFilter === "critico" ? "selected" : ""}>🔴 Solo bajo stock · Sugerir pedido (${allEvaluated.filter((i) => i.calc.status === "critico").length})</option>
          <option value="optimo" ${state.stockFilter === "optimo" ? "selected" : ""}>🟢 Nivel óptimo</option>
          <option value="baja-rotacion" ${state.stockFilter === "baja-rotacion" ? "selected" : ""}>🟡 Baja rotación (Frenar compra)</option>
        </select>
      </div>
      <div class="control-group">
        <label for="wh-supplier">Filtrar por proveedor</label>
        <select id="wh-supplier" class="control-select">
          ${suppliers
            .map(
              (sup) =>
                `<option value="${escapeHtml(sup)}" ${
                  state.supplierFilter === sup ? "selected" : ""
                }>${escapeHtml(sup === "Todos" ? "Todos los proveedores" : sup)}</option>`
            )
            .join("")}
        </select>
      </div>
      <div class="control-group">
        <label for="wh-scenario">Escenario predicción consumo</label>
        <select id="wh-scenario" class="control-select">
          <option value="0.5" ${state.scenarioMultiplier === 0.5 ? "selected" : ""}>Demanda baja (0.5x)</option>
          <option value="1" ${state.scenarioMultiplier === 1 ? "selected" : ""}>Demanda normal (1.0x)</option>
          <option value="1.5" ${state.scenarioMultiplier === 1.5 ? "selected" : ""}>Pico de demanda (+50%)</option>
          <option value="2" ${state.scenarioMultiplier === 2 ? "selected" : ""}>Alta temporada (+100%)</option>
        </select>
      </div>
      <div class="control-group control-group-range">
        <label for="wh-days">Horizonte predicción: <strong style="color:#0056b3;">${state.projectionDays} días</strong></label>
        <input id="wh-days" type="range" min="1" max="30" value="${state.projectionDays}" class="range-slider" />
      </div>
    </div>

    <div class="kpi-row-4">
      <div class="stat-tile tile-red">
        <span class="stat-tile-label">🔴 Productos bajo stock</span>
        <span class="stat-tile-val">${criticalAll.length} SKUs</span>
        <span class="stat-tile-sub">${supplierSuggestions.length} proveedor(es) sugerido(s)</span>
      </div>
      <div class="stat-tile tile-blue">
        <span class="stat-tile-label">🛒 Sugerencia de pedido</span>
        <span class="stat-tile-val">${formatMoney(purchaseTotalUsd)}</span>
        <span class="stat-tile-sub">Para alcanzar nivel máximo</span>
      </div>
      <div class="stat-tile tile-amber">
        <span class="stat-tile-label">Capital estancado</span>
        <span class="stat-tile-val">${formatMoney(frozenCapitalUsd)}</span>
        <span class="stat-tile-sub">${slow.length} SKU(s) baja rotación</span>
      </div>
      <div class="stat-tile tile-green">
        <span class="stat-tile-label">SKUs en nivel óptimo</span>
        <span class="stat-tile-val">${optimal.length}</span>
        <span class="stat-tile-sub">Cobertura superior al punto reorden</span>
      </div>
    </div>

    <!-- Sugerencia de Pedido Agrupada por Proveedor -->
    <div class="lab-card" style="display:grid;gap:0.9rem;">
      <div class="lab-card-head" style="margin-bottom:0;">
        <div>
          <h3>🏭 Sugerencia de Pedido por Proveedor (Productos Bajo Stock)</h3>
          <p class="lab-card-sub">
            Agrupación automática de los productos por debajo de su nivel de reposición con predicción de consumo.
          </p>
        </div>
        <button type="button" class="mini-action-btn" id="whQuickLowBtn">
          ${state.stockFilter === "critico" ? "Ver todos los SKUs" : "🔎 Filtrar solo bajo stock"}
        </button>
      </div>

      ${
        supplierSuggestions.length
          ? `
        <div class="supplier-cards-grid">
          ${supplierSuggestions
            .map(
              (group) => `
            <div style="padding:0.9rem 1rem;border-radius:14px;border:1.5px solid rgba(0,86,179,0.2);background:#f8fbff;display:grid;gap:0.65rem;align-content:space-between;">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.5rem;">
                <div>
                  <span style="font-size:0.7rem;font-weight:800;text-transform:uppercase;color:#0056b3;">Proveedor sugerido</span>
                  <strong style="display:block;font-size:0.96rem;color:#061830;">${escapeHtml(group.supplier)}</strong>
                </div>
                <span class="status-pill status-critico">${group.items.length} SKU(s)</span>
              </div>

              <div style="display:grid;gap:0.35rem;font-size:0.79rem;">
                ${group.items
                  .map(
                    (it) => `
                  <div style="display:flex;justify-content:space-between;gap:0.4rem;padding:0.4rem 0.55rem;border-radius:8px;background:#ffffff;border:1px solid rgba(6,24,48,0.08);">
                    <span><strong>${escapeHtml(it.sku)}</strong> · ${escapeHtml(it.name)} <em style="color:#dc2626;">(${it.calc.daysLeft.toFixed(1)}d)</em></span>
                    <strong class="mono-cell" style="color:#0056b3;white-space:nowrap;">+${it.calc.reorderQty} u.</strong>
                  </div>
                `
                  )
                  .join("")}
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding-top:0.3rem;border-top:1px solid rgba(6,24,48,0.08);">
                <span style="font-size:0.78rem;color:#475569;">Total (+${group.totalUnits} u.)</span>
                <strong class="mono-cell" style="font-size:1rem;color:#061830;">${formatMoney(group.totalUsd)}</strong>
              </div>

              <div style="display:flex;gap:0.45rem;flex-wrap:wrap;">
                <button type="button" class="mini-action-btn is-restock" style="flex:1;" data-wh-restock-sup="${escapeHtml(group.supplier)}">
                  ✓ Simular reposición (+${group.totalUnits} u.)
                </button>
                <a
                  href="${buildWhatsAppUrl(
                    `Sugerencia de Pedido FerroTech — Proveedor: ${group.supplier}\n${group.items
                      .map((c) => `• ${c.sku} ${c.name}: pedir +${c.calc.reorderQty} u. (cobertura actual ${c.calc.daysLeft.toFixed(1)} días)`)
                      .join("\n")}\nTotal estimado: ${formatMoney(group.totalUsd)}`
                  )}"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="mini-action-btn"
                >
                  Enviar ↗
                </a>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `
          : `<div style="padding:1rem;border-radius:12px;background:#ecfdf5;color:#065f46;font-weight:700;font-size:0.86rem;">✓ No hay productos bajo stock para el proveedor seleccionado. Todos los niveles de reposición están cubiertos.</div>`
      }
    </div>

    <!-- Matriz Visual de Niveles de Reposición y Predicción de Días de Consumo -->
    <div class="warehouse-grid">
      ${
        evaluated.length
          ? evaluated
              .map((item) => {
                const barPct = Math.min(100, Math.round((item.stock / Math.max(item.calc.maxLevel, 1)) * 100));
                const daysText = item.calc.daysLeft > 99 ? "+99 días" : `${item.calc.daysLeft.toFixed(1)} días`;
                return `
          <div class="sku-tile is-${escapeHtml(item.calc.status)}">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:0.4rem;">
              <div>
                <span class="sku-code">${escapeHtml(item.sku)} · ${escapeHtml(item.supplier)}</span>
                <div style="font-weight:800;font-size:0.9rem;color:#061830;margin-top:0.35rem;">
                  ${escapeHtml(item.name)}
                </div>
              </div>
              <span class="status-pill status-${escapeHtml(item.calc.status)}">
                ${statusLabels[item.calc.status]}
              </span>
            </div>

            <!-- Niveles de Reposición -->
            <div style="display:grid;gap:0.3rem;">
              <div class="hbar-top">
                <span>Actual: <strong>${item.stock} u.</strong></span>
                <span style="font-size:0.74rem;color:#475569;">Mín: ${item.minStock} · Reorden: ${item.calc.reorderPt} · Máx: <strong>${item.calc.maxLevel}</strong></span>
              </div>
              <div class="hbar-track">
                <div class="hbar-fill fill-${escapeHtml(item.calc.status)}" style="width:${barPct}%;"></div>
              </div>
            </div>

            <!-- Predicción de Días de Consumo -->
            <div style="padding:0.55rem 0.65rem;border-radius:10px;background:${
              item.calc.daysLeft <= 5 ? "#fef2f2" : "#f8fafc"
            };border:1px solid ${
                  item.calc.daysLeft <= 5 ? "#fecaca" : "rgba(6,24,48,0.08)"
                };display:grid;gap:0.2rem;font-size:0.76rem;">
              <div style="display:flex;justify-content:space-between;">
                <span style="color:#475569;">⏱ Predicción días de consumo:</span>
                <strong class="mono-cell" style="color:${
                  item.calc.daysLeft <= 5 ? "#dc2626" : "#059669"
                };">${daysText}</strong>
              </div>
              <div style="display:flex;justify-content:space-between;color:#64748b;font-size:0.72rem;">
                <span>Consumo proyectado: ${item.calc.effectiveDaily.toFixed(1)} u./día</span>
                <span>En ${state.projectionDays}d: <strong>${item.calc.projectedStock} u.</strong></span>
              </div>
            </div>

            <div style="font-size:0.77rem;color:#475569;display:flex;justify-content:space-between;align-items:center;">
              <span>Sugerencia pedido:</span>
              <span>${
                item.calc.reorderQty > 0
                  ? `<strong style="color:#dc2626;">Pedir +${item.calc.reorderQty} u. (${formatMoney(
                      item.calc.reorderQty * item.unitCost
                    )})</strong>`
                  : "<strong style='color:#059669;'>Sin compra requerida</strong>"
              }</span>
            </div>

            <div style="display:flex;gap:0.45rem;">
              <button type="button" class="mini-action-btn" style="flex:1;" data-wh-sell="${escapeHtml(
                item.sku
              )}">−5 consumo</button>
              <button type="button" class="mini-action-btn is-restock" style="flex:1;" data-wh-restock="${escapeHtml(
                item.sku
              )}">+ Reponer a Máx</button>
            </div>
          </div>
        `;
              })
              .join("")
          : `<div class="lab-card" style="grid-column:1/-1;text-align:center;color:#64748b;">No hay productos que coincidan con el filtro de stock y proveedor actual.</div>`
      }
    </div>
  `;

  document.getElementById("wh-stock-filter")?.addEventListener("change", (e) => {
    state.stockFilter = e.target.value;
    renderWarehouseSystem(branch, root);
  });

  document.getElementById("wh-supplier")?.addEventListener("change", (e) => {
    state.supplierFilter = e.target.value;
    renderWarehouseSystem(branch, root);
  });

  document.getElementById("whQuickLowBtn")?.addEventListener("click", () => {
    state.stockFilter = state.stockFilter === "critico" ? "todos" : "critico";
    renderWarehouseSystem(branch, root);
  });

  document.getElementById("wh-scenario")?.addEventListener("change", (e) => {
    state.scenarioMultiplier = Number(e.target.value) || 1;
    renderWarehouseSystem(branch, root);
  });

  document.getElementById("wh-days")?.addEventListener("input", (e) => {
    state.projectionDays = Number(e.target.value) || 10;
    renderWarehouseSystem(branch, root);
  });

  root.querySelectorAll("[data-wh-restock-sup]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const sup = btn.dataset.whRestockSup;
      let totalAdded = 0;
      state.items
        .filter((i) => i.supplier === sup)
        .forEach((item) => {
          const ev = evalWarehouseItem(item, state.scenarioMultiplier, state.projectionDays);
          if (ev.reorderQty > 0) {
            item.stock += ev.reorderQty;
            totalAdded += ev.reorderQty;
          }
        });
      showToast(`Reposición simulada para ${sup}: +${totalAdded} u. llevadas a nivel óptimo.`);
      renderWarehouseSystem(branch, root);
    });
  });

  root.querySelectorAll("[data-wh-sell]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.items.find((i) => i.sku === btn.dataset.whSell);
      if (!item) return;
      item.stock = Math.max(0, item.stock - 5);
      renderWarehouseSystem(branch, root);
    });
  });

  root.querySelectorAll("[data-wh-restock]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = state.items.find((i) => i.sku === btn.dataset.whRestock);
      if (!item) return;
      const ev = evalWarehouseItem(item, state.scenarioMultiplier, state.projectionDays);
      const add = ev.reorderQty > 0 ? ev.reorderQty : 15;
      item.stock += add;
      showToast(`Reposición simulada: +${add} u. en ${item.sku} (${item.supplier}).`);
      renderWarehouseSystem(branch, root);
    });
  });
}

/* ==================== Dispatcher & Bootstrap ==================== */
function renderActiveSystem() {
  const branch = sortedBranches.find((b) => b.id === activeBranchId) || sortedBranches[0];
  const root = document.getElementById("demoStageRoot");
  if (!root) return;

  const select = document.getElementById("demoSystemSelect");
  if (select && select.value !== branch.id) select.value = branch.id;
  syncCustomSystemDropdown(branch);

  renderBanner(branch);

  switch (branch.simulatorType) {
    case "catalog":
      renderRetailSystem(branch, root);
      break;
    case "excel-transform":
      renderLogisticsSystem(branch, root);
      break;
    case "analytics":
      renderAuditSystem(branch, root);
      break;
    case "architecture":
      renderArchitectureSystem(branch, root);
      break;
    case "inventory":
      renderWarehouseSystem(branch, root);
      break;
  }
}

document.getElementById("btnResetDemo")?.addEventListener("click", () => {
  memoryStore[activeBranchId] = createSeedState(activeBranchId);
  showToast("Datos ficticios reiniciados en memoria.");
  renderActiveSystem();
});

function initMobileDrawer() {
  const btn = document.getElementById("mobileMenuToggle");
  const drawer = document.getElementById("mobileDrawer");
  if (!btn || !drawer) return;

  btn.addEventListener("click", () => {
    const willOpen = drawer.hidden;
    drawer.hidden = !willOpen;
    btn.setAttribute("aria-expanded", String(willOpen));
    btn.textContent = willOpen ? "✕" : "☰";
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.hidden = true;
      btn.setAttribute("aria-expanded", "false");
      btn.textContent = "☰";
    });
  });
}

function hydrateMobileTableLabels(container) {
  if (!container) return;
  container.querySelectorAll("table.demo-table").forEach((table) => {
    const headers = Array.from(table.querySelectorAll("thead th")).map((th) =>
      th.textContent.trim()
    );
    if (!headers.length) return;
    table.querySelectorAll("tbody tr").forEach((row) => {
      Array.from(row.children).forEach((cell, idx) => {
        if (cell.tagName !== "TD" || cell.hasAttribute("colspan")) return;
        const label = headers[idx] || "";
        if (label && cell.getAttribute("data-label") !== label) {
          cell.setAttribute("data-label", label);
        }
      });
    });
  });
}

function initTableLabelObserver() {
  const root = document.getElementById("demoStageRoot");
  if (!root || typeof MutationObserver === "undefined") return;
  const observer = new MutationObserver(() => {
    hydrateMobileTableLabels(root);
  });
  observer.observe(root, { childList: true, subtree: true });
}

applySiteConfig();
initMobileDrawer();
initTableLabelObserver();
populateSystemDropdown();
renderActiveSystem();
hydrateMobileTableLabels(document.getElementById("demoStageRoot"));
