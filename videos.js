import { SITE_CONFIG, AUTOMATION_BRANCHES } from "./data/branches.js";

const sortedBranches = [...AUTOMATION_BRANCHES].sort((a, b) => a.order - b.order);

/* Real studio-generated perfume photography for JD Parfum catalog video */
const PERFUME_ART = {
  nocturno: `<img src="./assets/perfume-nocturno.jpg" alt="Aroma Nocturno EDP 100ml" />`,
  floral: `<img src="./assets/perfume-floral.jpg" alt="Brisa Floral Intense 100ml" />`,
};

const VIDEO_CATALOG = [
  {
    id: "catalogo-web",
    order: 1,
    company: "JD Parfum",
    title: "Catálogo con Fotos y Bandeja de Pedidos Pendientes",
    rubro: "Perfumería Retail",
    phases: [
      { label: "Fase 1 · Catálogo con fotos", startStep: 0, endStep: 1 },
      { label: "Fase 2 · Carrito y datos", startStep: 2, endStep: 3 },
      { label: "Fase 3 · Bandeja y envío", startStep: 4, endStep: 6 },
    ],
    summary:
      "Proceso real paso a paso: el cliente navega fotos de perfumes, arma su carrito y confirma; el pedido entra a una bandeja de pendientes por enviar desde donde el vendedor contacta al cliente para coordinar los datos de envío.",
    steps: [
      {
        caption: "Paso 1/7 · El cliente entra desde Instagram y explora el catálogo visual con fotos, precios y stock real.",
        target: "perf-1",
        state: {
          q1: 0, q2: 0, s1: 14, s2: 9,
          typedName: "", typedAddr: "", typingField: null,
          inInbox: false, contacted: false, dispatched: false, entries: 35, exits: 12, highlight: "perf-1",
        },
      },
      {
        caption: 'Paso 2/7 · Pulsa "+ Agregar" en Aroma Nocturno (×2) y Brisa Floral (×1) — el carrito calcula $122.50.',
        target: "perf-2",
        state: {
          q1: 2, q2: 1, s1: 14, s2: 9,
          typedName: "", typedAddr: "", typingField: null,
          inInbox: false, contacted: false, dispatched: false, entries: 35, exits: 12, highlight: "perf-2",
        },
      },
      {
        caption: 'Paso 3/7 · En el carrito escribe su nombre letra por letra: "Valentina Torres".',
        target: "inp-name",
        state: {
          q1: 2, q2: 1, s1: 14, s2: 9,
          typedName: "Valentina Torres", typedAddr: "", typingField: "name",
          inInbox: false, contacted: false, dispatched: false, entries: 35, exits: 12, highlight: "inp-name",
        },
      },
      {
        caption: 'Paso 4/7 · Ingresa su teléfono y zona: "0414-8203319 · Av. Lara" y pulsa "Confirmar pedido".',
        target: "inp-addr",
        state: {
          q1: 2, q2: 1, s1: 14, s2: 9,
          typedName: "Valentina Torres", typedAddr: "0414-8203319 · Av. Lara", typingField: "addr",
          inInbox: false, contacted: false, dispatched: false, entries: 35, exits: 12, highlight: "inp-addr",
        },
      },
      {
        caption: "Paso 5/7 · El pedido llega a la Bandeja de Pedidos Pendientes por Enviar (#PED-4821) con toda la selección del cliente.",
        target: "inbox-card",
        state: {
          q1: 2, q2: 1, s1: 14, s2: 9,
          typedName: "Valentina Torres", typedAddr: "0414-8203319 · Av. Lara", typingField: null,
          inInbox: true, contacted: false, dispatched: false, entries: 35, exits: 12, highlight: "inbox-card",
        },
      },
      {
        caption: 'Paso 6/7 · Desde la bandeja, el vendedor pulsa "Contactar cliente" para enviarle los datos de envío y emite la salida.',
        target: "inbox-contact",
        state: {
          q1: 2, q2: 1, s1: 12, s2: 8,
          typedName: "Valentina Torres", typedAddr: "0414-8203319 · Av. Lara", typingField: null,
          inInbox: true, contacted: true, dispatched: true, entries: 35, exits: 15, highlight: "inbox-contact",
        },
      },
      {
        caption: "Paso 7/7 · Resultado final: pedido gestionado desde la bandeja, stock descontado y gráfico Entrada vs. Salida al día.",
        target: "ret-chart",
        state: {
          q1: 2, q2: 1, s1: 12, s2: 8,
          typedName: "Valentina Torres", typedAddr: "0414-8203319 · Av. Lara", typingField: null,
          inInbox: true, contacted: true, dispatched: true, entries: 35, exits: 15, highlight: "ret-chart",
        },
      },
    ],
    render(s) {
      const totalQty = s.q1 + s.q2;
      const totalUsd = s.q1 * 42 + s.q2 * 38.5;
      return `
        <div class="v-retail-scene">
          <!-- Teléfono del cliente: Catálogo visual con fotos + carrito -->
          <div class="v-phone-mock">
            <div class="v-phone-head">
              <span>JD Parfum · Catálogo</span>
              <span class="v-pill v-pill-amber">🛒 ${totalQty} · $${totalUsd.toFixed(2)}</span>
            </div>

            <div class="v-phone-grid">
              <div class="v-perfume-card ${s.highlight === "perf-1" ? "v-focus" : ""}" data-v-target="perf-1">
                <div class="v-perfume-img">${PERFUME_ART.nocturno}</div>
                <div class="v-perfume-name">Aroma Nocturno EDP</div>
                <div style="font-size:10px;color:#64748b;">Stock: <strong>${s.s1} u.</strong></div>
                <div class="v-perfume-foot">
                  <span>$42.00</span>
                  <span class="v-mini-add">${s.q1 ? `✓ ${s.q1} en carrito` : "+ Agregar"}</span>
                </div>
              </div>

              <div class="v-perfume-card ${s.highlight === "perf-2" ? "v-focus" : ""}" data-v-target="perf-2">
                <div class="v-perfume-img">${PERFUME_ART.floral}</div>
                <div class="v-perfume-name">Brisa Floral Intense</div>
                <div style="font-size:10px;color:#64748b;">Stock: <strong>${s.s2} u.</strong></div>
                <div class="v-perfume-foot">
                  <span>$38.50</span>
                  <span class="v-mini-add">${s.q2 ? `✓ ${s.q2} en carrito` : "+ Agregar"}</span>
                </div>
              </div>
            </div>

            <div class="v-phone-checkout">
              <div class="v-field-row">
                <label>Nombre del cliente</label>
                <div class="v-fake-input ${s.highlight === "inp-name" ? "v-focus" : ""}" data-v-target="inp-name">
                  <span ${s.typingField === "name" ? `data-typewriter="${s.typedName}"` : ""}>${
                    s.typingField === "name" ? "" : s.typedName || "Escribe tu nombre…"
                  }</span>
                </div>
              </div>
              <div class="v-field-row">
                <label>Teléfono y zona de entrega</label>
                <div class="v-fake-input ${s.highlight === "inp-addr" ? "v-focus" : ""}" data-v-target="inp-addr">
                  <span ${s.typingField === "addr" ? `data-typewriter="${s.typedAddr}"` : ""}>${
                    s.typingField === "addr" ? "" : s.typedAddr || "Teléfono y dirección…"
                  }</span>
                </div>
              </div>
              <button type="button" class="v-fake-btn is-amber">
                ✓ Confirmar pedido ($${totalUsd.toFixed(2)})
              </button>
            </div>
          </div>

          <!-- Derecha: Bandeja de Pedidos Pendientes por Enviar + Gráfico Entrada/Salida -->
          <div class="v-wa-panel">
            <div class="v-card" style="flex:1;display:flex;flex-direction:column;gap:8px;padding:11px;">
              <div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:7px;border-bottom:1px solid rgba(6,24,48,0.08);">
                <div>
                  <span class="v-label" style="margin:0;">📥 Bandeja de Pedidos Pendientes por Enviar</span>
                  <div style="font-size:10.5px;color:#64748b;">Panel interno de gestión · JD Parfum</div>
                </div>
                <span class="v-pill ${s.dispatched ? "v-pill-green" : s.inInbox ? "v-pill-amber" : "v-pill-blue"}">
                  ${s.dispatched ? "✓ Enviado" : s.inInbox ? "1 pendiente" : "0 nuevos"}
                </span>
              </div>

              ${
                s.inInbox
                  ? `
                <div class="v-card ${s.highlight === "inbox-card" ? "v-focus" : ""}" data-v-target="inbox-card" style="background:#f8fbff;padding:9px;display:grid;gap:6px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <strong style="font-size:12px;color:#061830;">#PED-4821 · Valentina Torres</strong>
                    <span class="v-pill ${s.dispatched ? "v-pill-green" : "v-pill-amber"}">
                      ${s.dispatched ? "Datos de envío enviados ✓" : "Pendiente por enviar"}
                    </span>
                  </div>
                  <div style="font-size:11px;color:#334155;line-height:1.4;">
                    📞 <strong>0414-8203319</strong> · Av. Lara<br/>
                    • 2× Aroma Nocturno EDP ($84.00)<br/>
                    • 1× Brisa Floral Intense ($38.50)<br/>
                    <strong>Total pedido: $122.50</strong>
                  </div>
                  <button type="button" class="v-fake-btn ${s.highlight === "inbox-contact" ? "v-focus" : ""}" data-v-target="inbox-contact">
                    ${
                      s.contacted
                        ? "✓ Cliente contactado · Datos de envío enviados"
                        : "💬 Contactar cliente y enviar datos de envío"
                    }
                  </button>
                  ${
                    s.dispatched
                      ? `<div class="v-toast-banner">✓ Salida SAL-4821 emitida · Stock actualizado</div>`
                      : ""
                  }
                </div>
              `
                  : `<div style="margin:auto;text-align:center;color:#64748b;font-size:12px;padding:18px;">Esperando nuevo pedido desde el catálogo móvil…</div>`
              }
            </div>

            <div class="v-card ${s.highlight === "ret-chart" ? "v-focus" : ""}" data-v-target="ret-chart" style="padding:9px 11px;">
              <span class="v-label">📊 Movimientos de Inventario (Entrada vs. Salida)</span>
              <div class="v-grid-2" style="margin-top:4px;">
                <div class="v-bar-row">
                  <div style="display:flex;justify-content:space-between;"><span>Entradas</span><strong style="color:#059669;">+${s.entries} u.</strong></div>
                  <div class="v-bar-track"><div class="v-bar-fill" style="width:${Math.round((s.entries / 40) * 100)}%;background:#059669;"></div></div>
                </div>
                <div class="v-bar-row">
                  <div style="display:flex;justify-content:space-between;"><span>Salidas</span><strong style="color:#d97706;">−${s.exits} u.</strong></div>
                  <div class="v-bar-track"><div class="v-bar-fill" style="width:${Math.round((s.exits / 40) * 100)}%;background:#f59e0b;"></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: "excel-a-sistema",
    order: 2,
    company: "DistriPartes Express",
    title: "Formulario de Ingreso de Data, Histórico Filtrable, Dashboard y Reportes",
    rubro: "Repuestos Automotrices",
    phases: [
      { label: "1. Ingreso de data", startStep: 0, endStep: 1 },
      { label: "2. Cambio estatus", startStep: 2, endStep: 3 },
      { label: "3. Histórico y orden", startStep: 4, endStep: 5 },
      { label: "4. Dashboard y reporte", startStep: 6, endStep: 7 },
    ],
    summary:
      "Formulario estructurado de ingreso de data que alimenta automáticamente una tabla histórica filtrable por estatus y ordenable (mayor a menor, menor a mayor, fecha última a primera), generando dashboard y reportes informativos al instante.",
    steps: [
      {
        caption: "Paso 1/8 · Formulario de ingreso de data: el operador registra Fecha, Cliente, Producto, Cantidad y Chofer con validación automática.",
        target: "dp-form",
        state: {
          scene: "form", client: "AutoRepuestos Lara C.A.", typingClient: true,
          product: "Batería 12V Reforzada", qty: 30, amount: "$2,850", driver: "Carlos Méndez",
          status: "despacho", saved: false, highlight: "dp-form",
        },
      },
      {
        caption: 'Paso 2/8 · Se guarda el registro #REG-406 ("AutoRepuestos Lara · 30 u. · $2,850") — pasa automáticamente a la tabla histórica.',
        target: "dp-submit",
        state: {
          scene: "form", client: "AutoRepuestos Lara C.A.", typingClient: false,
          product: "Batería 12V Reforzada", qty: 30, amount: "$2,850", driver: "Carlos Méndez",
          status: "despacho", saved: true, highlight: "dp-submit",
        },
      },
      {
        caption: 'Paso 3/8 · Cambio de estatus en vivo: el operador mueve #REG-406 de "📦 En despacho" a "🚚 En proceso de carga".',
        target: "dp-status-row",
        state: {
          scene: "history", reg406Status: "carga", statusFilter: "Todos los estatus",
          sortLabel: "📅 Fecha: última a primera", sortMode: "date-desc", highlight: "dp-status-row",
        },
      },
      {
        caption: 'Paso 4/8 · Al salir el despacho con Carlos Méndez, el estatus pasa a "✅ Despachado" y actualiza el histórico al instante.',
        target: "dp-status-row",
        state: {
          scene: "history", reg406Status: "despachado", statusFilter: "Todos los estatus",
          sortLabel: "📅 Fecha: última a primera", sortMode: "date-desc", highlight: "dp-status-row",
        },
      },
      {
        caption: 'Paso 5/8 · Filtros de la tabla histórica: al filtrar por estatus "✅ Despachado" se muestran únicamente los registros despachados.',
        target: "dp-filters",
        state: {
          scene: "history", reg406Status: "despachado", statusFilter: "✅ Despachado",
          sortLabel: "📅 Fecha: última a primera", sortMode: "date-desc", highlight: "dp-filters",
        },
      },
      {
        caption: "Paso 6/8 · Ordenamiento en vivo: ordena por Fecha (última a primera / primera a última) o de Mayor a Menor y Menor a Mayor.",
        target: "dp-sort",
        state: {
          scene: "history", reg406Status: "despachado", statusFilter: "Todos los estatus",
          sortLabel: "⬇ Mayor a menor (Cantidad)", sortMode: "qty-desc", sortOpen: true, highlight: "dp-sort",
        },
      },
      {
        caption: "Paso 7/8 · Dashboard y Resumen Informativo: consolida los 6 registros realizados (159 u. · $10,307) por estatus y volumen.",
        target: "dp-summary",
        state: {
          scene: "summary", reportExported: false, highlight: "dp-summary",
        },
      },
      {
        caption: "Paso 8/8 · Emisión de Reportes: genera el reporte informativo PDF/Excel directamente desde los registros cargados en el formulario.",
        target: "dp-report-btn",
        state: {
          scene: "summary", reportExported: true, highlight: "dp-report-btn",
        },
      },
    ],
    render(s) {
      if (s.scene === "form") {
        return `
          <div class="fv-shell is-dark">
            <aside class="fv-sidebar">
              <div class="fv-rail-icon is-active" title="Formulario Vaciado">📝</div>
              <div class="fv-rail-icon" title="Histórico">📋</div>
              <div class="fv-rail-icon" title="Resumen">📊</div>
            </aside>
            <div class="fv-main">
              <div class="fv-topbar">
                <span style="font-size:11.5px;font-weight:800;color:#7dd3fc;">📝 DistriPartes Express · Formulario de Ingreso de Data</span>
                <span class="v-pill v-pill-green">Validación en vivo</span>
              </div>

              <div class="v-grid-2" style="grid-template-columns:1.2fr 0.8fr;flex:1;">
                <div class="fv-glass-card ${s.highlight === "dp-form" ? "v-focus" : ""}" data-v-target="dp-form" style="display:grid;gap:7px;align-content:start;">
                  <span class="v-label" style="color:#fbbf24;">Nuevo Registro de Pedido / Despacho</span>
                  <div class="v-grid-2" style="gap:6px;">
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Fecha</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;"><span>22/12/2026</span></div>
                    </div>
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Estatus inicial</label>
                      <div class="v-fake-input" style="background:rgba(245,158,11,0.18);color:#fde68a;border-color:rgba(245,158,11,0.5);"><span>📦 En despacho</span><span>▾</span></div>
                    </div>
                  </div>
                  <div class="v-field-row">
                    <label style="color:#93c5fd;">Cliente / Destino</label>
                    <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;">
                      <span ${s.typingClient ? `data-typewriter="${s.client}"` : ""}>${s.typingClient ? "" : s.client}</span>
                    </div>
                  </div>
                  <div class="v-grid-2" style="gap:6px;">
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Producto</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;"><span>${s.product}</span></div>
                    </div>
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Cantidad · Monto</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fcd34d;"><span>${s.qty} u. · ${s.amount}</span></div>
                    </div>
                  </div>
                  <button type="button" class="v-fake-btn is-amber ${s.highlight === "dp-submit" ? "v-focus" : ""}" data-v-target="dp-submit">
                    + Guardar en Tabla Histórica
                  </button>
                  ${s.saved ? `<div class="v-toast-banner">✓ #REG-406 guardado y sumado al histórico</div>` : ""}
                </div>

                <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
                  <span class="v-label" style="color:#7dd3fc;">Últimos registros cargados</span>
                  <div style="display:grid;gap:5px;font-size:10.3px;">
                    ${
                      s.saved
                        ? `<div style="padding:6px 8px;border-radius:8px;background:rgba(16,185,129,0.2);border:1px solid rgba(16,185,129,0.45);">
                             <div style="display:flex;justify-content:space-between;"><strong>#REG-406 · 22/12</strong><strong style="color:#fcd34d;">30 u.</strong></div>
                             <div style="color:#d1fae5;font-size:9.6px;">AutoRepuestos Lara · $2,850</div>
                           </div>`
                        : ""
                    }
                    <div style="padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                      <div style="display:flex;justify-content:space-between;"><strong>#REG-405 · 22/12</strong><span>32 u.</span></div>
                      <div style="color:#94a3b8;font-size:9.6px;">Amortiguador HD · $2,368</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                      <div style="display:flex;justify-content:space-between;"><strong>#REG-404 · 21/12</strong><span>40 u.</span></div>
                      <div style="color:#94a3b8;font-size:9.6px;">Filtro de Aire · $1,120</div>
                    </div>
                    <div style="padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                      <div style="display:flex;justify-content:space-between;"><strong>#REG-403 · 20/12</strong><span>15 u.</span></div>
                      <div style="color:#94a3b8;font-size:9.6px;">Batería 12V · $1,425</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      if (s.scene === "history") {
        let rows = [
          { id: "#REG-406", date: "22/12", client: "AutoRepuestos Lara", prod: "Batería 12V", qty: 30, usd: "$2,850", status: s.reg406Status },
          { id: "#REG-405", date: "22/12", client: "AutoRepuestos Lara", prod: "Amortiguador HD", qty: 32, usd: "$2,368", status: "despachado" },
          { id: "#REG-404", date: "21/12", client: "Motor Centro", prod: "Filtro de Aire", qty: 40, usd: "$1,120", status: "carga" },
          { id: "#REG-403", date: "20/12", client: "Frenos Oeste", prod: "Batería 12V", qty: 15, usd: "$1,425", status: "carga" },
          { id: "#REG-401", date: "18/12", client: "Taller El Este", prod: "Kit Frenos", qty: 24, usd: "$1,320", status: "despacho" },
        ];
        if (s.statusFilter === "✅ Despachado") {
          rows = rows.filter((r) => r.status === "despachado");
        }
        if (s.sortMode === "qty-desc") {
          rows = rows.slice().sort((a, b) => b.qty - a.qty);
        }
        const badgeFor = (st) =>
          st === "despachado"
            ? `<span class="v-pill v-pill-green">✅ Despachado ▾</span>`
            : st === "carga"
            ? `<span class="v-pill v-pill-blue">🚚 En carga ▾</span>`
            : `<span class="v-pill v-pill-amber">📦 En despacho ▾</span>`;

        return `
          <div class="fv-shell is-dark">
            <aside class="fv-sidebar">
              <div class="fv-rail-icon" title="Formulario">📝</div>
              <div class="fv-rail-icon is-active" title="Histórico">📋</div>
              <div class="fv-rail-icon" title="Resumen">📊</div>
            </aside>
            <div class="fv-main">
              <div class="fv-topbar">
                <div class="fv-filter-row" style="position:relative;">
                  <span class="fv-filter-pill ${s.highlight === "dp-filters" ? "v-focus" : ""}" data-v-target="dp-filters">🔎 Estatus: ${s.statusFilter} ▾</span>
                  <span class="fv-filter-pill ${s.highlight === "dp-sort" ? "v-focus" : ""}" data-v-target="dp-sort">↕ ${s.sortLabel} ▾</span>
                  ${
                    s.sortOpen
                      ? `<div style="position:absolute;top:29px;left:155px;z-index:20;background:#0a2244;border:1.5px solid #00b4d8;border-radius:10px;padding:6px;color:#fff;font-size:10px;min-width:210px;box-shadow:0 12px 28px rgba(0,0,0,0.45);">
                           <div style="color:#7dd3fc;font-weight:800;margin-bottom:3px;">ORDENAR HISTÓRICO</div>
                           <div style="padding:2px 6px;">📅 Fecha: última a primera</div>
                           <div style="padding:2px 6px;">📅 Fecha: primera a última</div>
                           <div style="padding:2px 6px;border-radius:4px;background:rgba(245,158,11,0.28);color:#fde68a;font-weight:700;">✓ ⬇ Mayor a menor (Cant./USD)</div>
                           <div style="padding:2px 6px;">⬆ Menor a mayor (Cant./USD)</div>
                         </div>`
                      : ""
                  }
                </div>
                <span class="v-pill v-pill-blue">${rows.length} registros</span>
              </div>

              <div class="fv-glass-card" style="display:grid;gap:6px;flex:1;align-content:start;">
                <span class="v-label" style="margin:0;color:#7dd3fc;">📋 Tabla Histórica Completa (con Estatus Editable en Fila)</span>
                <div style="display:grid;grid-template-columns:72px 54px 1fr 110px 52px 66px 118px;gap:6px;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,0.08);font-size:9px;font-weight:800;color:#93c5fd;text-transform:uppercase;">
                  <span>ID</span><span>Fecha</span><span>Cliente</span><span>Producto</span><span>Cant.</span><span>Monto</span><span style="text-align:right;">Estatus</span>
                </div>
                <div style="display:grid;gap:5px;font-size:10.3px;">
                  ${rows
                    .map(
                      (r) => `
                    <div class="${r.id === "#REG-406" && s.highlight === "dp-status-row" ? "v-focus" : ""}" ${
                        r.id === "#REG-406" ? 'data-v-target="dp-status-row"' : ""
                      } style="display:grid;grid-template-columns:72px 54px 1fr 110px 52px 66px 118px;gap:6px;align-items:center;padding:6px 8px;border-radius:8px;background:${
                        r.id === "#REG-406" ? "rgba(0,180,216,0.16)" : "rgba(255,255,255,0.05)"
                      };border:1px solid ${r.id === "#REG-406" ? "rgba(0,180,216,0.45)" : "rgba(255,255,255,0.08)"};">
                      <strong style="font-family:var(--font-mono);color:#7dd3fc;">${r.id}</strong>
                      <span style="font-family:var(--font-mono);color:#cbd5e1;">${r.date}</span>
                      <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.client}</strong>
                      <span style="color:#cbd5e1;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.prod}</span>
                      <strong style="font-family:var(--font-mono);">${r.qty} u.</strong>
                      <strong style="font-family:var(--font-mono);color:#fcd34d;">${r.usd}</strong>
                      <span style="text-align:right;">${badgeFor(r.status)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="fv-shell is-dark">
          <aside class="fv-sidebar">
            <div class="fv-rail-icon" title="Formulario">📝</div>
            <div class="fv-rail-icon" title="Histórico">📋</div>
            <div class="fv-rail-icon is-active" title="Resumen">📊</div>
          </aside>
          <div class="fv-main ${s.highlight === "dp-summary" ? "v-focus" : ""}" data-v-target="dp-summary">
            <div class="fv-topbar">
              <span style="font-size:11.5px;font-weight:800;color:#7dd3fc;">📊 Dashboard y Emisión de Reportes · DistriPartes Express</span>
              <span class="v-pill v-pill-amber ${s.highlight === "dp-report-btn" ? "v-focus" : ""}" data-v-target="dp-report-btn">${
                s.reportExported ? "✓ Reporte PDF / Excel Emitido" : "📄 Emitir Reporte"
              }</span>
            </div>
            <div class="v-grid-4">
              <div class="fv-glass-card">
                <span class="v-label" style="color:#7dd3fc;">Registros</span>
                <div class="v-big-num" style="color:#fff;">6</div>
              </div>
              <div class="fv-glass-card">
                <span class="v-label" style="color:#7dd3fc;">Total Unidades</span>
                <div class="v-big-num" style="color:#38bdf8;">159 u.</div>
              </div>
              <div class="fv-glass-card">
                <span class="v-label" style="color:#fbbf24;">Monto Total</span>
                <div class="v-big-num" style="color:#fcd34d;">$10,307</div>
              </div>
              <div class="fv-glass-card">
                <span class="v-label" style="color:#6ee7b7;">Despachado</span>
                <div class="v-big-num" style="color:#6ee7b7;">62 u.</div>
              </div>
            </div>

            <div class="fv-glass-card" style="display:grid;gap:8px;flex:1;align-content:start;">
              <span class="v-label" style="margin:0;color:#fbbf24;">Distribución Acumulada por Estatus (6 registros)</span>
              <div style="display:flex;height:16px;border-radius:999px;overflow:hidden;background:rgba(255,255,255,0.1);">
                <div style="width:26%;background:#d97706;"></div>
                <div style="width:35%;background:#0056b3;"></div>
                <div style="width:39%;background:#059669;"></div>
              </div>
              <div class="v-grid-3" style="font-size:10.8px;">
                <div style="padding:7px 9px;border-radius:9px;background:rgba(245,158,11,0.16);border:1px solid rgba(245,158,11,0.4);">
                  <strong style="color:#fcd34d;">📦 En despacho</strong><br/>42 u. · 2 reg. · $2,544
                </div>
                <div style="padding:7px 9px;border-radius:9px;background:rgba(0,180,216,0.16);border:1px solid rgba(0,180,216,0.4);">
                  <strong style="color:#7dd3fc;">🚚 En carga</strong><br/>55 u. · 2 reg. · $2,545
                </div>
                <div style="padding:7px 9px;border-radius:9px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.45);">
                  <strong style="color:#6ee7b7;">✅ Despachado</strong><br/>62 u. · 2 reg. · $5,218
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },
  },
  {
    id: "reportes-vs-dashboards",
    order: 3,
    company: "FarmaVital 360",
    title: "Movimientos del Sistema Administrativo, Dashboard y Alertas",
    rubro: "Red de Farmacias · BI",
    phases: [
      { label: "1. Movimientos ERP", startStep: 0, endStep: 1 },
      { label: "2. Dashboard y filtros", startStep: 2, endStep: 3 },
      { label: "3. Alertas en vivo", startStep: 4, endStep: 5 },
      { label: "4. Claro + Reporte", startStep: 6, endStep: 6 },
    ],
    summary:
      "Toda la información se carga automáticamente desde el sistema administrativo en modo solo lectura: vista de movimientos, indicadores del dashboard con filtros (Clientes, Sucursales, Vendedores y Período) y centro de alertas activas.",
    steps: [
      {
        caption: "Paso 1/7 · Vista de Movimientos cargados desde el sistema administrativo: ventas, cobros, compras y notas llegan sin tipeo manual.",
        target: "erp-ledger",
        state: {
          scene: "erp-moves", theme: "dark", rail: "moves",
          client: "Todos los clientes", branch: "Todas", seller: "Todos", period: "Mes actual",
          dropdownOpen: false, highlight: "erp-ledger",
        },
      },
      {
        caption: "Paso 2/7 · Filtros múltiples desplegados sobre los movimientos sincronizados: filtra por Cliente, Sucursal, Vendedor y Período.",
        target: "fv-filters",
        state: {
          scene: "erp-moves", theme: "dark", rail: "moves",
          client: "Clínica El Este", branch: "Sucursal Este", seller: "Marcos Silva", period: "Mes actual",
          dropdownOpen: true, highlight: "fv-filters",
        },
      },
      {
        caption: 'Paso 3/7 · Dashboard con indicadores ficticios filtrados ("Sucursal Este · Marcos Silva"): ventas, inventario, cobranza y barras al instante.',
        target: "fv-bars",
        state: {
          scene: "central", theme: "dark", rail: "home",
          client: "Clínica El Este", branch: "Sucursal Este", seller: "Marcos Silva", period: "Mes actual",
          dropdownOpen: false, highlight: "fv-bars",
        },
      },
      {
        caption: "Paso 4/7 · Navegación por módulos del sistema administrativo: Cobranza CxC (76% cobrado) y Metas por Vendedor y Sucursal.",
        target: "rail-metas",
        state: {
          scene: "modules", theme: "dark", rail: "metas", moduleName: "Metas y Cobranza (Sincronizado)",
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "rail-metas",
        },
      },
      {
        caption: "Paso 5/7 · Centro de Alertas Automáticas: el sistema destaca cartera vencida, stock crítico bajo mínimo, diferencias de factura y metas en riesgo.",
        target: "rail-alertas",
        state: {
          scene: "alerts", theme: "dark", rail: "alertas", focusAlert: "all",
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "rail-alertas",
        },
      },
      {
        caption: 'Paso 6/7 · Detalle de alertas prioritarias: mora > 45 días en "Salud Integral C.A." ($3,820) y 14 productos bajo mínimo con lotes por vencer.',
        target: "fv-alert-critical",
        state: {
          scene: "alerts", theme: "dark", rail: "alertas", focusAlert: "critical",
          client: "Salud Integral C.A.", branch: "Sucursal Norte", seller: "Pedro León", period: "Mes actual",
          highlight: "fv-alert-critical",
        },
      },
      {
        caption: "Paso 7/7 · Modo Claro y Reporte Gerencial: indicadores consolidados (96.3% meta), alertas resumidas y exportación PDF / Excel.",
        target: "fv-export-card",
        state: {
          scene: "light-report", theme: "light", rail: "reportes", showExport: true,
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "fv-export-card",
        },
      },
    ],
    render(s) {
      const isDark = s.theme === "dark";
      const railItems = [
        { id: "moves", icon: "🔄", title: "Movimientos ERP" },
        { id: "home", icon: "⊞", title: "Dashboard" },
        { id: "metas", icon: "🎯", title: "Metas y CxC" },
        { id: "alertas", icon: "🔔", title: "Alertas" },
        { id: "reportes", icon: "📄", title: "Reportes" },
      ];

      let inner = "";
      if (s.scene === "erp-moves") {
        const isFiltered = s.seller === "Marcos Silva";
        const rows = [
          { doc: "#FAC-9401", time: "08:42", type: "Venta", badge: "v-pill-blue", client: "Clínica El Este", branch: "Suc. Este", seller: "Marcos Silva", amount: "$1,450", status: "Sincronizado" },
          { doc: "#COB-412", time: "09:15", type: "Cobro CxC", badge: "v-pill-green", client: "Seguros Horizonte", branch: "Suc. Centro", seller: "Carla Ruiz", amount: "+$850", status: "Aplicado" },
          { doc: "#OC-899", time: "09:50", type: "Compra", badge: "v-pill-amber", client: "Droguería Nena", branch: "Suc. Norte", seller: "Almacén", amount: "$5,030", status: "+180 u." },
          { doc: "#FAC-9408", time: "10:28", type: "Venta", badge: "v-pill-blue", client: "Clínica El Este", branch: "Suc. Este", seller: "Marcos Silva", amount: "$920", status: "Sincronizado" },
          { doc: "#NC-104", time: "11:05", type: "Nota Créd.", badge: "v-pill-red", client: "Salud Integral C.A.", branch: "Suc. Norte", seller: "Pedro León", amount: "-$145", status: "Alerta precio" },
        ].filter((r) => !isFiltered || r.seller === "Marcos Silva");

        inner = `
          <div class="fv-glass-card ${s.highlight === "erp-ledger" ? "v-focus" : ""}" data-v-target="erp-ledger" style="display:grid;gap:7px;flex:1;align-content:start;">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">
              <span class="v-label" style="margin:0;color:#7dd3fc;">🔄 Movimientos Cargados desde Sistema Administrativo (Profit Plus · Solo Lectura)</span>
              <span class="v-pill v-pill-green">● Enlace activo · Sin tipeo manual</span>
            </div>

            <div style="display:grid;grid-template-columns:76px 76px 1fr 78px 82px 68px 86px;gap:6px;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,0.08);font-size:9.5px;font-weight:800;color:#93c5fd;text-transform:uppercase;">
              <span>Doc.</span><span>Tipo</span><span>Cliente / Proveedor</span><span>Sucursal</span><span>Vendedor</span><span style="text-align:right;">Monto</span><span style="text-align:right;">Estatus</span>
            </div>

            <div style="display:grid;gap:5px;font-size:10.6px;">
              ${rows
                .map(
                  (r) => `
                <div style="display:grid;grid-template-columns:76px 76px 1fr 78px 82px 68px 86px;gap:6px;align-items:center;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.05);border:1px solid ${r.type === "Nota Créd." ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"};">
                  <strong style="font-family:var(--font-mono);font-size:10px;color:#7dd3fc;">${r.doc}</strong>
                  <span><span class="v-pill ${r.badge}" style="font-size:9px;padding:1px 6px;">${r.type}</span></span>
                  <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${r.client}</strong>
                  <span style="color:#cbd5e1;font-size:10px;">${r.branch}</span>
                  <span style="color:#cbd5e1;font-size:10px;">${r.seller}</span>
                  <strong style="text-align:right;font-family:var(--font-mono);color:${r.amount.startsWith("-") ? "#fca5a5" : r.amount.startsWith("+") ? "#6ee7b7" : "#fcd34d"};">${r.amount}</strong>
                  <span style="text-align:right;font-size:9.5px;color:${r.status.includes("Alerta") ? "#fca5a5" : "#93c5fd"};font-weight:700;">${r.status}</span>
                </div>
              `
                )
                .join("")}
            </div>

            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:6px;border-top:1px solid rgba(255,255,255,0.1);font-size:10px;color:#cbd5e1;">
              <span>Origen: Base de datos administrativa (0 escrituras en tablas fiscales)</span>
              <span style="color:#fbbf24;font-weight:800;">🔔 4 alertas activas detectadas</span>
            </div>
          </div>
        `;
      } else if (s.scene === "central") {
        const isFiltered = s.seller === "Marcos Silva";
        inner = `
          <div class="v-grid-3" style="grid-template-columns:repeat(4,1fr);gap:8px;">
            <div class="fv-glass-card" style="padding:8px 10px;">
              <span class="v-label" style="color:#7dd3fc;">Ventas ERP</span>
              <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#fff;">${isFiltered ? "$22,930" : "$50,070"}</div>
              <span style="font-size:9.5px;color:#6ee7b7;">+19.2% vs mes ant.</span>
            </div>
            <div class="fv-glass-card" style="padding:8px 10px;">
              <span class="v-label" style="color:#7dd3fc;">Inventario actual</span>
              <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#38bdf8;">1,600 u.</div>
              <span style="font-size:9.5px;color:#fbbf24;">⚠ 14 bajo mínimo</span>
            </div>
            <div class="fv-glass-card" style="padding:8px 10px;">
              <span class="v-label" style="color:#6ee7b7;">Cobranza CxC</span>
              <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#6ee7b7;">76%</div>
              <span style="font-size:9.5px;color:#cbd5e1;">$32,250 cobrado</span>
            </div>
            <div class="fv-glass-card" style="padding:8px 10px;border-color:rgba(239,68,68,0.45);background:rgba(239,68,68,0.12);">
              <span class="v-label" style="color:#fca5a5;">🔔 Alertas</span>
              <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#fca5a5;">4 activas</div>
              <span style="font-size:9.5px;color:#fecaca;">2 críticas · 2 prev.</span>
            </div>
          </div>

          <div class="v-grid-2" style="grid-template-columns:1.15fr 1fr;flex:1;">
            <div class="fv-glass-card" style="display:grid;gap:6px;align-content:start;">
              <span class="v-label" style="margin:0;color:#7dd3fc;">📋 Indicadores del Sistema (${isFiltered ? "Suc. Este · Marcos Silva" : "Consolidado"})</span>
              <div style="display:grid;gap:5px;font-size:10.6px;">
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(0,180,216,0.16);border:1px solid rgba(0,180,216,0.35);">
                  <span>Facturas emitidas · <strong>Clínica El Este</strong></span><strong style="color:#fcd34d;">18 docs</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span>Margen operativo real</span><strong style="color:#6ee7b7;">33.4%</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span>Ticket promedio venta</span><strong style="color:#38bdf8;">$1,274</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.35);">
                  <span>⚠ Cartera vencida &gt; 45d</span><strong style="color:#fca5a5;">$3,820</strong>
                </div>
              </div>
            </div>

            <div class="fv-glass-card ${s.highlight === "fv-bars" ? "v-focus" : ""}" data-v-target="fv-bars" style="display:grid;gap:7px;align-content:space-between;">
              <div>
                <span class="v-label" style="color:#7dd3fc;">📊 Evolución Filtrada (${s.period})</span>
                <div style="font-size:10px;color:#93c5fd;">${s.client} · ${s.branch} · ${s.seller}</div>
              </div>
              <div class="fv-vbars">
                <div class="fv-vbar" style="height:54%;"></div>
                <div class="fv-vbar" style="height:76%;"></div>
                <div class="fv-vbar is-amber" style="height:64%;"></div>
                <div class="fv-vbar" style="height:88%;"></div>
                <div class="fv-vbar" style="height:70%;"></div>
                <div class="fv-vbar is-amber" style="height:84%;"></div>
                <div class="fv-vbar" style="height:98%;"></div>
              </div>
              <div style="display:grid;gap:4px;">
                <div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:76%;background:#00b4d8;"></div></div>
                <div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:96%;background:#f59e0b;"></div></div>
              </div>
            </div>
          </div>
        `;
      } else if (s.scene === "modules") {
        inner = `
          <div class="v-grid-3">
            <div class="fv-glass-card">
              <span class="v-label" style="color:#fbbf24;">Meta mensual</span>
              <div class="v-big-num" style="color:#ffffff;">$52,000</div>
            </div>
            <div class="fv-glass-card">
              <span class="v-label" style="color:#7dd3fc;">Ejecutado ERP</span>
              <div class="v-big-num" style="color:#38bdf8;">$50,070</div>
            </div>
            <div class="fv-glass-card">
              <span class="v-label" style="color:#6ee7b7;">Cumplimiento</span>
              <div class="v-big-num" style="color:#fbbf24;">96.3%</div>
            </div>
          </div>

          <div class="v-grid-2" style="flex:1;">
            <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
              <span class="v-label" style="color:#7dd3fc;">🎯 Metas por Vendedor y Sucursal</span>
              <div style="font-size:11px;display:grid;gap:7px;">
                <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Marcos Silva · Sucursal Este 🏆</span><strong style="color:#6ee7b7;">106%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:100%;background:#10b981;"></div></div></div>
                <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Carla Ruiz · Sucursal Centro</span><strong style="color:#38bdf8;">94%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:94%;background:#00b4d8;"></div></div></div>
                <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Pedro León · Sucursal Norte ⚠</span><strong style="color:#fbbf24;">82%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:82%;background:#f59e0b;"></div></div></div>
              </div>
            </div>

            <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
              <span class="v-label" style="color:#fbbf24;">💳 Cobranza CxC y Compras</span>
              <div style="font-size:10.8px;display:grid;gap:6px;">
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(16,185,129,0.18);"><span>Seguros Horizonte · Cobrado</span><strong style="color:#6ee7b7;">$14,800 · Al día</strong></div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(245,158,11,0.16);"><span>Clínica El Este · Por vencer</span><strong style="color:#fbbf24;">$7,210</strong></div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(239,68,68,0.2);"><span>Salud Integral · Vencido &gt;45d</span><strong style="color:#fca5a5;">$3,820 ⚠</strong></div>
              </div>
            </div>
          </div>
        `;
      } else if (s.scene === "alerts") {
        const isCriticalFocus = s.focusAlert === "critical";
        inner = `
          <div class="v-grid-3">
            <div class="fv-glass-card" style="border-color:rgba(239,68,68,0.55);background:rgba(239,68,68,0.15);">
              <span class="v-label" style="color:#fca5a5;">🔴 Alertas Críticas</span>
              <div class="v-big-num" style="color:#ffffff;">2</div>
            </div>
            <div class="fv-glass-card" style="border-color:rgba(245,158,11,0.55);background:rgba(245,158,11,0.14);">
              <span class="v-label" style="color:#fcd34d;">🟠 Alertas Preventivas</span>
              <div class="v-big-num" style="color:#fcd34d;">2</div>
            </div>
            <div class="fv-glass-card">
              <span class="v-label" style="color:#7dd3fc;">Monto en Riesgo</span>
              <div class="v-big-num" style="color:#38bdf8;">$4,175</div>
            </div>
          </div>

          <div class="fv-glass-card" style="display:grid;gap:7px;flex:1;align-content:start;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="v-label" style="margin:0;color:#fca5a5;">🔔 Centro de Alertas Automáticas (Detectadas desde el ERP)</span>
              <span class="v-pill v-pill-red">Monitoreo 24/7</span>
            </div>

            <div style="display:grid;gap:6px;font-size:10.8px;">
              <div class="${s.highlight === "fv-alert-critical" ? "v-focus" : ""}" data-v-target="fv-alert-critical" style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;background:rgba(239,68,68,0.22);border:1.5px solid rgba(239,68,68,0.55);">
                <div>
                  <strong>🔴 Mora Crítica CxC · Salud Integral C.A.</strong>
                  <div style="font-size:9.8px;color:#fecaca;">Sucursal Norte · Vendedor: Pedro León · 47 días de vencimiento en 2 facturas</div>
                </div>
                <strong style="font-family:var(--font-mono);color:#fca5a5;white-space:nowrap;">$3,820</strong>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;background:rgba(245,158,11,0.18);border:1px solid rgba(245,158,11,0.45);">
                <div>
                  <strong>🟠 Stock Crítico y Vencimiento · 14 SKUs bajo mínimo</strong>
                  <div style="font-size:9.8px;color:#fde68a;">4 lotes próximos a vencer (&lt;30 días) · SKU FAR-890 sin rotación hace 42 días</div>
                </div>
                <strong style="font-family:var(--font-mono);color:#fcd34d;white-space:nowrap;">14 SKUs</strong>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:9px;background:rgba(239,68,68,0.16);border:1px solid rgba(239,68,68,0.38);">
                <div>
                  <strong>🔴 Diferencia de Precio en Facturación (#FAC-8842)</strong>
                  <div style="font-size:9.8px;color:#fecaca;">Sucursal Este · Desviación detectada en 3 facturas turno mañana</div>
                </div>
                <strong style="font-family:var(--font-mono);color:#fca5a5;white-space:nowrap;">-$145</strong>
              </div>

              <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 10px;border-radius:9px;background:rgba(0,180,216,0.14);border:1px solid rgba(0,180,216,0.35);">
                <div>
                  <strong>🟡 Meta Comercial en Riesgo · Sucursal Norte (82%)</strong>
                  <div style="font-size:9.8px;color:#bae6fd;">Faltan $2,280 para meta mensual · ${isCriticalFocus ? "Notificación enviada a gerencia ✓" : "Seguimiento activo"}</div>
                </div>
                <strong style="font-family:var(--font-mono);color:#7dd3fc;white-space:nowrap;">82%</strong>
              </div>
            </div>
          </div>
        `;
      } else {
        inner = `
          <div class="v-grid-2" style="grid-template-columns:1.25fr 0.85fr;flex:1;align-items:stretch;">
            <div style="display:grid;gap:9px;align-content:start;">
              <div class="v-grid-2" style="gap:9px;">
                <div class="fv-glass-card" style="text-align:center;padding:8px;">
                  <span class="v-label">Cumplimiento Metas</span>
                  <svg viewBox="0 0 160 82" width="136" height="70" aria-hidden="true">
                    <path d="M 18 72 A 62 62 0 0 1 142 72" fill="none" stroke="#e2ecf6" stroke-width="14" stroke-linecap="round"/>
                    <path d="M 18 72 A 62 62 0 0 1 138 56" fill="none" stroke="#f59e0b" stroke-width="14" stroke-linecap="round"/>
                    <text x="80" y="66" text-anchor="middle" font-size="18" font-weight="800" fill="#061830" font-family="JetBrains Mono, monospace">96.3%</text>
                  </svg>
                </div>
                <div class="fv-glass-card" style="padding:8px;">
                  <span class="v-label">Ventas ERP del Mes</span>
                  <div style="font-family:var(--font-mono);font-size:15px;font-weight:800;color:#0056b3;">$50,070</div>
                  <svg viewBox="0 0 150 48" width="100%" height="46" aria-hidden="true">
                    <polygon points="4,44 30,34 62,38 92,20 122,22 146,6 146,44" fill="rgba(0,180,216,0.18)"/>
                    <polyline points="4,44 30,34 62,38 92,20 122,22 146,6" fill="none" stroke="#0056b3" stroke-width="2.6"/>
                  </svg>
                </div>
              </div>

              <div class="fv-glass-card" style="padding:9px 11px;">
                <span class="v-label">Ventas vs. Cobranza Sincronizada</span>
                <div class="fv-vbars" style="height:74px;">
                  <div class="fv-vbar" style="height:48%;"></div>
                  <div class="fv-vbar" style="height:72%;"></div>
                  <div class="fv-vbar" style="height:60%;"></div>
                  <div class="fv-vbar" style="height:86%;"></div>
                  <div class="fv-vbar" style="height:70%;"></div>
                  <div class="fv-vbar is-amber" style="height:82%;"></div>
                  <div class="fv-vbar" style="height:98%;"></div>
                </div>
              </div>
            </div>

            <div class="fv-report-float ${s.highlight === "fv-export-card" ? "v-focus" : ""}" data-v-target="fv-export-card">
              <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #e2ecf6;padding-bottom:6px;">
                <strong style="font-size:12.5px;color:#061830;">📄 Reporte Gerencial</strong>
                <span class="v-pill v-pill-green">ERP Sync ✓</span>
              </div>
              <div style="font-size:11px;display:grid;gap:5px;color:#334155;">
                <div style="display:flex;justify-content:space-between;"><span>Ventas netas</span><strong>$50,070</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Inventario actual</span><strong>1,600 u.</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Cobranza cobrada</span><strong style="color:#059669;">$32,250</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Alertas activas</span><strong style="color:#dc2626;">4 (2 críticas)</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Cumplimiento meta</span><strong style="color:#059669;">96.3%</strong></div>
              </div>
              <button type="button" class="v-fake-btn is-amber" style="margin-top:auto;">
                ✓ Reporte PDF / Excel Exportado
              </button>
            </div>
          </div>
        `;
      }

      return `
        <div class="fv-shell ${isDark ? "is-dark" : "is-light"}">
          <aside class="fv-sidebar">
            ${railItems
              .map(
                (r) => `
              <div
                class="fv-rail-icon ${s.rail === r.id ? "is-active" : ""} ${s.highlight === `rail-${r.id}` ? "v-focus" : ""}"
                data-v-target="rail-${r.id}"
                title="${r.title}"
              >${r.icon}</div>
            `
              )
              .join("")}
          </aside>

          <div class="fv-main">
            <div class="fv-topbar">
              <div class="fv-filter-row ${s.highlight === "fv-filters" ? "v-focus" : ""}" data-v-target="fv-filters" style="position:relative;">
                <span class="fv-filter-pill">🏢 ${s.client || "Clientes"} ▾</span>
                <span class="fv-filter-pill">🏥 ${s.branch || "Sucursales"} ▾</span>
                <span class="fv-filter-pill">👤 ${s.seller || "Vendedores"} ▾</span>
                <span class="fv-filter-pill">📅 ${s.period || "Período"} ▾</span>
                ${
                  s.dropdownOpen
                    ? `<div style="position:absolute;top:29px;left:0;z-index:20;background:#0a2244;border:1.5px solid #00b4d8;border-radius:10px;padding:6px;color:#fff;font-size:10px;display:grid;grid-template-columns:1fr 1fr;gap:6px;min-width:290px;box-shadow:0 12px 28px rgba(0,0,0,0.45);">
                         <div>
                           <div style="color:#7dd3fc;font-weight:800;margin-bottom:2px;">CLIENTES</div>
                           <div style="padding:2px 5px;border-radius:4px;background:rgba(0,180,216,0.25);">✓ Clínica El Este</div>
                           <div style="padding:2px 5px;">Seguros Horizonte</div>
                           <div style="padding:2px 5px;">Salud Integral C.A.</div>
                         </div>
                         <div>
                           <div style="color:#fbbf24;font-weight:800;margin-bottom:2px;">VENDEDORES</div>
                           <div style="padding:2px 5px;border-radius:4px;background:rgba(245,158,11,0.25);">✓ Marcos Silva</div>
                           <div style="padding:2px 5px;">Carla Ruiz</div>
                           <div style="padding:2px 5px;">Pedro León</div>
                         </div>
                       </div>`
                    : ""
                }
              </div>

              <div style="display:flex;align-items:center;gap:5px;">
                <span style="font-size:10px;font-weight:800;opacity:0.8;">${isDark ? "Oscuro" : "Claro"}</span>
                <div class="fv-theme-switch" data-v-target="fv-theme-toggle">
                  <div class="fv-theme-knob"></div>
                </div>
              </div>
            </div>

            ${inner}
          </div>
        </div>
      `;
    },
  },
  {
    id: "arquitectura-integral",
    order: 4,
    company: "Alimentos Andinos C.A.",
    title: "Profit Plus: Histórico, Ventas Semanales y Antigüedad de Deudas",
    rubro: "Mayorista + Profit Plus",
    phases: [
      { label: "1. Enlace Profit Plus", startStep: 0, endStep: 1 },
      { label: "2. Histórico y abonos", startStep: 2, endStep: 3 },
      { label: "3. Dashboard ventas/deudas", startStep: 4, endStep: 5 },
      { label: "4. Detalles expandibles", startStep: 6, endStep: 7 },
    ],
    summary:
      "Tras realizar el enlace seguro en modo solo lectura con Profit Plus, consulta el histórico de movimientos y abonos, y cierra en un dashboard gerencial con ventas semana a semana e intervalos de deudas (0–15, 15–20 y 20+ días) con detalles expandibles.",
    steps: [
      {
        caption: 'Paso 1/8 · Se selecciona el sistema administrativo existente ("Profit Plus") en modo estricto de Solo Lectura.',
        target: "pr-erp",
        state: {
          view: "link", erp: "Profit Plus", linked: false, client: "Inversiones El Valle C.A.",
          showHistory: false, showCredits: false, showSummary: false, highlight: "pr-erp",
        },
      },
      {
        caption: "Paso 2/8 · Enlace seguro activo con Profit Plus — 0 modificaciones fiscales y base de datos contable intacta.",
        target: "pr-link",
        state: {
          view: "link", erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.",
          showHistory: true, showCredits: false, showSummary: false, highlight: "pr-link",
        },
      },
      {
        caption: "Paso 3/8 · Histórico de movimientos y Abonos registrados (#AB-912, #AB-928, #AB-941) cargados desde Profit Plus.",
        target: "pr-credits",
        state: {
          view: "link", erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.",
          showHistory: true, showCredits: true, showSummary: false, highlight: "pr-credits",
        },
      },
      {
        caption: "Paso 4/8 · Estado de cuenta actualizado en tiempo real: Facturado $4,050 · Abonado $2,450 · Saldo $1,600.",
        target: "pr-summary",
        state: {
          view: "link", erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.",
          showHistory: true, showCredits: true, showSummary: true, highlight: "pr-summary",
        },
      },
      {
        caption: "Paso 5/8 · Dashboard Gerencial: Indicadores de Ventas Semana a Semana (Sem 1 a Sem 4 · $53,250 · +14.8%).",
        target: "aa-weekly",
        state: {
          view: "dashboard", erp: "Profit Plus", expandedBucket: "", highlight: "aa-weekly",
        },
      },
      {
        caption: "Paso 6/8 · Intervalos de Deudas por Antigüedad con saldos exactos: 0–15 días ($8,420), 15–20 días ($4,190) y 20+ días ($5,640).",
        target: "aa-aging",
        state: {
          view: "dashboard", erp: "Profit Plus", expandedBucket: "", highlight: "aa-aging",
        },
      },
      {
        caption: 'Paso 7/8 · Detalle expandible en "15 a 20 días de deuda": se despliegan clientes, facturas exactas, días y saldos.',
        target: "aa-bucket-15-20",
        state: {
          view: "dashboard", erp: "Profit Plus", expandedBucket: "15-20", highlight: "aa-bucket-15-20",
        },
      },
      {
        caption: 'Paso 8/8 · Detalle expandible en "20 a más días de deuda": visibilidad inmediata de saldos vencidos para cobranza prioritaria.',
        target: "aa-bucket-20-plus",
        state: {
          view: "dashboard", erp: "Profit Plus", expandedBucket: "20+", highlight: "aa-bucket-20-plus",
        },
      },
    ],
    render(s) {
      if (s.view === "dashboard") {
        const weekly = [
          { label: "Sem 1", amount: "$11,400", pct: 72, delta: "+6%" },
          { label: "Sem 2", amount: "$13,250", pct: 83, delta: "+16%" },
          { label: "Sem 3", amount: "$12,680", pct: 80, delta: "-4%" },
          { label: "Sem 4", amount: "$15,920", pct: 100, delta: "+25%" },
        ];
        const buckets = [
          {
            id: "0-15",
            target: "aa-bucket-0-15",
            label: "0 a 15 días de deuda",
            saldo: "$8,420.00",
            count: "4 clientes · Al día",
            tone: "rgba(16,185,129,0.16)",
            border: "rgba(16,185,129,0.45)",
            color: "#6ee7b7",
            rows: [
              { client: "Supermercado Andino", doc: "#FAC-4452", days: "6 d", saldo: "$3,120" },
              { client: "Bodegón La Colina", doc: "#FAC-4458", days: "11 d", saldo: "$2,800" },
              { client: "Inversiones El Valle", doc: "#FAC-4461", days: "14 d", saldo: "$2,500" },
            ],
          },
          {
            id: "15-20",
            target: "aa-bucket-15-20",
            label: "15 a 20 días de deuda",
            saldo: "$4,190.00",
            count: "2 clientes · Seguimiento",
            tone: "rgba(245,158,11,0.18)",
            border: "rgba(245,158,11,0.5)",
            color: "#fcd34d",
            rows: [
              { client: "Dist. Los Andes C.A.", doc: "#FAC-4398", days: "17 d", saldo: "$2,490" },
              { client: "Inversiones El Valle", doc: "#FAC-4410", days: "19 d", saldo: "$1,700" },
            ],
          },
          {
            id: "20+",
            target: "aa-bucket-20-plus",
            label: "20 a más días de deuda",
            saldo: "$5,640.00",
            count: "3 clientes · Prioritario",
            tone: "rgba(239,68,68,0.2)",
            border: "rgba(239,68,68,0.55)",
            color: "#fca5a5",
            rows: [
              { client: "Comercializadora Lara", doc: "#FAC-4312", days: "28 d", saldo: "$2,640" },
              { client: "Abastos San José", doc: "#FAC-4335", days: "24 d", saldo: "$1,850" },
              { client: "Mercado Central", doc: "#FAC-4349", days: "21 d", saldo: "$1,150" },
            ],
          },
        ];

        return `
          <div class="fv-shell is-dark">
            <aside class="fv-sidebar">
              <div class="fv-rail-icon" title="Enlace Profit Plus">🛡</div>
              <div class="fv-rail-icon" title="Histórico">📄</div>
              <div class="fv-rail-icon is-active" title="Dashboard Ventas y Deudas">📊</div>
              <div class="fv-rail-icon" title="Antigüedad CxC">⏱</div>
            </aside>

            <div class="fv-main">
              <div class="fv-topbar">
                <span style="font-size:11.5px;font-weight:800;color:#7dd3fc;">📊 Dashboard Alimentos Andinos · Enlazado a ${s.erp}</span>
                <span class="v-pill v-pill-green">Cartera total: $18,250 · Solo Lectura</span>
              </div>

              <div class="v-grid-2" style="grid-template-columns:0.92fr 1.18fr;flex:1;align-items:stretch;">
                <!-- Izquierda: Indicadores de Ventas Semana a Semana -->
                <div class="fv-glass-card ${s.highlight === "aa-weekly" ? "v-focus" : ""}" data-v-target="aa-weekly" style="display:grid;gap:8px;align-content:space-between;">
                  <div>
                    <span class="v-label" style="color:#7dd3fc;">📈 Ventas Semana a Semana</span>
                    <div style="font-family:var(--font-mono);font-size:19px;font-weight:800;color:#fff;">
                      $53,250 <span style="font-size:10.5px;color:#6ee7b7;">+14.8% mensual</span>
                    </div>
                  </div>

                  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;align-items:end;height:125px;padding-top:8px;">
                    ${weekly
                      .map(
                        (w, idx) => `
                      <div style="display:grid;gap:4px;justify-items:center;height:100%;align-content:end;">
                        <span style="font-family:var(--font-mono);font-size:9px;color:${idx === 3 ? "#fcd34d" : "#bae6fd"};font-weight:800;">${w.amount}</span>
                        <div style="width:100%;height:${Math.round(w.pct * 0.72)}px;border-radius:7px 7px 3px 3px;background:${
                          idx === 3
                            ? "linear-gradient(180deg,#fbbf24,#d97706)"
                            : "linear-gradient(180deg,#38bdf8,#0056b3)"
                        };"></div>
                        <span style="font-size:9.5px;font-weight:700;color:#cbd5e1;">${w.label}</span>
                        <span style="font-size:8.5px;color:${w.delta.startsWith("-") ? "#fca5a5" : "#6ee7b7"};">${w.delta}</span>
                      </div>
                    `
                      )
                      .join("")}
                  </div>

                  <div style="padding-top:6px;border-top:1px solid rgba(255,255,255,0.1);display:flex;justify-content:space-between;font-size:10px;color:#93c5fd;">
                    <span>Promedio semanal: <strong>$13,312</strong></span>
                    <span style="color:#fcd34d;font-weight:700;">Pico: Sem 4</span>
                  </div>
                </div>

                <!-- Derecha: Intervalos de Deudas con Detalles Expandibles -->
                <div class="fv-glass-card ${s.highlight === "aa-aging" ? "v-focus" : ""}" data-v-target="aa-aging" style="display:grid;gap:6px;align-content:start;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="v-label" style="margin:0;color:#fbbf24;">⏱ Intervalos de Deudas (Detalles Expandibles)</span>
                    <span style="font-size:9.5px;color:#93c5fd;">Clic para desplegar ▾</span>
                  </div>

                  ${buckets
                    .map((b) => {
                      const isOpen = s.expandedBucket === b.id;
                      return `
                      <div class="${s.highlight === b.target ? "v-focus" : ""}" data-v-target="${b.target}" style="border-radius:10px;background:${b.tone};border:1.5px solid ${b.border};padding:7px 9px;display:grid;gap:5px;">
                        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                          <div>
                            <strong style="font-size:11px;color:#fff;">${isOpen ? "▾" : "▸"} ${b.label}</strong>
                            <div style="font-size:9.3px;color:#cbd5e1;">${b.count}</div>
                          </div>
                          <strong style="font-family:var(--font-mono);font-size:13px;color:${b.color};">${b.saldo}</strong>
                        </div>
                        ${
                          isOpen
                            ? `<div style="display:grid;gap:3px;padding-top:5px;border-top:1px solid rgba(255,255,255,0.14);font-size:9.8px;">
                                 ${b.rows
                                   .map(
                                     (r) => `
                                   <div style="display:flex;justify-content:space-between;gap:6px;padding:3px 6px;border-radius:6px;background:rgba(4,16,38,0.45);">
                                     <span><strong>${r.client}</strong> · <span style="color:#93c5fd;">${r.doc}</span> (${r.days})</span>
                                     <strong style="font-family:var(--font-mono);color:${b.color};">${r.saldo}</strong>
                                   </div>
                                 `
                                   )
                                   .join("")}
                               </div>`
                            : ""
                        }
                      </div>
                    `;
                    })
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      }

      return `
        <div class="v-app-bar">
          <span>🛡 Alimentos Andinos C.A. · Enlace Seguro con ${s.erp}</span>
          <span class="v-app-bar-user">${
            s.linked ? "● Enlace activo · Solo Lectura (0 cambios fiscales)" : "Configurando enlace…"
          }</span>
        </div>

        <div class="v-grid-2" style="grid-template-columns: 1fr 1.15fr;">
          <div class="v-card ${s.highlight === "pr-erp" ? "v-focus" : ""}" data-v-target="pr-erp" style="display:flex;align-items:center;justify-content:space-between;padding:8px 11px;">
            <span style="font-size:12px;">Sistema enlazado: <strong>${s.erp}</strong></span>
            <span class="v-pill ${s.linked ? "v-pill-green" : "v-pill-amber"}" data-v-target="pr-link">${
              s.linked ? "✓ Enlazado (Solo lectura)" : "Conectando…"
            }</span>
          </div>

          <div class="v-fake-input">
            <span>${s.client}</span>
            <span style="font-size:11px;color:#0056b3;">🔍</span>
          </div>
        </div>

        <div class="v-grid-2">
          <!-- Histórico de movimientos / facturas -->
          <div class="v-card" style="display:grid;gap:6px;align-content:start;">
            <span class="v-label">📄 Histórico de Movimientos (Profit Plus)</span>
            ${
              s.showHistory
                ? `
              <div style="display:grid;gap:5px;font-size:11.2px;">
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#f8fafc;">
                  <span><strong>#FAC-4410</strong> · 05/12 · Despacho Mayorista</span>
                  <strong>$1,850.00</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#f8fafc;">
                  <span><strong>#FAC-4425</strong> · 12/12 · Reposición Secos</span>
                  <strong>$1,240.00</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#f8fafc;">
                  <span><strong>#FAC-4439</strong> · 19/12 · Lote Bebidas</span>
                  <strong>$960.00</strong>
                </div>
              </div>
            `
                : `<div style="font-size:11.5px;color:#64748b;padding:18px 0;text-align:center;">Esperando enlace con Profit Plus…</div>`
            }
          </div>

          <!-- Abonos registrados -->
          <div class="v-card ${s.highlight === "pr-credits" ? "v-focus" : ""}" data-v-target="pr-credits" style="display:grid;gap:6px;align-content:start;">
            <span class="v-label">💳 Abonos Registrados</span>
            ${
              s.showCredits
                ? `
              <div style="display:grid;gap:5px;font-size:11.2px;">
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#ecfdf5;">
                  <span><strong>#AB-912</strong> · 08/12 · Transferencia</span>
                  <strong style="color:#059669;">−$1,000.00</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#ecfdf5;">
                  <span><strong>#AB-928</strong> · 15/12 · Zelle</span>
                  <strong style="color:#059669;">−$850.00</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 7px;border-radius:7px;background:#ecfdf5;">
                  <span><strong>#AB-941</strong> · 21/12 · Pago Móvil</span>
                  <strong style="color:#059669;">−$600.00</strong>
                </div>
              </div>
            `
                : `<div style="font-size:11.5px;color:#64748b;padding:18px 0;text-align:center;">Sincronizando abonos y cobros…</div>`
            }
          </div>
        </div>

        <!-- Estado de cuenta consolidado -->
        <div class="v-card is-dark ${s.highlight === "pr-summary" ? "v-focus" : ""}" data-v-target="pr-summary" style="display:grid;gap:7px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <span class="v-label">📊 Estado de Cuenta Actualizado en Tiempo Real</span>
              <div style="font-size:11.5px;color:#cbd5e1;">
                ${
                  s.showSummary
                    ? "Facturado: <strong>$4,050.00</strong> · Abonado: <strong style='color:#6ee7b7;'>$2,450.00</strong> (60% cobrado)"
                    : "Calculando saldo consolidado desde Profit Plus…"
                }
              </div>
            </div>
            <div style="text-align:right;">
              <span style="display:block;font-size:10px;color:#93c5fd;">SALDO PENDIENTE</span>
              <span class="v-big-num">${s.showSummary ? "$1,600.00" : "—"}</span>
            </div>
          </div>
          <div class="v-bar-track" style="background:rgba(255,255,255,0.14);">
            <div class="v-bar-fill" style="width:${s.showSummary ? 60 : 0}%;background:linear-gradient(90deg,#10b981,#00b4d8);"></div>
          </div>
        </div>
      `;
    },
  },
  {
    id: "control-inventario",
    order: 5,
    company: "FerroTech Industrial",
    title: "Bajo Stock por Proveedor, Niveles de Reposición y Predicción de Consumo",
    rubro: "Ferretería e Insumos",
    phases: [
      { label: "1. Filtros bajo stock", startStep: 0, endStep: 1 },
      { label: "2. Predicción consumo", startStep: 2, endStep: 3 },
      { label: "3. Pedido por proveedor", startStep: 4, endStep: 5 },
      { label: "4. Niveles óptimos", startStep: 6, endStep: 6 },
    ],
    summary:
      "Filtra productos bajo stock por proveedor, analiza los niveles de reposición (Mínimo, Punto de Reorden y Máximo), calcula la predicción de días de consumo restantes y genera la sugerencia de pedido por proveedor.",
    steps: [
      {
        caption: "Paso 1/7 · Panel de inventario FerroTech: muestra todos los SKUs con sus niveles de reposición, proveedor y días de consumo proyectados.",
        target: "ft-filters",
        state: {
          scene: "inventory", stockFilter: "Todos los productos", supplierFilter: "Todos los proveedores",
          scenario: "Demanda normal (1.0x)", mult: 1.0, filterOpen: false, highlight: "ft-filters",
        },
      },
      {
        caption: 'Paso 2/7 · Se aplica el filtro "🔴 Solo bajo stock" para aislar únicamente los artículos que requieren sugerencia de pedido.',
        target: "ft-filters",
        state: {
          scene: "inventory", stockFilter: "🔴 Solo bajo stock", supplierFilter: "Todos los proveedores",
          scenario: "Pico de demanda (+50%)", mult: 1.5, filterOpen: true, highlight: "ft-filters",
        },
      },
      {
        caption: "Paso 3/7 · Predicción de Días de Consumo (Stock ÷ Consumo diario): FER-101 queda con 2.0 días, FER-520 con 3.3 días y FER-204 con 4.2 días.",
        target: "ft-prediction",
        state: {
          scene: "prediction", stockFilter: "🔴 Solo bajo stock", supplierFilter: "Todos los proveedores",
          scenario: "Pico de demanda (+50%)", mult: 1.5, highlight: "ft-prediction",
        },
      },
      {
        caption: "Paso 4/7 · Niveles de Reposición (Actual vs. Mínimo vs. Punto de Reorden vs. Máximo): calcula automáticamente cuánto pedir por cada SKU.",
        target: "ft-levels",
        state: {
          scene: "prediction", stockFilter: "🔴 Solo bajo stock", supplierFilter: "Todos los proveedores",
          scenario: "Pico de demanda (+50%)", mult: 1.5, highlight: "ft-levels",
        },
      },
      {
        caption: "Paso 5/7 · Sugerencia de Pedido Agrupada por Proveedor: separa Válvulas & Fluidos S.A. ($1,080) y Empaques del Norte C.A. ($696).",
        target: "ft-sup-a",
        state: {
          scene: "suppliers", stockFilter: "🔴 Solo bajo stock", supplierFilter: "Válvulas & Fluidos S.A.",
          scenario: "Pico de demanda (+50%)", approvedSupplier: "", highlight: "ft-sup-a",
        },
      },
      {
        caption: 'Paso 6/7 · Se aprueba la sugerencia para "Válvulas & Fluidos S.A." (FER-204 +36 u. y FER-520 +36 u.) directo a compra.',
        target: "ft-approve-btn",
        state: {
          scene: "suppliers", stockFilter: "🔴 Solo bajo stock", supplierFilter: "Válvulas & Fluidos S.A.",
          scenario: "Pico de demanda (+50%)", approvedSupplier: "Válvulas & Fluidos S.A.", highlight: "ft-approve-btn",
        },
      },
      {
        caption: "Paso 7/7 · Resultado final: niveles de reposición cubiertos (15–20 días de consumo) y baja rotación (FER-309) bloqueada para proteger caja.",
        target: "ft-final",
        state: {
          scene: "optimized", stockFilter: "Todos los productos", supplierFilter: "Todos los proveedores",
          scenario: "Pico de demanda (+50%)", highlight: "ft-final",
        },
      },
    ],
    render(s) {
      const items = [
        { sku: "FER-101", name: "Empaque Industrial 500u", supplier: "Empaques del Norte C.A.", stock: 12, min: 25, reorder: 35, max: 60, daily: 4.0, suggest: 48, cost: 14.5, low: true },
        { sku: "FER-204", name: 'Válvula Bronce 1/2"', supplier: "Válvulas & Fluidos S.A.", stock: 14, min: 20, reorder: 28, max: 50, daily: 2.2, suggest: 36, cost: 11.0, low: true },
        { sku: "FER-520", name: 'Brida Acero 2"', supplier: "Válvulas & Fluidos S.A.", stock: 9, min: 18, reorder: 25, max: 45, daily: 1.8, suggest: 36, cost: 19.0, low: true },
        { sku: "FER-415", name: "Breaker Trifásico 40A", supplier: "ElectroIndustrial S.A.", stock: 46, min: 20, reorder: 28, max: 55, daily: 2.5, suggest: 0, cost: 22.0, low: false },
        { sku: "FER-309", name: "Tornillo Especial Ed. Ant.", supplier: "Fijaciones Centro C.A.", stock: 72, min: 12, reorder: 18, max: 35, daily: 0.15, suggest: 0, cost: 6.5, low: false, slow: true },
      ];

      const mult = s.mult || 1.5;
      let inner = "";

      if (s.scene === "inventory") {
        const onlyLow = s.stockFilter.includes("bajo stock");
        const visible = items.filter((i) => !onlyLow || i.low);
        inner = `
          <div class="fv-glass-card" style="display:grid;gap:6px;flex:1;align-content:start;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="v-label" style="margin:0;color:#7dd3fc;">📦 Inventario y Niveles de Reposición (${visible.length} SKUs)</span>
              <span class="v-pill ${onlyLow ? "v-pill-red" : "v-pill-blue"}">${s.stockFilter}</span>
            </div>

            <div style="display:grid;grid-template-columns:68px 1.25fr 1fr 110px 84px 72px;gap:6px;padding:5px 8px;border-radius:7px;background:rgba(255,255,255,0.08);font-size:9.2px;font-weight:800;color:#93c5fd;text-transform:uppercase;">
              <span>SKU</span><span>Producto</span><span>Proveedor</span><span>Act / Mín / Máx</span><span>Días Cons.</span><span style="text-align:right;">Sugerido</span>
            </div>

            <div style="display:grid;gap:5px;font-size:10.3px;">
              ${visible
                .map((it) => {
                  const days = it.daily * mult > 0 ? it.stock / (it.daily * mult) : 99;
                  return `
                  <div style="display:grid;grid-template-columns:68px 1.25fr 1fr 110px 84px 72px;gap:6px;align-items:center;padding:6px 8px;border-radius:8px;background:${
                    it.low ? "rgba(239,68,68,0.16)" : "rgba(255,255,255,0.05)"
                  };border:1px solid ${it.low ? "rgba(239,68,68,0.4)" : "rgba(255,255,255,0.08)"};">
                    <strong style="font-family:var(--font-mono);color:#7dd3fc;">${it.sku}</strong>
                    <strong style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.name}</strong>
                    <span style="color:#cbd5e1;font-size:9.6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${it.supplier}</span>
                    <span style="font-family:var(--font-mono);font-size:9.8px;"><strong>${it.stock}</strong> / ${it.min} / ${it.max}</span>
                    <strong style="font-family:var(--font-mono);color:${days <= 5 ? "#fca5a5" : "#6ee7b7"};">${days > 99 ? "+99 d" : `${days.toFixed(1)} d`}</strong>
                    <strong style="text-align:right;font-family:var(--font-mono);color:${it.suggest ? "#fcd34d" : "#94a3b8"};">${it.suggest ? `+${it.suggest} u.` : "0"}</strong>
                  </div>
                `;
                })
                .join("")}
            </div>
          </div>
        `;
      } else if (s.scene === "prediction") {
        const lowItems = items.filter((i) => i.low);
        inner = `
          <div class="v-grid-2" style="grid-template-columns:1.05fr 0.95fr;flex:1;">
            <!-- Predicción de Días de Consumo -->
            <div class="fv-glass-card ${s.highlight === "ft-prediction" ? "v-focus" : ""}" data-v-target="ft-prediction" style="display:grid;gap:7px;align-content:start;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="v-label" style="margin:0;color:#fbbf24;">⏱ Predicción de Días de Consumo</span>
                <span class="v-pill v-pill-amber">Pico +50%</span>
              </div>
              <div style="font-size:9.8px;color:#cbd5e1;background:rgba(255,255,255,0.06);padding:5px 8px;border-radius:7px;">
                Fórmula: <strong>Stock actual ÷ (Consumo diario × 1.5) = Días hasta quiebre</strong>
              </div>
              <div style="display:grid;gap:6px;font-size:10.5px;">
                ${lowItems
                  .map((it) => {
                    const eff = it.daily * 1.5;
                    const days = it.stock / eff;
                    return `
                    <div style="padding:7px 9px;border-radius:9px;background:rgba(239,68,68,0.18);border:1px solid rgba(239,68,68,0.45);display:grid;gap:3px;">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${it.sku} · ${it.name}</strong>
                        <strong style="font-family:var(--font-mono);color:#fca5a5;">${days.toFixed(1)} días</strong>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:9.5px;color:#fecaca;">
                        <span>${it.stock} u. ÷ ${eff.toFixed(1)} u/día</span>
                        <span>⚠ Quiebre estimado en ${Math.ceil(days)}d</span>
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
            </div>

            <!-- Niveles de Reposición -->
            <div class="fv-glass-card ${s.highlight === "ft-levels" ? "v-focus" : ""}" data-v-target="ft-levels" style="display:grid;gap:7px;align-content:start;">
              <span class="v-label" style="margin:0;color:#7dd3fc;">📏 Niveles de Reposición por SKU</span>
              <div style="display:grid;gap:8px;font-size:10.3px;">
                ${lowItems
                  .map((it) => {
                    const pct = Math.round((it.stock / it.max) * 100);
                    return `
                    <div style="display:grid;gap:4px;">
                      <div style="display:flex;justify-content:space-between;">
                        <strong>${it.sku}</strong>
                        <span style="color:#fcd34d;font-family:var(--font-mono);">Pedir +${it.suggest} u.</span>
                      </div>
                      <div class="v-bar-track" style="height:10px;background:rgba(255,255,255,0.12);position:relative;">
                        <div class="v-bar-fill" style="width:${pct}%;background:#ef4444;"></div>
                      </div>
                      <div style="display:flex;justify-content:space-between;font-size:9.2px;color:#93c5fd;">
                        <span>Actual: <strong style="color:#fff;">${it.stock}</strong></span>
                        <span>Mín: ${it.min}</span>
                        <span>Reorden: ${it.reorder}</span>
                        <span>Máx: <strong style="color:#6ee7b7;">${it.max}</strong></span>
                      </div>
                    </div>
                  `;
                  })
                  .join("")}
              </div>
              <div style="margin-top:auto;font-size:9.8px;color:#cbd5e1;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">
                Cantidad sugerida = Nivel Máximo − Stock actual para recuperar 15+ días de cobertura.
              </div>
            </div>
          </div>
        `;
      } else if (s.scene === "suppliers") {
        const isApproved = s.approvedSupplier === "Válvulas & Fluidos S.A.";
        inner = `
          <div class="v-grid-2" style="grid-template-columns:1.05fr 0.95fr;flex:1;">
            <!-- Proveedor 1 -->
            <div class="fv-glass-card ${s.highlight === "ft-sup-a" ? "v-focus" : ""}" data-v-target="ft-sup-a" style="display:grid;gap:7px;align-content:start;border-color:rgba(0,180,216,0.5);">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="v-label" style="margin:0;color:#7dd3fc;">🏭 Proveedor · Válvulas & Fluidos S.A.</span>
                <span class="v-pill v-pill-red">2 SKUs críticos</span>
              </div>
              <div style="display:grid;gap:5px;font-size:10.5px;">
                <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span><strong>FER-204</strong> · Válvula 1/2" (4.2d)</span>
                  <strong style="color:#fcd34d;">+36 u. · $396</strong>
                </div>
                <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span><strong>FER-520</strong> · Brida 2" (3.3d)</span>
                  <strong style="color:#fcd34d;">+36 u. · $684</strong>
                </div>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;padding-top:4px;">
                <span style="font-size:10.5px;color:#93c5fd;">Total sugerido proveedor</span>
                <span class="v-big-num" style="font-size:19px;">$1,080.00</span>
              </div>
              <button type="button" class="v-fake-btn is-amber ${s.highlight === "ft-approve-btn" ? "v-focus" : ""}" data-v-target="ft-approve-btn">
                ${isApproved ? "✓ Sugerencia #PED-2026-18 Aprobada" : "Aprobar Sugerencia de Pedido"}
              </button>
              ${isApproved ? `<div class="v-toast-banner">✓ Pedido enviado a Válvulas & Fluidos S.A.</div>` : ""}
            </div>

            <!-- Proveedor 2 -->
            <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="v-label" style="margin:0;color:#fbbf24;">🏭 Proveedor · Empaques del Norte C.A.</span>
                <span class="v-pill v-pill-amber">1 SKU crítico</span>
              </div>
              <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);font-size:10.5px;">
                <span><strong>FER-101</strong> · Empaque 500u (2.0d)</span>
                <strong style="color:#fcd34d;">+48 u. · $696</strong>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:baseline;">
                <span style="font-size:10.5px;color:#93c5fd;">Total sugerido proveedor</span>
                <strong style="font-family:var(--font-mono);font-size:16px;color:#fff;">$696.00</strong>
              </div>
              <div style="margin-top:auto;padding:7px 9px;border-radius:8px;background:rgba(245,158,11,0.14);border:1px solid rgba(245,158,11,0.35);font-size:10px;color:#fde68a;">
                <strong>🟡 Compra frenada automáticamente:</strong> FER-309 (Fijaciones Centro) tiene +99 días de inventario estancado ($468).
              </div>
            </div>
          </div>
        `;
      } else {
        inner = `
          <div class="fv-glass-card ${s.highlight === "ft-final" ? "v-focus" : ""}" data-v-target="ft-final" style="display:grid;gap:8px;flex:1;align-content:start;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="v-label" style="margin:0;color:#6ee7b7;">✓ Cobertura Predictiva Post-Reposición</span>
              <span class="v-pill v-pill-green">0 quiebres proyectados</span>
            </div>
            <div class="v-grid-3">
              <div class="fv-glass-card" style="background:rgba(16,185,129,0.14);border-color:rgba(16,185,129,0.4);">
                <span class="v-label" style="color:#6ee7b7;">FER-101 · Empaque</span>
                <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#fff;">60 u. · 10.0 d</div>
                <span style="font-size:9.5px;color:#a7f3d0;">🟢 Nivel óptimo</span>
              </div>
              <div class="fv-glass-card" style="background:rgba(16,185,129,0.14);border-color:rgba(16,185,129,0.4);">
                <span class="v-label" style="color:#6ee7b7;">FER-204 · Válvula</span>
                <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#fff;">50 u. · 15.2 d</div>
                <span style="font-size:9.5px;color:#a7f3d0;">🟢 Nivel óptimo</span>
              </div>
              <div class="fv-glass-card" style="background:rgba(16,185,129,0.14);border-color:rgba(16,185,129,0.4);">
                <span class="v-label" style="color:#6ee7b7;">FER-520 · Brida</span>
                <div style="font-family:var(--font-mono);font-size:16px;font-weight:800;color:#fff;">45 u. · 16.7 d</div>
                <span style="font-size:9.5px;color:#a7f3d0;">🟢 Nivel óptimo</span>
              </div>
            </div>
            <div style="padding:8px 10px;border-radius:10px;background:rgba(255,255,255,0.06);font-size:10.8px;color:#cbd5e1;display:flex;justify-content:space-between;align-items:center;">
              <span>Sugerencias agrupadas por proveedor + niveles de reposición + predicción de días de consumo en un solo panel.</span>
              <strong style="color:#fcd34d;white-space:nowrap;">$1,776 optimizados</strong>
            </div>
          </div>
        `;
      }

      return `
        <div class="fv-shell is-dark">
          <aside class="fv-sidebar">
            <div class="fv-rail-icon ${s.scene === "inventory" ? "is-active" : ""}" title="Bajo Stock">📦</div>
            <div class="fv-rail-icon ${s.scene === "prediction" ? "is-active" : ""}" title="Predicción Consumo">⏱</div>
            <div class="fv-rail-icon ${s.scene === "suppliers" ? "is-active" : ""}" title="Pedido por Proveedor">🏭</div>
            <div class="fv-rail-icon ${s.scene === "optimized" ? "is-active" : ""}" title="Óptimo">✓</div>
          </aside>

          <div class="fv-main">
            <div class="fv-topbar">
              <div class="fv-filter-row ${s.highlight === "ft-filters" ? "v-focus" : ""}" data-v-target="ft-filters" style="position:relative;">
                <span class="fv-filter-pill">🔎 ${s.stockFilter} ▾</span>
                <span class="fv-filter-pill">🏭 ${s.supplierFilter} ▾</span>
                <span class="fv-filter-pill">⚡ ${s.scenario} ▾</span>
                ${
                  s.filterOpen
                    ? `<div style="position:absolute;top:29px;left:0;z-index:20;background:#0a2244;border:1.5px solid #00b4d8;border-radius:10px;padding:6px;color:#fff;font-size:10px;min-width:205px;box-shadow:0 12px 28px rgba(0,0,0,0.45);">
                         <div style="color:#7dd3fc;font-weight:800;margin-bottom:3px;">FILTRO DE STOCK</div>
                         <div style="padding:2px 6px;">Todos los productos</div>
                         <div style="padding:2px 6px;border-radius:4px;background:rgba(239,68,68,0.28);color:#fecaca;font-weight:700;">✓ 🔴 Solo bajo stock (Sugerir pedido)</div>
                         <div style="padding:2px 6px;">🟡 Baja rotación (+60 días)</div>
                         <div style="padding:2px 6px;">🟢 Nivel óptimo</div>
                       </div>`
                    : ""
                }
              </div>
              <span class="v-pill v-pill-blue">FerroTech Industrial</span>
            </div>

            ${inner}
          </div>
        </div>
      `;
    },
  },
];

/* ==================== Single-Video YouTube-Style Player Engine ==================== */
const VIRTUAL_W = 840;
const VIRTUAL_H = 472;
const STEP_DURATION_MS = 3800;
const SPEEDS = [1, 1.5, 2];

const activeIndex = getInitialVideoIndex();
let currentStep = 0;
let isPlaying = true;
let isEnded = false;
let speedIdx = 0;
let stepTimer = null;
let typewriterTimers = [];

function getInitialVideoIndex() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get("branch");
  const idx = VIDEO_CATALOG.findIndex((v) => v.id === requested);
  return idx >= 0 ? idx : 0;
}

function formatSec(sec) {
  const s = Math.max(0, Math.round(sec));
  return `00:${String(s).padStart(2, "0")}`;
}

function buildWhatsAppUrl(msg) {
  return `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(msg)}`;
}

function clearTypewriters() {
  typewriterTimers.forEach((t) => clearInterval(t));
  typewriterTimers = [];
}

/* Animates real character-by-character typing with blinking cursor caret */
function runTypewriters() {
  clearTypewriters();
  const stage = document.getElementById("cinemaStage");
  if (!stage) return;
  const speed = SPEEDS[speedIdx];
  const charMs = Math.max(24, Math.round(62 / speed));

  stage.querySelectorAll("[data-typewriter]").forEach((el) => {
    const fullText = el.getAttribute("data-typewriter") || "";
    let i = 0;
    el.innerHTML = `<span class="v-type-caret"></span>`;
    const timer = setInterval(() => {
      if (!isPlaying) return;
      i += 1;
      const slice = fullText.slice(0, i);
      el.innerHTML = `${slice.replace(/</g, "&lt;")}${i < fullText.length ? '<span class="v-type-caret"></span>' : ""}`;
      if (i >= fullText.length) {
        clearInterval(timer);
      }
    }, charMs);
    typewriterTimers.push(timer);
  });
}

function fitCinemaCanvas() {
  const viewport = document.getElementById("cinemaViewport");
  const scaler = document.getElementById("cinemaCanvasScaler");
  if (!viewport || !scaler) return;

  const vpW = viewport.clientWidth || 360;
  const vpH = viewport.clientHeight || 202;
  const scale = Math.min(vpW / VIRTUAL_W, vpH / VIRTUAL_H);
  scaler.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
}

function getVirtualCenter(el, root) {
  let x = el.offsetWidth * 0.68;
  let y = el.offsetHeight * 0.58;
  let cur = el;
  while (cur && cur !== root) {
    x += cur.offsetLeft;
    y += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return {
    x: Math.max(20, Math.min(VIRTUAL_W - 36, x)),
    y: Math.max(20, Math.min(VIRTUAL_H - 36, y)),
  };
}

function moveCursorToTarget(targetKey) {
  const scaler = document.getElementById("cinemaCanvasScaler");
  const cursor = document.getElementById("cinemaCursor");
  const ripple = document.getElementById("cursorRipple");
  if (!scaler || !cursor) return;

  const targetEl = scaler.querySelector(`[data-v-target="${targetKey}"]`);
  if (!targetEl) return;

  const { x, y } = getVirtualCenter(targetEl, scaler);
  cursor.style.left = `${x}px`;
  cursor.style.top = `${y}px`;

  if (ripple) {
    ripple.classList.remove("is-clicking");
    void ripple.offsetWidth;
    setTimeout(() => ripple.classList.add("is-clicking"), 420);
  }
}

function renderStep() {
  const video = VIDEO_CATALOG[activeIndex];
  const branch = sortedBranches.find((b) => b.id === video.id);
  const stepObj = video.steps[currentStep];
  const totalSteps = video.steps.length;

  document.title = `Video 0${video.order} · ${video.company} — EnlacApp`;

  const stage = document.getElementById("cinemaStage");
  const titleBar = document.getElementById("cinemaTitleBar");
  const stepPill = document.getElementById("captionStepPill");
  const captionText = document.getElementById("cinemaCaptionText");
  const progressFill = document.getElementById("cinemaProgressFill");
  const progressTrack = document.getElementById("cinemaProgressTrack");
  const timerEl = document.getElementById("cinemaTimer");
  const stateBadge = document.getElementById("cinemaStateBadge");
  const playBtn = document.getElementById("btnPlayPause");
  const endOverlay = document.getElementById("cinemaEndOverlay");
  const endText = document.getElementById("cinemaEndText");

  if (titleBar) {
    titleBar.textContent = `REC ● 0${video.order} · ${video.company} — ${video.title}`;
  }

  const phasesBar = document.getElementById("cinemaPhasesBar");
  if (phasesBar && video.phases) {
    phasesBar.classList.toggle("is-4-phases", video.phases.length === 4);
    phasesBar.innerHTML = video.phases
      .map((ph, idx) => {
        const isActive = currentStep >= ph.startStep && currentStep <= ph.endStep;
        const isDone = currentStep > ph.endStep;
        return `
          <button
            type="button"
            class="cinema-phase-pill ${isActive ? "is-active" : isDone ? "is-done" : ""}"
            role="tab"
            aria-selected="${isActive ? "true" : "false"}"
            data-jump-phase="${ph.startStep}"
            title="Ir a ${ph.label}"
          >
            ${isDone ? "✓ " : ""}${ph.label}
          </button>
        `;
      })
      .join("");

    phasesBar.querySelectorAll("[data-jump-phase]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentStep = Number(btn.dataset.jumpPhase) || 0;
        isEnded = false;
        isPlaying = true;
        renderStep();
        scheduleNextStep();
      });
    });
  }
  if (stage) {
    stage.innerHTML = video.render(stepObj.state);
    runTypewriters();
  }
  if (stepPill) {
    stepPill.textContent = `Paso ${currentStep + 1} / ${totalSteps}`;
  }
  if (captionText) {
    captionText.textContent = stepObj.caption;
  }

  const pct = Math.round(((currentStep + 1) / totalSteps) * 100);
  if (progressFill) progressFill.style.width = `${pct}%`;
  if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(pct));

  const totalSec = Math.round((totalSteps * STEP_DURATION_MS) / 1000);
  const elapsedSec = Math.round(((currentStep + 1) * STEP_DURATION_MS) / 1000);
  if (timerEl) timerEl.textContent = `${formatSec(elapsedSec)} / ${formatSec(totalSec)}`;

  if (stateBadge) {
    stateBadge.textContent = isEnded
      ? "FINALIZADO"
      : isPlaying
      ? "REPRODUCIENDO"
      : "PAUSADO";
    stateBadge.classList.toggle("is-paused", !isPlaying && !isEnded);
    stateBadge.classList.toggle("is-ended", isEnded);
  }
  if (playBtn) {
    playBtn.textContent = isEnded
      ? "↻ Repetir"
      : isPlaying
      ? "⏸ Pausar"
      : "▶ Reproducir";
  }

  if (endOverlay) endOverlay.hidden = !isEnded;
  if (endText) {
    endText.textContent = `Has visto el proceso completo de ${video.company}. Puedes repetir este video o probar el simulador interactivo.`;
  }

  const demoUrl = `./demo.html?branch=${encodeURIComponent(video.id)}`;
  const topTryBtn = document.getElementById("openInteractiveDemoBtn");
  const overlayTryBtn = document.getElementById("btnOverlayTryDemo");
  if (topTryBtn) topTryBtn.href = demoUrl;
  if (overlayTryBtn) overlayTryBtn.href = demoUrl;

  const waUrl = buildWhatsAppUrl(
    branch?.ctaMessage || `Hola EnlacApp, vi el video demo de ${video.company} y quiero cotizar.`
  );
  const waBtn = document.getElementById("videoWhatsappBtn");
  if (waBtn) waBtn.href = waUrl;

  const details = document.getElementById("videoActiveDetails");
  if (details) {
    details.innerHTML = `
      <div>
        <h2>0${video.order} · ${video.company} — ${video.title}</h2>
        <p>${video.summary}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:0.6rem;">
        <a href="${demoUrl}" class="btn btn-amber btn-sm">⚡ Probarlo yo mismo</a>
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Cotizar este modelo →</a>
      </div>
    `;
  }

  requestAnimationFrame(() => {
    fitCinemaCanvas();
    moveCursorToTarget(stepObj.target);
  });
}

function scheduleNextStep() {
  clearTimeout(stepTimer);
  if (!isPlaying) return;

  const speed = SPEEDS[speedIdx];
  const delay = Math.round(STEP_DURATION_MS / speed);
  const video = VIDEO_CATALOG[activeIndex];

  stepTimer = setTimeout(() => {
    if (currentStep < video.steps.length - 1) {
      currentStep += 1;
      renderStep();
      scheduleNextStep();
    } else {
      isPlaying = false;
      isEnded = true;
      renderStep();
    }
  }, delay);
}

function restartVideo() {
  currentStep = 0;
  isPlaying = true;
  isEnded = false;
  renderStep();
  scheduleNextStep();
}

function renderPlaylist() {
  const list = document.getElementById("videoPlaylist");
  if (!list) return;
  list.innerHTML = VIDEO_CATALOG.map((v, idx) => {
    const isCurrent = idx === activeIndex;
    const href = `./videos.html?branch=${encodeURIComponent(v.id)}`;
    const dur = formatSec((v.steps.length * STEP_DURATION_MS) / 1000);
    if (isCurrent) {
      return `
        <div class="playlist-card is-active" aria-current="true">
          <span class="playlist-thumb">▶</span>
          <span>
            <strong>${v.company} · ${v.title}</strong>
            <small>${v.rubro} · Reproduciendo en esta pestaña</small>
          </span>
          <span class="playlist-ext">Actual</span>
        </div>
      `;
    }
    return `
      <a class="playlist-card" href="${href}" target="_blank" rel="noopener noreferrer">
        <span class="playlist-thumb">0${v.order}</span>
        <span>
          <strong>${v.company} · ${v.title}</strong>
          <small>${v.rubro} · ${dur}</small>
        </span>
        <span class="playlist-ext" title="Abrir en pestaña individual">↗</span>
      </a>
    `;
  }).join("");
}

function syncFullscreenUi() {
  const fsBtn = document.getElementById("btnFullscreen");
  const landBtn = document.getElementById("btnLandscape");
  const isNativeFs = Boolean(document.fullscreenElement);
  const isCssFs = document.body.classList.contains("is-cinema-fullscreen");
  const isLandscape = document.body.classList.contains("is-cinema-landscape");
  const anyFs = isNativeFs || isCssFs;

  if (fsBtn) {
    fsBtn.classList.toggle("is-active", anyFs);
    fsBtn.textContent = anyFs ? "✕ Salir" : "⛶";
    fsBtn.setAttribute("aria-label", anyFs ? "Salir de pantalla completa" : "Pantalla completa");
  }
  if (landBtn) {
    landBtn.classList.toggle("is-active", isLandscape);
    landBtn.textContent = isLandscape ? "✕ Vertical" : "↻ Horizontal";
  }

  requestAnimationFrame(() => {
    fitCinemaCanvas();
    setTimeout(fitCinemaCanvas, 120);
  });
}

async function toggleFullscreen() {
  const frame = document.getElementById("cinemaFrame");
  if (!frame) return;

  document.body.classList.remove("is-cinema-landscape");
  const isNativeFs = Boolean(document.fullscreenElement);
  const isCssFs = document.body.classList.contains("is-cinema-fullscreen");

  if (isNativeFs) {
    try {
      await document.exitFullscreen();
      if (screen.orientation?.unlock) screen.orientation.unlock();
    } catch {}
    document.body.classList.remove("is-cinema-fullscreen");
    syncFullscreenUi();
    return;
  }

  if (isCssFs) {
    document.body.classList.remove("is-cinema-fullscreen");
    syncFullscreenUi();
    return;
  }

  if (frame.requestFullscreen) {
    try {
      await frame.requestFullscreen();
      if (window.innerWidth <= 900 && screen.orientation?.lock) {
        try {
          await screen.orientation.lock("landscape");
        } catch {}
      }
      syncFullscreenUi();
      return;
    } catch {}
  }

  document.body.classList.add("is-cinema-fullscreen");
  syncFullscreenUi();
}

async function toggleLandscapeMode() {
  if (document.fullscreenElement) {
    try {
      await document.exitFullscreen();
    } catch {}
  }
  document.body.classList.remove("is-cinema-fullscreen");
  document.body.classList.toggle("is-cinema-landscape");
  syncFullscreenUi();
}

function bindControls() {
  document.getElementById("btnPlayPause")?.addEventListener("click", () => {
    if (isEnded) {
      restartVideo();
      return;
    }
    isPlaying = !isPlaying;
    renderStep();
    if (isPlaying) scheduleNextStep();
    else clearTimeout(stepTimer);
  });

  document.getElementById("btnReplay")?.addEventListener("click", restartVideo);
  document.getElementById("btnOverlayReplay")?.addEventListener("click", restartVideo);

  document.getElementById("btnSpeed")?.addEventListener("click", (e) => {
    speedIdx = (speedIdx + 1) % SPEEDS.length;
    e.target.textContent = `${SPEEDS[speedIdx]}x`;
    if (isPlaying) scheduleNextStep();
  });

  document.getElementById("btnFullscreen")?.addEventListener("click", toggleFullscreen);
  document.getElementById("btnLandscape")?.addEventListener("click", toggleLandscapeMode);

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement) {
      document.body.classList.remove("is-cinema-fullscreen");
      try {
        if (screen.orientation?.unlock) screen.orientation.unlock();
      } catch {}
    }
    syncFullscreenUi();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.body.classList.remove("is-cinema-fullscreen", "is-cinema-landscape");
      syncFullscreenUi();
    }
  });

  document.getElementById("cinemaProgressTrack")?.addEventListener("click", (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(0.999, (e.clientX - rect.left) / rect.width));
    const total = VIDEO_CATALOG[activeIndex].steps.length;
    currentStep = Math.floor(ratio * total);
    isEnded = false;
    renderStep();
    if (isPlaying) scheduleNextStep();
  });

  const viewport = document.getElementById("cinemaViewport");
  if (viewport && "ResizeObserver" in window) {
    new ResizeObserver(fitCinemaCanvas).observe(viewport);
  }
  window.addEventListener("resize", fitCinemaCanvas);
  window.addEventListener("orientationchange", () => setTimeout(fitCinemaCanvas, 150));
}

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

function applyTheme() {
  const { theme, logoPath } = SITE_CONFIG;
  const root = document.documentElement;
  if (theme) {
    root.style.setProperty("--primary-blue", theme.primaryBlue);
    root.style.setProperty("--tech-cyan", theme.techCyan);
    root.style.setProperty("--amber-accent", theme.amberAccent);
    root.style.setProperty("--deep-navy", theme.deepNavy);
    root.style.setProperty("--light-bg", theme.lightBg);
    root.style.setProperty("--surface-white", theme.surfaceWhite);
  }
  const logo = document.getElementById("videoHeaderLogo");
  if (logo && logoPath) logo.src = logoPath;
}

applyTheme();
initMobileDrawer();
bindControls();
renderPlaylist();
renderStep();
scheduleNextStep();
