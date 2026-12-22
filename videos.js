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
    title: "Consola Operativa de Despacho: Chofer, Destino y Estatus",
    rubro: "Repuestos Automotrices",
    phases: [
      { label: "Fase 1 · Chofer y destino", startStep: 0, endStep: 2 },
      { label: "Fase 2 · Carga y precinto", startStep: 3, endStep: 4 },
      { label: "Fase 3 · Despachado y KPIs", startStep: 5, endStep: 6 },
    ],
    summary:
      "Proceso logístico real: el operador asigna chofer, placa y destino a un lote, cambia su estatus por En proceso de despacho → En proceso de carga → Despachado y el dashboard actualiza cantidades exactas.",
    steps: [
      {
        caption: "Paso 1/7 · El operador Luis Ramírez abre la consola operativa y selecciona LOT-406 (Batería 12V · 30 u.).",
        target: "op-lot",
        state: {
          driver: "", plate: "", dest: "", typingField: null,
          status: "despacho", desp: 42, carga: 55, done: 32, sealed: false, highlight: "op-lot",
        },
      },
      {
        caption: 'Paso 2/7 · Escribe el nombre del chofer asignado: "Carlos Méndez" y vehículo "NPR · Placa A48-KL2".',
        target: "op-driver",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "", typingField: "driver",
          status: "despacho", desp: 42, carga: 55, done: 32, sealed: false, highlight: "op-driver",
        },
      },
      {
        caption: 'Paso 3/7 · Ingresa el destino exacto: "Zona Industrial I · Galpón 4" y registra el lote en despacho (72 u.).',
        target: "op-dest",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "Zona Industrial I · Galpón 4", typingField: "dest",
          status: "despacho", desp: 72, carga: 55, done: 32, sealed: false, highlight: "op-dest",
        },
      },
      {
        caption: 'Paso 4/7 · El camión llega al muelle: el operador cambia el estatus a "🚚 En proceso de carga" (Carga: 85 u.).',
        target: "op-status",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "Zona Industrial I · Galpón 4", typingField: null,
          status: "carga", desp: 42, carga: 85, done: 32, sealed: false, highlight: "op-status",
        },
      },
      {
        caption: "Paso 5/7 · Verifica las 30 unidades cargadas en el camión NPR y coloca el precinto #PR-902.",
        target: "lane-carga",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "Zona Industrial I · Galpón 4", typingField: null,
          status: "carga", desp: 42, carga: 85, done: 32, sealed: true, highlight: "lane-carga",
        },
      },
      {
        caption: 'Paso 6/7 · El operador cambia el estatus final a "✅ Despachado" — se emite la guía de salida a las 10:42 AM.',
        target: "lane-done",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "Zona Industrial I · Galpón 4", typingField: null,
          status: "despachado", desp: 42, carga: 55, done: 62, sealed: true, highlight: "lane-done",
        },
      },
      {
        caption: "Paso 7/7 · Resultado final: el Dashboard muestra exactamente cuántas unidades hay en cada etapa en vivo.",
        target: "log-kpi",
        state: {
          driver: "Carlos Méndez", plate: "NPR · A48-KL2", dest: "Zona Industrial I · Galpón 4", typingField: null,
          status: "despachado", desp: 42, carga: 55, done: 62, sealed: true, highlight: "log-kpi",
        },
      },
    ],
    render(s) {
      const total = s.desp + s.carga + s.done;
      const p1 = Math.round((s.desp / total) * 100);
      const p2 = Math.round((s.carga / total) * 100);
      const p3 = 100 - p1 - p2;
      const statusText =
        s.status === "despacho"
          ? "📦 En proceso de despacho"
          : s.status === "carga"
          ? "🚚 En proceso de carga"
          : "✅ Despachado (Guía emitida)";

      return `
        <div class="v-app-bar">
          <span>🚚 DistriPartes Express · Consola Operativa de Despacho</span>
          <span class="v-app-bar-user">Operador: Luis Ramírez · Turno Mañana</span>
        </div>

        <div class="v-grid-2" style="grid-template-columns: 330px minmax(0, 1fr);">
          <!-- Ficha operativa que manipula el operador -->
          <div class="v-card is-dark" style="display:grid;gap:7px;">
            <span class="v-label">📋 Ficha Operativa de Lote</span>
            <div class="v-fake-input ${s.highlight === "op-lot" ? "v-focus" : ""}" data-v-target="op-lot">
              <span>LOT-406 · Batería 12V (30 u.)</span>
              <span>▾</span>
            </div>
            <div class="v-grid-2" style="gap:6px;">
              <div class="v-field-row">
                <label>Chofer asignado</label>
                <div class="v-fake-input ${s.highlight === "op-driver" ? "v-focus" : ""}" data-v-target="op-driver">
                  <span ${s.typingField === "driver" ? `data-typewriter="${s.driver}"` : ""}>${
                    s.typingField === "driver" ? "" : s.driver || "Asignar chofer…"
                  }</span>
                </div>
              </div>
              <div class="v-field-row">
                <label>Vehículo / Placa</label>
                <div class="v-fake-input"><span>${s.plate || "—"}</span></div>
              </div>
            </div>
            <div class="v-field-row">
              <label>Destino de entrega</label>
              <div class="v-fake-input ${s.highlight === "op-dest" ? "v-focus" : ""}" data-v-target="op-dest">
                <span ${s.typingField === "dest" ? `data-typewriter="${s.dest}"` : ""}>${
                  s.typingField === "dest" ? "" : s.dest || "Escribir destino…"
                }</span>
              </div>
            </div>
            <div class="v-field-row">
              <label>Estatus operativo (lista desplegable)</label>
              <div class="v-fake-input ${s.highlight === "op-status" ? "v-focus" : ""}" data-v-target="op-status" style="border-color:#f59e0b;">
                <span>${statusText}</span>
                <span>▾</span>
              </div>
            </div>
            ${s.sealed ? `<div class="v-toast-banner">✓ Precinto #PR-902 verificado · Chofer: ${s.driver}</div>` : ""}
          </div>

          <!-- Derecha: Dashboard de cantidades exactas + 3 carriles -->
          <div style="display:grid;gap:9px;align-content:start;">
            <div class="v-grid-3 ${s.highlight === "log-kpi" ? "v-focus" : ""}" data-v-target="log-kpi">
              <div class="v-card" style="border-top:3px solid #d97706;padding:9px;">
                <span class="v-label">📦 Despacho</span>
                <div class="v-big-num">${s.desp} u.</div>
              </div>
              <div class="v-card" style="border-top:3px solid #0056b3;padding:9px;">
                <span class="v-label">🚚 En carga</span>
                <div class="v-big-num">${s.carga} u.</div>
              </div>
              <div class="v-card" style="border-top:3px solid #059669;padding:9px;">
                <span class="v-label">✅ Despachado</span>
                <div class="v-big-num">${s.done} u.</div>
              </div>
            </div>

            <div class="v-grid-3">
              <div class="v-card" style="background:#fffbeb;padding:9px;">
                <span class="v-label" style="color:#b45309;">En despacho</span>
                <div style="font-size:11px;color:#475569;">LOT-401 (24 u.)<br/>LOT-402 (18 u.)</div>
                ${
                  s.status === "despacho" && s.desp > 42
                    ? `<div style="margin-top:5px;padding:5px;border-radius:7px;background:#fff;border:1.5px solid #d97706;font-size:10.5px;"><strong>LOT-406 (30 u.)</strong><br/>${s.driver}</div>`
                    : ""
                }
              </div>

              <div class="v-card ${s.highlight === "lane-carga" ? "v-focus" : ""}" data-v-target="lane-carga" style="background:#eff6ff;padding:9px;">
                <span class="v-label" style="color:#0056b3;">En carga</span>
                <div style="font-size:11px;color:#475569;">LOT-403 (15 u.)<br/>LOT-404 (40 u.)</div>
                ${
                  s.status === "carga"
                    ? `<div style="margin-top:5px;padding:5px;border-radius:7px;background:#fff;border:1.5px solid #0056b3;font-size:10.5px;"><strong>LOT-406 (30 u.)</strong><br/>${s.driver} · ${s.plate}</div>`
                    : ""
                }
              </div>

              <div class="v-card ${s.highlight === "lane-done" ? "v-focus" : ""}" data-v-target="lane-done" style="background:#ecfdf5;padding:9px;">
                <span class="v-label" style="color:#059669;">Despachado</span>
                <div style="font-size:11px;color:#475569;">LOT-405 (32 u.)</div>
                ${
                  s.status === "despachado"
                    ? `<div style="margin-top:5px;padding:5px;border-radius:7px;background:#fff;border:1.5px solid #059669;font-size:10.5px;"><strong>LOT-406 (30 u.) ✓</strong><br/>${s.driver} · 10:42 AM</div>`
                    : ""
                }
              </div>
            </div>

            <div class="v-card" style="padding:9px 11px;">
              <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;margin-bottom:5px;">
                <span>Distribución en tiempo real</span>
                <span>Total monitoreado: ${total} unidades</span>
              </div>
              <div style="display:flex;height:14px;border-radius:999px;overflow:hidden;background:#e2ecf6;">
                <div style="width:${p1}%;background:#d97706;transition:width 0.45s ease;"></div>
                <div style="width:${p2}%;background:#0056b3;transition:width 0.45s ease;"></div>
                <div style="width:${p3}%;background:#059669;transition:width 0.45s ease;"></div>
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
    title: "Dashboard Ejecutivo Multipanel (Compras, Ventas, Cobranza y Metas)",
    rubro: "Red de Farmacias · BI",
    phases: [
      { label: "Fase 1 · Filtros y Ventas", startStep: 0, endStep: 1 },
      { label: "Fase 2 · Compras y Facturación", startStep: 2, endStep: 4 },
      { label: "Fase 3 · Cobranza y Metas", startStep: 5, endStep: 6 },
    ],
    summary:
      "Dashboard ejecutivo completo con filtros por sucursal y período y navegación real entre paneles de Ventas, Compras e Inventarios, Facturación, Cobranza y Metas de cumplimiento.",
    steps: [
      {
        caption: 'Paso 1/7 · Se abren las listas desplegables de filtro: "Todas las sucursales" y "Cierre del mes" en el panel Ventas.',
        target: "fv-filters",
        state: {
          panel: "ventas", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: true,
          highlight: "fv-filters",
        },
      },
      {
        caption: "Paso 2/7 · Panel Ventas: KPIs de ingresos ($48,620), ticket promedio ($34.20), margen (32.8%) y comparativa por sucursal.",
        target: "fv-body",
        state: {
          panel: "ventas", branch: "Sucursal Este", period: "Cierre del mes", dropdownOpen: false,
          highlight: "fv-body",
        },
      },
      {
        caption: "Paso 3/7 · Navegación al panel Compras e Inventario: 1,600 u. en stock, 14 bajo mínimo y recepciones por proveedor.",
        target: "tab-compras",
        state: {
          panel: "compras", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: false,
          highlight: "tab-compras",
        },
      },
      {
        caption: "Paso 4/7 · Navegación al panel Facturación: 1,422 facturas emitidas, notas de crédito y auditoría de #FAC-8842.",
        target: "tab-facturacion",
        state: {
          panel: "facturacion", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: false,
          highlight: "tab-facturacion",
        },
      },
      {
        caption: "Paso 5/7 · En Facturación se concilia el hallazgo #FAC-8842 (+$120 recuperados) y se sella el cierre auditado.",
        target: "fv-body",
        state: {
          panel: "facturacion", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: false,
          reconciled: true, highlight: "fv-body",
        },
      },
      {
        caption: "Paso 6/7 · Navegación al panel Cobranza: estatus de cartera Cobrado ($31,400 · 74%), Por vencer (17%) y Vencido (9%).",
        target: "tab-cobranza",
        state: {
          panel: "cobranza", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: false,
          highlight: "tab-cobranza",
        },
      },
      {
        caption: "Paso 7/7 · Navegación al panel Metas: cumplimiento global al 94% ($48,620 / $52,000) con Sucursal Este al 104%.",
        target: "tab-metas",
        state: {
          panel: "metas", branch: "Todas las sucursales", period: "Cierre del mes", dropdownOpen: false,
          highlight: "tab-metas",
        },
      },
    ],
    render(s) {
      const panels = [
        { id: "ventas", label: "📈 Ventas" },
        { id: "compras", label: "🛒 Compras" },
        { id: "facturacion", label: "🧾 Facturación" },
        { id: "cobranza", label: "💳 Cobranza" },
        { id: "metas", label: "🎯 Metas" },
      ];

      let bodyHtml = "";
      if (s.panel === "ventas") {
        bodyHtml = `
          <div class="v-grid-4">
            <div class="v-card" style="border-top:3px solid #0056b3;padding:8px;"><span class="v-label">Ventas netas</span><div class="v-big-num">${s.branch === "Sucursal Este" ? "$21,480" : "$48,620"}</div></div>
            <div class="v-card" style="border-top:3px solid #00b4d8;padding:8px;"><span class="v-label">Ticket promedio</span><div class="v-big-num">$34.20</div></div>
            <div class="v-card" style="border-top:3px solid #059669;padding:8px;"><span class="v-label">Margen vivo</span><div class="v-big-num">32.8%</div></div>
            <div class="v-card" style="border-top:3px solid #f59e0b;padding:8px;"><span class="v-label">Crecimiento</span><div class="v-big-num">+16.4%</div></div>
          </div>
          <div class="v-card ${s.highlight === "fv-body" ? "v-focus" : ""}" data-v-target="fv-body" style="display:grid;gap:7px;">
            <span class="v-label">📊 Rendimiento de Ventas por Sucursal (${s.period})</span>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Este</strong><strong>$21,480 (44%)</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:92%;background:#0056b3;"></div></div></div>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Centro</strong><strong>$15,920 (33%)</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:68%;background:#00b4d8;"></div></div></div>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Norte</strong><strong>$11,220 (23%)</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:48%;background:#00b4d8;"></div></div></div>
          </div>
        `;
      } else if (s.panel === "compras") {
        bodyHtml = `
          <div class="v-grid-4">
            <div class="v-card" style="border-top:3px solid #0056b3;padding:8px;"><span class="v-label">Compras mes</span><div class="v-big-num">$26,400</div></div>
            <div class="v-card" style="border-top:3px solid #00b4d8;padding:8px;"><span class="v-label">Inventario actual</span><div class="v-big-num">1,600 u.</div></div>
            <div class="v-card" style="border-top:3px solid #f59e0b;padding:8px;"><span class="v-label">Bajo mínimo</span><div class="v-big-num">14 SKUs</div></div>
            <div class="v-card" style="border-top:3px solid #dc2626;padding:8px;"><span class="v-label">Por vencer</span><div class="v-big-num">4 lotes</div></div>
          </div>
          <div class="v-card" style="display:grid;gap:6px;font-size:11.5px;">
            <span class="v-label">🛒 Recepciones de Compras Sincronizadas (Tipo Profit)</span>
            <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:7px;background:#f8fafc;"><span><strong>Droguería Nena</strong> · OC #891 · +420 u. recibidas</span><strong>$12,450</strong></div>
            <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:7px;background:#f8fafc;"><span><strong>FarmaDistribuciones</strong> · OC #894 · +310 u. recibidas</span><strong>$8,920</strong></div>
            <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:7px;background:#ecfdf5;"><span><strong>Insumos Médicos C.A.</strong> · OC #899 · +180 u. hoy</span><strong style="color:#059669;">$5,030 ✓</strong></div>
          </div>
        `;
      } else if (s.panel === "facturacion") {
        bodyHtml = `
          <div class="v-grid-4">
            <div class="v-card" style="border-top:3px solid #0056b3;padding:8px;"><span class="v-label">Facturas mes</span><div class="v-big-num">1,422</div></div>
            <div class="v-card" style="border-top:3px solid #f59e0b;padding:8px;"><span class="v-label">Notas crédito</span><div class="v-big-num">18</div></div>
            <div class="v-card" style="border-top:3px solid #dc2626;padding:8px;"><span class="v-label">Desviación</span><div class="v-big-num">${s.reconciled ? "$0" : "$120"}</div></div>
            <div class="v-card" style="border-top:3px solid #059669;padding:8px;"><span class="v-label">Auditadas</span><div class="v-big-num">${s.reconciled ? "100%" : "98.5%"}</div></div>
          </div>
          <div class="v-card is-dark ${s.highlight === "fv-body" ? "v-focus" : ""}" data-v-target="fv-body" style="display:grid;gap:7px;">
            <span class="v-label">🧾 Auditoría de Facturación · Cierre del Mes</span>
            <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 9px;border-radius:8px;background:rgba(255,255,255,0.08);font-size:11.5px;">
              <span><strong>#FAC-8842 · SKU FAR-512</strong> · Diferencia de precio (-$120) · Nota de Débito #ND-304</span>
              <span class="v-pill ${s.reconciled ? "v-pill-green" : "v-pill-red"}">${s.reconciled ? "✓ Conciliado" : "Pendiente"}</span>
            </div>
            ${s.reconciled ? `<div class="v-toast-banner">✓ Facturación 100% auditada y conciliada sin alterar Profit Plus</div>` : ""}
          </div>
        `;
      } else if (s.panel === "cobranza") {
        bodyHtml = `
          <div class="v-grid-3">
            <div class="v-card" style="border-top:3px solid #059669;padding:9px;"><span class="v-label">● Cobrado (74%)</span><div class="v-big-num">$31,400</div></div>
            <div class="v-card" style="border-top:3px solid #f59e0b;padding:9px;"><span class="v-label">● Por vencer (17%)</span><div class="v-big-num">$7,210</div></div>
            <div class="v-card" style="border-top:3px solid #dc2626;padding:9px;"><span class="v-label">● Vencido (9%)</span><div class="v-big-num">$3,820</div></div>
          </div>
          <div class="v-card" style="display:grid;gap:7px;">
            <span class="v-label">💳 Cartera de Cuentas por Cobrar por Cliente / Aseguradora</span>
            <div style="display:flex;height:13px;border-radius:999px;overflow:hidden;background:#e2ecf6;">
              <div style="width:74%;background:#059669;"></div>
              <div style="width:17%;background:#f59e0b;"></div>
              <div style="width:9%;background:#dc2626;"></div>
            </div>
            <div style="display:grid;gap:4px;font-size:11.2px;">
              <div style="display:flex;justify-content:space-between;"><span><strong>Seguros Horizonte</strong> · Abono aplicado hoy (+$1,400)</span><span class="v-pill v-pill-green">Al día</span></div>
              <div style="display:flex;justify-content:space-between;"><span><strong>Clínica El Este</strong> · 2 facturas por vencer (5 días)</span><span class="v-pill v-pill-amber">$2,410</span></div>
              <div style="display:flex;justify-content:space-between;"><span><strong>Salud Integral C.A.</strong> · Factura vencida 14 días</span><span class="v-pill v-pill-red">$1,370</span></div>
            </div>
          </div>
        `;
      } else {
        bodyHtml = `
          <div class="v-grid-3">
            <div class="v-card" style="border-top:3px solid #0056b3;padding:9px;"><span class="v-label">Meta mensual</span><div class="v-big-num">$52,000</div></div>
            <div class="v-card" style="border-top:3px solid #059669;padding:9px;"><span class="v-label">Ejecutado hoy</span><div class="v-big-num">$48,620</div></div>
            <div class="v-card" style="border-top:3px solid #f59e0b;padding:9px;"><span class="v-label">Cumplimiento</span><div class="v-big-num">93.5%</div></div>
          </div>
          <div class="v-card" style="display:grid;gap:7px;">
            <span class="v-label">🎯 Cumplimiento de Metas por Sucursal y Equipo</span>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Este · Meta superada 🏆</strong><strong style="color:#059669;">104%</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:100%;background:#059669;"></div></div></div>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Centro · En ritmo</strong><strong style="color:#0056b3;">88%</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:88%;background:#0056b3;"></div></div></div>
            <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><strong>Sucursal Norte · Foco comercial</strong><strong style="color:#d97706;">76%</strong></div><div class="v-bar-track"><div class="v-bar-fill" style="width:76%;background:#f59e0b;"></div></div></div>
          </div>
        `;
      }

      return `
        <div class="v-app-bar">
          <span>💊 FarmaVital 360 · Suite BI Multipanel</span>
          <span class="v-app-bar-user">Conectado a Profit · Tiempo Real</span>
        </div>

        <!-- Navegación multipanel + listas desplegables de filtro -->
        <div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:space-between;">
          <div style="display:flex;gap:5px;flex-wrap:wrap;">
            ${panels
              .map(
                (p) => `
              <span
                data-v-target="tab-${p.id}"
                class="v-pill ${s.panel === p.id ? "v-pill-blue" : ""} ${s.highlight === `tab-${p.id}` ? "v-focus" : ""}"
                style="${
                  s.panel === p.id
                    ? "background:#0056b3;color:#fff;padding:5px 10px;"
                    : "background:#ffffff;color:#475569;border:1px solid #cbd5e1;padding:5px 10px;"
                }"
              >${p.label}</span>
            `
              )
              .join("")}
          </div>

          <div class="${s.highlight === "fv-filters" ? "v-focus" : ""}" data-v-target="fv-filters" style="display:flex;gap:5px;position:relative;">
            <div class="v-fake-input" style="min-height:28px;font-size:11px;padding:3px 8px;">
              <span>${s.branch}</span><span>▾</span>
            </div>
            <div class="v-fake-input" style="min-height:28px;font-size:11px;padding:3px 8px;">
              <span>${s.period}</span><span>▾</span>
            </div>
            ${
              s.dropdownOpen
                ? `<div style="position:absolute;top:32px;left:0;z-index:20;background:#ffffff;border:1.5px solid #0056b3;border-radius:9px;padding:5px;box-shadow:0 10px 24px rgba(6,24,48,0.2);font-size:10.5px;min-width:140px;">
                     <div style="padding:3px 6px;border-radius:5px;background:#eff6ff;font-weight:800;color:#0056b3;">✓ Todas las sucursales</div>
                     <div style="padding:3px 6px;">Sucursal Este</div>
                     <div style="padding:3px 6px;">Sucursal Centro</div>
                     <div style="padding:3px 6px;">Sucursal Norte</div>
                   </div>`
                : ""
            }
          </div>
        </div>

        ${bodyHtml}
      `;
    },
  },
  {
    id: "arquitectura-integral",
    order: 4,
    company: "Alimentos Andinos C.A.",
    title: "Enlace Seguro a Profit Plus: Histórico, Abonos y Saldos",
    rubro: "Mayorista + Profit Plus",
    phases: [
      { label: "Fase 1 · Enlace Profit Plus", startStep: 0, endStep: 1 },
      { label: "Fase 2 · Histórico y abonos", startStep: 2, endStep: 4 },
      { label: "Fase 3 · Estado de cuenta", startStep: 5, endStep: 6 },
    ],
    summary:
      "Una vez realizado el enlace seguro en modo solo lectura con Profit Plus, consulta al instante el histórico de movimientos, los abonos registrados y el estado de cuenta actualizado sin alterar el sistema contable.",
    steps: [
      {
        caption: 'Paso 1/7 · Se selecciona el sistema contable existente ("Profit Plus") bajo permiso estricto de Solo Lectura.',
        target: "pr-erp",
        state: {
          erp: "Profit Plus", linked: false, client: "", typingClient: false,
          showHistory: false, showCredits: false, showSummary: false, highlight: "pr-erp",
        },
      },
      {
        caption: "Paso 2/7 · Se establece el enlace seguro con Profit Plus — 0 alteraciones fiscales y base de datos intacta.",
        target: "pr-link",
        state: {
          erp: "Profit Plus", linked: true, client: "", typingClient: false,
          showHistory: false, showCredits: false, showSummary: false, highlight: "pr-link",
        },
      },
      {
        caption: 'Paso 3/7 · Con el enlace activo, se consulta el cliente "Inversiones El Valle C.A." en tiempo real.',
        target: "pr-client",
        state: {
          erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.", typingClient: true,
          showHistory: false, showCredits: false, showSummary: false, highlight: "pr-client",
        },
      },
      {
        caption: "Paso 4/7 · Se despliega el Histórico de movimientos y facturas emitidas directamente desde Profit Plus.",
        target: "pr-history",
        state: {
          erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.", typingClient: false,
          showHistory: true, showCredits: false, showSummary: false, highlight: "pr-history",
        },
      },
      {
        caption: "Paso 5/7 · Se visualizan todos los Abonos registrados (#AB-912, #AB-928, #AB-941) con fecha y método de pago.",
        target: "pr-credits",
        state: {
          erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.", typingClient: false,
          showHistory: true, showCredits: true, showSummary: false, highlight: "pr-credits",
        },
      },
      {
        caption: "Paso 6/7 · El Estado de cuenta calcula al instante: Facturado $4,050 · Abonado $2,450 · Saldo $1,600.",
        target: "pr-summary",
        state: {
          erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.", typingClient: false,
          showHistory: true, showCredits: true, showSummary: true, highlight: "pr-summary",
        },
      },
      {
        caption: "Paso 7/7 · Resultado final: consultas histórico, abonos y saldos al día manteniendo Profit Plus 100% intacto.",
        target: "pr-summary",
        state: {
          erp: "Profit Plus", linked: true, client: "Inversiones El Valle C.A.", typingClient: false,
          showHistory: true, showCredits: true, showSummary: true, highlight: "pr-summary",
        },
      },
    ],
    render(s) {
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

          <div class="v-fake-input ${s.highlight === "pr-client" ? "v-focus" : ""}" data-v-target="pr-client">
            <span ${s.typingClient ? `data-typewriter="${s.client}"` : ""}>${
              s.typingClient ? "" : s.client || "Buscar cliente para ver estado de cuenta…"
            }</span>
            <span style="font-size:11px;color:#0056b3;">🔍</span>
          </div>
        </div>

        <div class="v-grid-2">
          <!-- Histórico de movimientos / facturas -->
          <div class="v-card ${s.highlight === "pr-history" ? "v-focus" : ""}" data-v-target="pr-history" style="display:grid;gap:6px;align-content:start;">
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
                : `<div style="font-size:11.5px;color:#64748b;padding:18px 0;text-align:center;">${
                    s.linked ? "Selecciona un cliente para cargar el histórico…" : "Esperando enlace con Profit Plus…"
                  }</div>`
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
    title: "Semáforo de Bodega y Emisión de Orden de Compra",
    rubro: "Ferretería e Insumos",
    phases: [
      { label: "Fase 1 · Simulación demanda", startStep: 0, endStep: 2 },
      { label: "Fase 2 · Orden de compra", startStep: 3, endStep: 4 },
      { label: "Fase 3 · Reposición óptima", startStep: 5, endStep: 6 },
    ],
    summary:
      "Proceso real de compras: el jefe de almacén simula un pico de demanda a 22 días, detecta los SKUs críticos, rellena proveedor y nota en la Orden de Compra #OC-2026-18 y repone el stock.",
    steps: [
      {
        caption: "Paso 1/7 · El jefe de compras Roberto Silva revisa la bodega bajo demanda normal (1.0x · 7 días).",
        target: "wh-ctrl",
        state: {
          scenario: "Demanda normal (1.0x)", days: 7, fer101: 12, st1: "critico", st2: "optimo",
          supplier: "", typingSup: false, orderUsd: 551, approved: false, highlight: "wh-ctrl",
        },
      },
      {
        caption: 'Paso 2/7 · Cambia el escenario a "Pico de demanda (+50%)" y proyecta consumo a 22 días.',
        target: "wh-ctrl",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 12, st1: "critico", st2: "critico",
          supplier: "", typingSup: false, orderUsd: 815, approved: false, highlight: "wh-ctrl",
        },
      },
      {
        caption: "Paso 3/7 · El semáforo alerta 2 quiebres inminentes (FER-101 y FER-204) y frena compra en FER-309.",
        target: "wh-skus",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 12, st1: "critico", st2: "critico",
          supplier: "", typingSup: false, orderUsd: 815, approved: false, highlight: "wh-skus",
        },
      },
      {
        caption: 'Paso 4/7 · En la Orden de Compra #OC-2026-18 escribe el proveedor: "Insumos Industriales Lara C.A.".',
        target: "wh-sup",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 12, st1: "critico", st2: "critico",
          supplier: "Insumos Industriales Lara C.A.", typingSup: true, orderUsd: 815, approved: false, highlight: "wh-sup",
        },
      },
      {
        caption: "Paso 5/7 · Aprueba la orden sugerida (+38 u. FER-101 y +24 u. FER-204 por $815.00).",
        target: "wh-approve",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 12, st1: "critico", st2: "critico",
          supplier: "Insumos Industriales Lara C.A.", typingSup: false, orderUsd: 815, approved: true, highlight: "wh-approve",
        },
      },
      {
        caption: "Paso 6/7 · Al recibir la reposición (+38 u.), FER-101 cambia de 🔴 Crítico a 🟢 Óptimo (50 u.).",
        target: "wh-sku1",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 50, st1: "optimo", st2: "critico",
          supplier: "Insumos Industriales Lara C.A.", typingSup: false, orderUsd: 264, approved: true, highlight: "wh-sku1",
        },
      },
      {
        caption: "Paso 7/7 · Resultado final: previenes quiebres antes de perder ventas y proteges el capital de almacén.",
        target: "wh-skus",
        state: {
          scenario: "Pico de demanda (+50%)", days: 22, fer101: 50, st1: "optimo", st2: "critico",
          supplier: "Insumos Industriales Lara C.A.", typingSup: false, orderUsd: 264, approved: true, highlight: "wh-skus",
        },
      },
    ],
    render(s) {
      return `
        <div class="v-app-bar">
          <span>🏭 FerroTech Industrial · Compras e Inventario Inteligente</span>
          <span class="v-app-bar-user">Jefe de Compras: Roberto Silva · Bodega Central</span>
        </div>

        <div class="v-grid-2" style="grid-template-columns: minmax(0, 1.15fr) 310px;">
          <!-- Estantería semáforo -->
          <div style="display:grid;gap:8px;align-content:start;">
            <div class="v-card ${s.highlight === "wh-ctrl" ? "v-focus" : ""}" data-v-target="wh-ctrl" style="display:flex;gap:8px;align-items:center;justify-content:space-between;padding:8px 10px;">
              <div class="v-fake-input" style="flex:1;"><span>${s.scenario}</span><span>▾</span></div>
              <span class="v-pill v-pill-blue">Horizonte: ${s.days} días</span>
            </div>

            <div class="v-grid-2 ${s.highlight === "wh-skus" ? "v-focus" : ""}" data-v-target="wh-skus" style="gap:8px;">
              <div class="v-card ${s.highlight === "wh-sku1" ? "v-focus" : ""}" data-v-target="wh-sku1" style="padding:9px;">
                <span class="v-pill ${s.st1 === "critico" ? "v-pill-red" : "v-pill-green"}">${
                  s.st1 === "critico" ? "🔴 Crítico" : "🟢 Óptimo"
                }</span>
                <strong style="display:block;font-size:12px;margin-top:4px;">FER-101 · Empaque 500u</strong>
                <div style="font-size:11px;color:#64748b;margin:2px 0 5px;">Stock: <strong>${s.fer101} u.</strong> / Mín: 25</div>
                <div class="v-bar-track"><div class="v-bar-fill" style="width:${s.fer101 >= 45 ? 95 : 24}%;background:${s.st1 === "critico" ? "#dc2626" : "#059669"};"></div></div>
              </div>

              <div class="v-card" style="padding:9px;">
                <span class="v-pill ${s.st2 === "critico" ? "v-pill-red" : "v-pill-green"}">${
                  s.st2 === "critico" ? "🔴 Crítico" : "🟢 Óptimo"
                }</span>
                <strong style="display:block;font-size:12px;margin-top:4px;">FER-204 · Válvula 1/2"</strong>
                <div style="font-size:11px;color:#64748b;margin:2px 0 5px;">Stock: <strong>14 u.</strong> / Mín: 20</div>
                <div class="v-bar-track"><div class="v-bar-fill" style="width:${s.st2 === "critico" ? 30 : 68}%;background:${s.st2 === "critico" ? "#dc2626" : "#059669"};"></div></div>
              </div>
            </div>

            <div class="v-card" style="padding:8px 10px;background:#fffbeb;border-color:rgba(245,158,11,0.45);display:flex;justify-content:space-between;align-items:center;">
              <div>
                <strong style="font-size:11.5px;color:#92400e;">🟡 FER-309 · Tornillo Ed. Anterior (72 u.)</strong>
                <div style="font-size:10.5px;color:#b45309;">Baja rotación · Acción: Frenar compra / Liquidar</div>
              </div>
              <span class="v-pill v-pill-amber">$468 retenidos</span>
            </div>
          </div>

          <!-- Derecha: Orden de Compra Inteligente -->
          <div class="v-card is-dark" style="display:grid;gap:8px;align-content:start;">
            <span class="v-label">🛒 Orden de Compra #OC-2026-18</span>
            <div class="v-field-row">
              <label>Proveedor seleccionado</label>
              <div class="v-fake-input ${s.highlight === "wh-sup" ? "v-focus" : ""}" data-v-target="wh-sup">
                <span ${s.typingSup ? `data-typewriter="${s.supplier}"` : ""}>${
                  s.typingSup ? "" : s.supplier || "Asignar proveedor…"
                }</span>
              </div>
            </div>
            <div style="font-size:11px;color:#cbd5e1;background:rgba(255,255,255,0.06);padding:7px;border-radius:8px;">
              • FER-101: ${s.fer101 >= 45 ? "✓ Repuesto (+38 u.)" : "Pedir +38 u. ($551)"}<br/>
              • FER-204: Pedir +24 u. ($264)
            </div>
            <div style="display:flex;justify-content:space-between;align-items:baseline;">
              <span style="font-size:11px;color:#93c5fd;">Inversión pendiente</span>
              <span class="v-big-num">$${s.orderUsd}.00</span>
            </div>
            <button type="button" class="v-fake-btn is-amber ${s.highlight === "wh-approve" ? "v-focus" : ""}" data-v-target="wh-approve">
              ${s.approved ? "✓ Orden #OC-2026-18 Enviada" : "Emitir Orden de Compra"}
            </button>
            ${s.approved ? `<div class="v-toast-banner">✓ Orden enviada al proveedor por WhatsApp</div>` : ""}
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
