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
    title: "Operación Diaria, Filtros Múltiples y Dashboard Ejecutivo",
    rubro: "Red de Farmacias · BI",
    phases: [
      { label: "1. Operación diaria", startStep: 0, endStep: 2 },
      { label: "2. Filtros y panel", startStep: 3, endStep: 4 },
      { label: "3. Vistas y metas", startStep: 5, endStep: 6 },
      { label: "4. Claro/Oscuro + Reporte", startStep: 7, endStep: 7 },
    ],
    summary:
      "Muestra cómo cada venta, cobro o movimiento ingresado por el equipo en su formulario de operación diaria se refleja automáticamente en el panel centralizado con filtros de Cliente, Sucursal, Vendedor y Período.",
    steps: [
      {
        caption: "Paso 1/8 · Todo parte de la operación diaria: el equipo abre el formulario digital para registrar ventas, cobros y movimientos.",
        target: "op-form",
        state: {
          scene: "daily-op", operator: "Marcos Silva · Vendedor", moveType: "Venta Facturada",
          client: "", typingClient: false, branch: "Sucursal Este", seller: "Marcos Silva",
          amount: "$1,450.00", savedCount: 1, lastSaved: "", highlight: "op-form",
        },
      },
      {
        caption: 'Paso 2/8 · Marcos Silva registra una venta diaria para "Clínica El Este" ($1,450) — entra automáticamente al sistema.',
        target: "op-client",
        state: {
          scene: "daily-op", operator: "Marcos Silva · Vendedor", moveType: "Venta Facturada",
          client: "Clínica El Este", typingClient: true, branch: "Sucursal Este", seller: "Marcos Silva",
          amount: "$1,450.00", savedCount: 2, lastSaved: "Venta #V-904 · Clínica El Este ($1,450) registrada ✓", highlight: "op-client",
        },
      },
      {
        caption: 'Paso 3/8 · Laura Gómez registra en caja un cobro diario de "Seguros Horizonte" ($850) — se refleja en cobranza al instante.',
        target: "op-submit",
        state: {
          scene: "daily-op", operator: "Laura Gómez · Cobranza", moveType: "Cobro / Abono CxC",
          client: "Seguros Horizonte", typingClient: true, branch: "Sucursal Centro", seller: "Carla Ruiz",
          amount: "$850.00", savedCount: 3, lastSaved: "Cobro #CB-412 · Seguros Horizonte (+$850) aplicado ✓", highlight: "op-submit",
        },
      },
      {
        caption: "Paso 4/8 · Panel centralizado: los registros del equipo ya aparecen en vivo con filtros de Cliente, Sucursal, Vendedor y Período.",
        target: "fv-filters",
        state: {
          scene: "central", theme: "dark", rail: "home",
          client: "Todos los clientes", branch: "Todas", seller: "Todos", period: "Mes actual",
          dropdownOpen: true, highlight: "fv-filters",
        },
      },
      {
        caption: 'Paso 5/8 · Al filtrar por "Sucursal Este · Vendedor: Marcos Silva · Mes actual", la tabla y barras se recalculan al instante.',
        target: "fv-bars",
        state: {
          scene: "central", theme: "dark", rail: "home",
          client: "Clínica El Este", branch: "Sucursal Este", seller: "Marcos Silva", period: "Mes actual",
          dropdownOpen: false, highlight: "fv-bars",
        },
      },
      {
        caption: "Paso 6/8 · Módulo Compras, Facturación y Cobranza: el cobro de $850 de Seguros Horizonte ya eleva la cartera cobrada al 76%.",
        target: "rail-cobranza",
        state: {
          scene: "modules", theme: "dark", rail: "cobranza", moduleName: "Cobranza y Facturación",
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "rail-cobranza",
        },
      },
      {
        caption: "Paso 7/8 · Módulo Metas por Vendedor y Sucursal: Marcos Silva alcanza 106% y Carla Ruiz 94% gracias a la operación del día.",
        target: "rail-metas",
        state: {
          scene: "modules", theme: "dark", rail: "metas", moduleName: "Metas por Vendedor y Sucursal",
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "rail-metas",
        },
      },
      {
        caption: "Paso 8/8 · Modo Claro y Reporte Exportable: toda la operación diaria consolidada en velocímetro (96.3%), gráficos y PDF/Excel.",
        target: "fv-export-card",
        state: {
          scene: "light-report", theme: "light", rail: "reportes", showExport: true,
          client: "Todos", branch: "Todas", seller: "Todos", period: "Mes actual", highlight: "fv-export-card",
        },
      },
    ],
    render(s) {
      if (s.scene === "daily-op") {
        return `
          <div class="fv-shell is-dark">
            <aside class="fv-sidebar">
              <div class="fv-rail-icon is-active" title="Operación Diaria">📝</div>
              <div class="fv-rail-icon" title="Dashboard">⊞</div>
              <div class="fv-rail-icon" title="Compras">🛒</div>
              <div class="fv-rail-icon" title="Cobranza">💳</div>
              <div class="fv-rail-icon" title="Metas">🎯</div>
            </aside>
            <div class="fv-main">
              <div class="fv-topbar">
                <span style="font-size:12px;font-weight:800;color:#7dd3fc;">📝 1. Formulario de Operación Diaria · FarmaVital 360</span>
                <span class="v-pill v-pill-green">En sesión: ${s.operator}</span>
              </div>

              <div class="v-grid-2" style="grid-template-columns:1.15fr 0.85fr;flex:1;">
                <div class="fv-glass-card ${s.highlight === "op-form" ? "v-focus" : ""}" data-v-target="op-form" style="display:grid;gap:8px;align-content:start;">
                  <span class="v-label" style="color:#fbbf24;">Capturar Movimiento Diario (Venta / Cobro / Compra)</span>
                  <div class="v-grid-2" style="gap:7px;">
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Tipo de movimiento</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(0,180,216,0.45);">
                        <span>${s.moveType}</span><span>▾</span>
                      </div>
                    </div>
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Sucursal</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2);">
                        <span>${s.branch}</span><span>▾</span>
                      </div>
                    </div>
                  </div>
                  <div class="v-field-row">
                    <label style="color:#93c5fd;">Cliente</label>
                    <div class="v-fake-input ${s.highlight === "op-client" ? "v-focus" : ""}" data-v-target="op-client" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.25);">
                      <span ${s.typingClient ? `data-typewriter="${s.client}"` : ""}>${
                        s.typingClient ? "" : s.client || "Seleccionar o escribir cliente…"
                      }</span>
                    </div>
                  </div>
                  <div class="v-grid-2" style="gap:7px;">
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Vendedor responsable</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fff;border-color:rgba(255,255,255,0.2);">
                        <span>${s.seller}</span><span>▾</span>
                      </div>
                    </div>
                    <div class="v-field-row">
                      <label style="color:#93c5fd;">Monto USD</label>
                      <div class="v-fake-input" style="background:rgba(255,255,255,0.1);color:#fcd34d;border-color:rgba(245,158,11,0.45);">
                        <span>${s.amount}</span>
                      </div>
                    </div>
                  </div>
                  <button type="button" class="v-fake-btn is-amber ${s.highlight === "op-submit" ? "v-focus" : ""}" data-v-target="op-submit" style="margin-top:2px;">
                    ✓ Registrar movimiento y reflejar en el Dashboard
                  </button>
                  ${s.lastSaved ? `<div class="v-toast-banner">${s.lastSaved}</div>` : ""}
                </div>

                <!-- Cola en vivo de movimientos del día que alimentan el dashboard -->
                <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="v-label" style="margin:0;color:#7dd3fc;">⚡ Reflejado en vivo hoy</span>
                    <span class="v-pill v-pill-blue">${s.savedCount} registros</span>
                  </div>
                  <div style="display:grid;gap:6px;font-size:10.8px;">
                    <div style="padding:6px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                      <div style="display:flex;justify-content:space-between;"><strong>#OC-899 · Compra recibida</strong><span style="color:#38bdf8;">+180 u.</span></div>
                      <div style="color:#94a3b8;font-size:10px;">Almacén Principal · Pedro León</div>
                    </div>
                    ${
                      s.savedCount >= 2
                        ? `<div style="padding:6px 8px;border-radius:8px;background:rgba(0,180,216,0.16);border:1px solid rgba(0,180,216,0.4);">
                             <div style="display:flex;justify-content:space-between;"><strong>#V-904 · Clínica El Este</strong><span style="color:#fcd34d;">$1,450</span></div>
                             <div style="color:#cbd5e1;font-size:10px;">Sucursal Este · Vendedor: Marcos Silva</div>
                           </div>`
                        : ""
                    }
                    ${
                      s.savedCount >= 3
                        ? `<div style="padding:6px 8px;border-radius:8px;background:rgba(16,185,129,0.18);border:1px solid rgba(16,185,129,0.45);">
                             <div style="display:flex;justify-content:space-between;"><strong>#CB-412 · Seguros Horizonte</strong><span style="color:#6ee7b7;">+$850</span></div>
                             <div style="color:#d1fae5;font-size:10px;">Cobro CxC · Vendedora: Carla Ruiz</div>
                           </div>`
                        : ""
                    }
                  </div>
                  <div style="margin-top:auto;font-size:10px;color:#93c5fd;border-top:1px solid rgba(255,255,255,0.1);padding-top:6px;">
                    Cada formulario enviado por el equipo actualiza ventas, cobranza, inventario y metas automáticamente.
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }

      const isDark = s.theme === "dark";
      const railItems = [
        { id: "home", icon: "⊞", title: "Dashboard" },
        { id: "compras", icon: "🛒", title: "Compras" },
        { id: "cobranza", icon: "💳", title: "Cobranza" },
        { id: "metas", icon: "🎯", title: "Metas" },
        { id: "reportes", icon: "📄", title: "Reportes" },
      ];

      let inner = "";
      if (s.scene === "central") {
        const isFiltered = s.seller === "Marcos Silva";
        inner = `
          <div class="v-grid-2" style="grid-template-columns:1.25fr 0.95fr;flex:1;">
            <div class="fv-glass-card" style="display:grid;gap:6px;align-content:start;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="v-label" style="margin:0;color:#7dd3fc;">📋 Operación Reflejada (${isFiltered ? "Marcos Silva · Este" : "Todo el equipo"})</span>
                <span class="v-pill v-pill-green">Sincronizado</span>
              </div>
              <div style="display:grid;gap:5px;font-size:10.8px;">
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(0,180,216,0.16);border:1px solid rgba(0,180,216,0.35);">
                  <span>☑ <strong>#V-904 · Clínica El Este</strong> (Marcos Silva)</span><span style="color:#fcd34d;font-weight:800;">$1,450</span>
                </div>
                ${
                  !isFiltered
                    ? `<div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(16,185,129,0.16);">
                         <span>☑ <strong>#CB-412 · Seguros Horizonte</strong> (Carla Ruiz)</span><span style="color:#6ee7b7;font-weight:800;">+$850 CxC</span>
                       </div>`
                    : ""
                }
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span>☑ <strong>Ventas acumuladas</strong> (${s.branch})</span><span style="color:#38bdf8;font-weight:800;">${isFiltered ? "$22,930" : "$50,070"}</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span>☑ <strong>Inventario actual</strong> · 1,600 u.</span><span style="color:#fbbf24;font-weight:800;">14 bajo mín.</span>
                </div>
                <div style="display:flex;justify-content:space-between;padding:5px 8px;border-radius:8px;background:rgba(255,255,255,0.06);">
                  <span>☑ <strong>Cobranza cobrada</strong> · 76%</span><span style="color:#6ee7b7;font-weight:800;">$32,250</span>
                </div>
              </div>
            </div>

            <div class="fv-glass-card ${s.highlight === "fv-bars" ? "v-focus" : ""}" data-v-target="fv-bars" style="display:grid;gap:7px;align-content:space-between;">
              <div>
                <span class="v-label" style="color:#7dd3fc;">📊 Resultado del Filtro Activo</span>
                <div style="font-family:var(--font-mono);font-size:19px;font-weight:800;color:#ffffff;">${isFiltered ? "$22,930" : "$50,070"} <span style="font-size:11px;color:#6ee7b7;">+${isFiltered ? "19.2%" : "17.8%"}</span></div>
                <div style="font-size:10px;color:#93c5fd;">${s.client} · ${s.seller} · ${s.period}</div>
              </div>
              <div class="fv-vbars">
                <div class="fv-vbar" style="height:${isFiltered ? 55 : 44}%;"></div>
                <div class="fv-vbar" style="height:${isFiltered ? 78 : 68}%;"></div>
                <div class="fv-vbar is-amber" style="height:${isFiltered ? 64 : 56}%;"></div>
                <div class="fv-vbar" style="height:${isFiltered ? 90 : 82}%;"></div>
                <div class="fv-vbar" style="height:66%;"></div>
                <div class="fv-vbar is-amber" style="height:82%;"></div>
                <div class="fv-vbar" style="height:98%;"></div>
              </div>
              <div style="display:grid;gap:4px;">
                <div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:76%;background:#00b4d8;"></div></div>
                <div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:95%;background:#f59e0b;"></div></div>
              </div>
            </div>
          </div>
        `;
      } else if (s.scene === "modules") {
        const isCobranza = s.rail === "cobranza";
        inner = `
          <div class="v-grid-3">
            <div class="fv-glass-card">
              <span class="v-label" style="color:#fbbf24;">${isCobranza ? "Cobrado (76%)" : "Meta mensual"}</span>
              <div class="v-big-num" style="color:#ffffff;">${isCobranza ? "$32,250" : "$52,000"}</div>
            </div>
            <div class="fv-glass-card">
              <span class="v-label" style="color:#7dd3fc;">${isCobranza ? "Por vencer (16%)" : "Ejecutado hoy"}</span>
              <div class="v-big-num" style="color:#38bdf8;">${isCobranza ? "$6,790" : "$50,070"}</div>
            </div>
            <div class="fv-glass-card">
              <span class="v-label" style="color:#6ee7b7;">${isCobranza ? "Vencido (8%)" : "Cumplimiento"}</span>
              <div class="v-big-num" style="color:#fbbf24;">${isCobranza ? "$3,390" : "96.3%"}</div>
            </div>
          </div>

          <div class="v-grid-2" style="flex:1;">
            <div class="fv-glass-card" style="display:grid;gap:7px;align-content:start;">
              <span class="v-label" style="color:#7dd3fc;">✦ ${s.moduleName}</span>
              ${
                isCobranza
                  ? `
                <div style="font-size:11px;display:grid;gap:6px;">
                  <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(16,185,129,0.18);"><span>Seguros Horizonte · #CB-412 (+$850)</span><strong style="color:#6ee7b7;">Al día ✓</strong></div>
                  <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(245,158,11,0.15);"><span>Clínica El Este · #V-904</span><strong style="color:#fbbf24;">$2,410</strong></div>
                  <div style="display:flex;justify-content:space-between;padding:6px 8px;border-radius:8px;background:rgba(239,68,68,0.18);"><span>#FAC-8842 · Auditoría precio</span><strong style="color:#fca5a5;">Conciliado ✓</strong></div>
                </div>
              `
                  : `
                <div style="font-size:11px;display:grid;gap:7px;">
                  <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Marcos Silva · Sucursal Este 🏆</span><strong style="color:#6ee7b7;">106%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:100%;background:#10b981;"></div></div></div>
                  <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Carla Ruiz · Sucursal Centro</span><strong style="color:#38bdf8;">94%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:94%;background:#00b4d8;"></div></div></div>
                  <div class="v-bar-row"><div style="display:flex;justify-content:space-between;"><span>Pedro León · Sucursal Norte</span><strong style="color:#fbbf24;">82%</strong></div><div class="v-bar-track" style="background:rgba(255,255,255,0.12);"><div class="v-bar-fill" style="width:82%;background:#f59e0b;"></div></div></div>
                </div>
              `
              }
            </div>

            <div class="fv-glass-card" style="display:grid;gap:8px;align-content:center;text-align:center;">
              <span class="v-label" style="color:#fbbf24;">Reflejo Automático de la Operación Diaria</span>
              <svg viewBox="0 0 220 92" width="100%" height="90" aria-hidden="true">
                <polyline points="12,74 48,58 88,60 130,36 170,40 208,14" fill="none" stroke="#38bdf8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="208" cy="14" r="5" fill="#fbbf24"/>
                <rect x="20" y="60" width="16" height="22" rx="3" fill="#0056b3" opacity="0.7"/>
                <rect x="52" y="48" width="16" height="34" rx="3" fill="#0084c7" opacity="0.8"/>
                <rect x="84" y="40" width="16" height="42" rx="3" fill="#00b4d8" opacity="0.85"/>
                <rect x="116" y="30" width="16" height="52" rx="3" fill="#fbbf24" opacity="0.9"/>
                <rect x="148" y="22" width="16" height="60" rx="3" fill="#38bdf8"/>
              </svg>
              <div style="font-size:10.5px;color:#cbd5e1;">Sin copiar y pegar hojas de cálculo · Datos auditados al segundo</div>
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
                  <span class="v-label">Operación del Mes</span>
                  <div style="font-family:var(--font-mono);font-size:15px;font-weight:800;color:#0056b3;">$50,070</div>
                  <svg viewBox="0 0 150 48" width="100%" height="46" aria-hidden="true">
                    <polygon points="4,44 30,34 62,38 92,20 122,22 146,6 146,44" fill="rgba(0,180,216,0.18)"/>
                    <polyline points="4,44 30,34 62,38 92,20 122,22 146,6" fill="none" stroke="#0056b3" stroke-width="2.6"/>
                  </svg>
                </div>
              </div>

              <div class="fv-glass-card" style="padding:9px 11px;">
                <span class="v-label">Ventas vs. Cobranza Diaria Consolidada</span>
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
                <span class="v-pill v-pill-green">Al día ✓</span>
              </div>
              <div style="font-size:11px;display:grid;gap:5px;color:#334155;">
                <div style="display:flex;justify-content:space-between;"><span>Ventas netas</span><strong>$50,070</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Inventario actual</span><strong>1,600 u.</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Cobranza cobrada</span><strong style="color:#059669;">$32,250</strong></div>
                <div style="display:flex;justify-content:space-between;"><span>Vendedor líder</span><strong style="color:#0056b3;">M. Silva (106%)</strong></div>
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
