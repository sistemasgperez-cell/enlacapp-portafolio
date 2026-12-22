import { SITE_CONFIG, AUTOMATION_BRANCHES } from "./data/branches.js";

const sortedBranches = [...AUTOMATION_BRANCHES].sort((a, b) => a.order - b.order);

const VIDEO_CATALOG = [
  {
    id: "catalogo-web",
    order: 1,
    company: "JD Parfum",
    title: "Catálogo, Carrito y Emisión de Salidas",
    rubro: "Perfumería Retail",
    durationLabel: "00:18",
    summary:
      "Observa cómo un cliente arma un pedido, el operador emite la salida con datos ficticios y el gráfico Entrada vs. Salida se actualiza automáticamente.",
    steps: [
      {
        caption: "Paso 1: El cliente suma 2 unidades de Aroma Nocturno EDP al carrito móvil.",
        target: "prod-1",
        state: {
          p1Stock: 14, p2Stock: 9, cartQty: 2, cartTotal: 84, client: "", channel: "Venta Catálogo Web",
          entries: 35, exits: 12, receipt: false, highlight: "prod-1",
        },
      },
      {
        caption: "Paso 2: Agrega 1 Brisa Floral Intense — el carrito suma $122.50 y abre el panel de salida.",
        target: "prod-2",
        state: {
          p1Stock: 14, p2Stock: 9, cartQty: 3, cartTotal: 122.5, client: "", channel: "Venta Catálogo Web",
          entries: 35, exits: 12, receipt: false, highlight: "prod-2",
        },
      },
      {
        caption: 'Paso 3: Se registran automáticamente los datos ficticios: cliente "Valentina Torres" vía WhatsApp.',
        target: "client-box",
        state: {
          p1Stock: 14, p2Stock: 9, cartQty: 3, cartTotal: 122.5, client: "Valentina Torres", channel: "Venta Catálogo Web (WhatsApp)",
          entries: 35, exits: 12, receipt: false, highlight: "client-box",
        },
      },
      {
        caption: "Paso 4: Al confirmar, se emite la salida SAL-4821 y el inventario se descuenta al instante.",
        target: "emit-btn",
        state: {
          p1Stock: 12, p2Stock: 8, cartQty: 3, cartTotal: 122.5, client: "Valentina Torres", channel: "Venta Catálogo Web (WhatsApp)",
          entries: 35, exits: 15, receipt: true, highlight: "emit-btn",
        },
      },
      {
        caption: "Resultado final: El gráfico de Entradas (+35 u.) vs. Salidas (−15 u.) y el ticket WhatsApp quedan listos.",
        target: "chart-box",
        state: {
          p1Stock: 12, p2Stock: 8, cartQty: 3, cartTotal: 122.5, client: "Valentina Torres", channel: "Venta Catálogo Web (WhatsApp)",
          entries: 35, exits: 15, receipt: true, highlight: "chart-box",
        },
      },
    ],
    render(s) {
      const inPct = Math.round((s.entries / 40) * 100);
      const outPct = Math.round((s.exits / 40) * 100);
      return `
        <div class="v-grid-2">
          <div class="v-card">
            <span class="v-label">🛍 Vitrina JD Parfum</span>
            <div style="display:grid;gap:0.55rem;margin-top:0.35rem;">
              <div class="v-card ${s.highlight === "prod-1" ? "v-focus" : ""}" data-v-target="prod-1" style="padding:0.6rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.8rem;">Aroma Nocturno EDP</strong>
                  <span class="v-pill v-pill-blue">Stock: ${s.p1Stock} u.</span>
                </div>
                <div style="font-size:0.74rem;color:#64748b;margin-top:0.2rem;">$42.00 · En carrito: <strong>2×</strong></div>
              </div>
              <div class="v-card ${s.highlight === "prod-2" ? "v-focus" : ""}" data-v-target="prod-2" style="padding:0.6rem;">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:0.8rem;">Brisa Floral Intense</strong>
                  <span class="v-pill v-pill-blue">Stock: ${s.p2Stock} u.</span>
                </div>
                <div style="font-size:0.74rem;color:#64748b;margin-top:0.2rem;">$38.50 · En carrito: <strong>${s.cartQty >= 3 ? "1×" : "0×"}</strong></div>
              </div>
            </div>
          </div>

          <div class="v-card is-dark">
            <span class="v-label">📤 Panel de Emisión de Salida</span>
            <div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:0.55rem;">
              <span style="font-size:0.78rem;color:#cbd5e1;">Pedido (${s.cartQty} u.)</span>
              <span class="v-big-num">$${s.cartTotal.toFixed(2)}</span>
            </div>
            <div style="display:grid;gap:0.45rem;">
              <div class="v-fake-input ${s.highlight === "client-box" ? "v-focus" : ""}" data-v-target="client-box">
                <span>${s.client || "Escribiendo cliente..."}</span>
                <span style="font-size:0.68rem;color:#7dd3fc;">Cliente</span>
              </div>
              <div class="v-fake-input">
                <span>${s.channel}</span>
                <span>▾</span>
              </div>
              <button type="button" class="v-fake-btn is-amber ${s.highlight === "emit-btn" ? "v-focus" : ""}" data-v-target="emit-btn">
                ${s.receipt ? "✓ Salida SAL-4821 Emitida" : "Confirmar y Emitir Salida"}
              </button>
              ${s.receipt ? `<div class="v-toast-banner">✓ Stock descontado y ticket WhatsApp generado</div>` : ""}
            </div>
          </div>
        </div>

        <div class="v-card ${s.highlight === "chart-box" ? "v-focus" : ""}" data-v-target="chart-box">
          <span class="v-label">📊 Gráfico en vivo · Movimientos de Entrada vs. Salida</span>
          <div style="display:grid;gap:0.5rem;margin-top:0.35rem;">
            <div class="v-bar-row">
              <div style="display:flex;justify-content:space-between;"><strong>Entradas acumuladas</strong><strong style="color:#059669;">+${s.entries} u.</strong></div>
              <div class="v-bar-track"><div class="v-bar-fill" style="width:${inPct}%;background:#059669;"></div></div>
            </div>
            <div class="v-bar-row">
              <div style="display:flex;justify-content:space-between;"><strong>Salidas emitidas</strong><strong style="color:#d97706;">−${s.exits} u.</strong></div>
              <div class="v-bar-track"><div class="v-bar-fill" style="width:${outPct}%;background:#f59e0b;"></div></div>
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
    title: "Logística y Estatus de Despacho en Vivo",
    rubro: "Repuestos Automotrices",
    durationLabel: "00:18",
    summary:
      "Mira cómo se ingresa un lote ficticio con listas desplegables, se cambia de En proceso de despacho → En proceso de carga → Despachado y el dashboard calcula cantidades exactas.",
    steps: [
      {
        caption: 'Paso 1: Se elige "Batería 12V Reforzada" (30 u.) en las listas desplegables de logística.',
        target: "log-form",
        state: { desp: 42, carga: 55, done: 32, lotStage: "none", highlight: "log-form" },
      },
      {
        caption: 'Paso 2: El lote LOT-406 (30 u.) entra en "En proceso de despacho" — el contador sube a 72 u.',
        target: "lane-desp",
        state: { desp: 72, carga: 55, done: 32, lotStage: "despacho", highlight: "lane-desp" },
      },
      {
        caption: 'Paso 3: En la lista desplegable del lote se cambia el estatus a "En proceso de carga" (85 u.).',
        target: "lane-carga",
        state: { desp: 42, carga: 85, done: 32, lotStage: "carga", highlight: "lane-carga" },
      },
      {
        caption: 'Paso 4: Se marca como "Despachado" — las unidades pasan automáticamente al bloque verde (62 u.).',
        target: "lane-done",
        state: { desp: 42, carga: 55, done: 62, lotStage: "despachado", highlight: "lane-done" },
      },
      {
        caption: "Resultado final: El dashboard muestra exactamente cuántas unidades están en cada punto operativo.",
        target: "log-kpi",
        state: { desp: 42, carga: 55, done: 62, lotStage: "despachado", highlight: "log-kpi" },
      },
    ],
    render(s) {
      const total = s.desp + s.carga + s.done;
      const p1 = Math.round((s.desp / total) * 100);
      const p2 = Math.round((s.carga / total) * 100);
      const p3 = 100 - p1 - p2;
      const lotHtml = (stage) =>
        s.lotStage === stage
          ? `<div style="margin-top:0.45rem;padding:0.45rem;border-radius:8px;background:#ffffff;border:1.5px solid #0056b3;font-size:0.74rem;">
               <strong>LOT-406 · Batería 12V (30 u.)</strong>
               <div style="color:#0056b3;font-weight:700;margin-top:0.15rem;">Estatus: ${
                 stage === "despacho" ? "📦 En despacho ▾" : stage === "carga" ? "🚚 En carga ▾" : "✅ Despachado ▾"
               }</div>
             </div>`
          : "";

      return `
        <div class="v-grid-3 ${s.highlight === "log-kpi" ? "v-focus" : ""}" data-v-target="log-kpi">
          <div class="v-card" style="border-top:3px solid #d97706;">
            <span class="v-label">📦 En despacho</span>
            <div class="v-big-num">${s.desp} u.</div>
          </div>
          <div class="v-card" style="border-top:3px solid #0056b3;">
            <span class="v-label">🚚 En carga</span>
            <div class="v-big-num">${s.carga} u.</div>
          </div>
          <div class="v-card" style="border-top:3px solid #059669;">
            <span class="v-label">✅ Despachado</span>
            <div class="v-big-num">${s.done} u.</div>
          </div>
        </div>

        <div class="v-card ${s.highlight === "log-form" ? "v-focus" : ""}" data-v-target="log-form" style="display:flex;flex-wrap:wrap;gap:0.5rem;align-items:center;justify-content:space-between;">
          <div class="v-fake-input" style="flex:1 1 170px;"><span>Batería 12V Reforzada (30 u.)</span><span>▾</span></div>
          <div class="v-fake-input" style="flex:1 1 130px;"><span>Zona Industrial I</span><span>▾</span></div>
          <span class="v-pill v-pill-blue">Total monitoreado: ${total} u.</span>
        </div>

        <div class="v-grid-3">
          <div class="v-card ${s.highlight === "lane-desp" ? "v-focus" : ""}" data-v-target="lane-desp" style="background:#fffbeb;">
            <span class="v-label" style="color:#b45309;">En proceso de despacho</span>
            <div style="font-size:0.74rem;color:#64748b;">LOT-401 (24 u.) · LOT-402 (18 u.)</div>
            ${lotHtml("despacho")}
          </div>
          <div class="v-card ${s.highlight === "lane-carga" ? "v-focus" : ""}" data-v-target="lane-carga" style="background:#eff6ff;">
            <span class="v-label" style="color:#0056b3;">En proceso de carga</span>
            <div style="font-size:0.74rem;color:#64748b;">LOT-403 (15 u.) · LOT-404 (40 u.)</div>
            ${lotHtml("carga")}
          </div>
          <div class="v-card ${s.highlight === "lane-done" ? "v-focus" : ""}" data-v-target="lane-done" style="background:#ecfdf5;">
            <span class="v-label" style="color:#059669;">Despachado</span>
            <div style="font-size:0.74rem;color:#64748b;">LOT-405 (32 u.)</div>
            ${lotHtml("despachado")}
          </div>
        </div>

        <div style="display:flex;height:14px;border-radius:999px;overflow:hidden;background:#e2ecf6;">
          <div style="width:${p1}%;background:#d97706;transition:width 0.45s ease;"></div>
          <div style="width:${p2}%;background:#0056b3;transition:width 0.45s ease;"></div>
          <div style="width:${p3}%;background:#059669;transition:width 0.45s ease;"></div>
        </div>
      `;
    },
  },
  {
    id: "reportes-vs-dashboards",
    order: 3,
    company: "FarmaVital 360",
    title: "Dashboard en Vivo + Inspector de Auditoría",
    rubro: "Red de Farmacias",
    durationLabel: "00:18",
    summary:
      "Observa cómo una venta pico eleva el dashboard en tiempo real mientras un hallazgo de factura se audita y concilia en el reporte histórico.",
    steps: [
      {
        caption: "Paso 1: El Centro Gerencial muestra ventas en vivo ($9,980) y desviaciones pendientes ($437).",
        target: "aud-kpi",
        state: { sales: 9980, margin: 31.5, open: 437, recovered: 65, findingStatus: "Pendiente", hasNew: false, highlight: "aud-kpi" },
      },
      {
        caption: "Paso 2: Se registra automáticamente una venta pico en Sucursal Este (+$640) — ventas suben a $10,620.",
        target: "aud-sales",
        state: { sales: 10620, margin: 33.2, open: 437, recovered: 65, findingStatus: "Pendiente", hasNew: false, highlight: "aud-sales" },
      },
      {
        caption: "Paso 3: El sistema detecta un hallazgo de auditoría FAR-512 (diferencia de precio de $120).",
        target: "aud-row",
        state: { sales: 10620, margin: 33.2, open: 557, recovered: 65, findingStatus: "Pendiente", hasNew: true, highlight: "aud-row" },
      },
      {
        caption: 'Paso 4: El auditor cambia la resolución en el Inspector a "Conciliado y cerrado".',
        target: "aud-inspector",
        state: { sales: 10620, margin: 33.2, open: 437, recovered: 185, findingStatus: "Conciliado", hasNew: true, highlight: "aud-inspector" },
      },
      {
        caption: "Resultado final: Gerencia ve ventas al instante y administración respalda cada cierre auditado.",
        target: "aud-kpi",
        state: { sales: 10620, margin: 33.2, open: 437, recovered: 185, findingStatus: "Conciliado", hasNew: true, highlight: "aud-kpi" },
      },
    ],
    render(s) {
      return `
        <div class="v-grid-3 ${s.highlight === "aud-kpi" ? "v-focus" : ""}" data-v-target="aud-kpi">
          <div class="v-card" style="border-top:3px solid #0056b3;">
            <span class="v-label">Ventas en vivo</span>
            <div class="v-big-num">$${s.sales.toLocaleString("en-US")}</div>
          </div>
          <div class="v-card" style="border-top:3px solid #dc2626;">
            <span class="v-label">Desviación abierta</span>
            <div class="v-big-num">$${s.open}</div>
          </div>
          <div class="v-card" style="border-top:3px solid #059669;">
            <span class="v-label">Monto conciliado</span>
            <div class="v-big-num">$${s.recovered}</div>
          </div>
        </div>

        <div class="v-grid-2">
          <div class="v-card ${s.highlight === "aud-sales" ? "v-focus" : ""}" data-v-target="aud-sales">
            <span class="v-label">📈 Dashboard Gerencial · Margen ${s.margin}%</span>
            <div style="display:grid;gap:0.45rem;margin-top:0.35rem;">
              <div class="v-bar-row">
                <div style="display:flex;justify-content:space-between;"><span>Sucursal Este</span><strong>$${(s.sales - 5500).toLocaleString("en-US")}</strong></div>
                <div class="v-bar-track"><div class="v-bar-fill" style="width:${s.sales > 10000 ? 92 : 76}%;background:#0056b3;"></div></div>
              </div>
              <div class="v-bar-row">
                <div style="display:flex;justify-content:space-between;"><span>Sucursal Centro</span><strong>$3,210</strong></div>
                <div class="v-bar-track"><div class="v-bar-fill" style="width:62%;background:#00b4d8;"></div></div>
              </div>
              <div class="v-bar-row">
                <div style="display:flex;justify-content:space-between;"><span>Sucursal Norte</span><strong>$2,290</strong></div>
                <div class="v-bar-track"><div class="v-bar-fill" style="width:45%;background:#00b4d8;"></div></div>
              </div>
            </div>
          </div>

          <div class="v-card is-dark ${s.highlight === "aud-inspector" ? "v-focus" : ""}" data-v-target="aud-inspector">
            <span class="v-label">🔍 Reporte e Inspector de Auditoría</span>
            <div class="v-card ${s.highlight === "aud-row" ? "v-focus" : ""}" data-v-target="aud-row" style="padding:0.55rem;margin-bottom:0.55rem;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="font-size:0.78rem;color:#061830;">${s.hasNew ? "FAR-512 · Diferencia precio ($120)" : "FAR-402 · Diferencia turno ($145)"}</strong>
                <span class="v-pill ${s.findingStatus === "Conciliado" ? "v-pill-green" : "v-pill-red"}">${s.findingStatus}</span>
              </div>
            </div>
            <div class="v-fake-input">
              <span>Resolución: ${s.findingStatus === "Conciliado" ? "🟢 Conciliado y cerrado" : "🔴 Pendiente"}</span>
              <span>▾</span>
            </div>
            ${s.findingStatus === "Conciliado" ? `<div class="v-toast-banner" style="margin-top:0.5rem;">✓ Hallazgo auditado y cerrado en reporte</div>` : ""}
          </div>
        </div>
      `;
    },
  },
  {
    id: "arquitectura-integral",
    order: 4,
    company: "Alimentos Andinos C.A.",
    title: "Flujo Conectado Sin Reemplazar tu ERP",
    rubro: "Mayorista + Profit Plus",
    durationLabel: "00:18",
    summary:
      "Mira cómo un lote de 40 ítems recorre Catálogo → Pre-facturación → Consulta solo lectura a Profit Plus (intacto) → Dashboard gerencial.",
    steps: [
      {
        caption: 'Paso 1: Se elige el sistema existente de la empresa: "Profit Plus" (sin migraciones).',
        target: "arch-erp",
        state: { erp: "Profit Plus", activeNode: 0, n1: 128, n2: 96, n3: 224, n4: 224, highlight: "arch-erp" },
      },
      {
        caption: "Paso 2: Entra un pedido móvil de 40 ítems por el Nodo 01 (Catálogo Web EnlacApp).",
        target: "node-1",
        state: { erp: "Profit Plus", activeNode: 1, n1: 168, n2: 96, n3: 224, n4: 224, highlight: "node-1" },
      },
      {
        caption: "Paso 3: El lote se ordena y valida en el Nodo 02 (Logística y Pre-facturación).",
        target: "node-2",
        state: { erp: "Profit Plus", activeNode: 2, n1: 168, n2: 136, n3: 224, n4: 224, highlight: "node-2" },
      },
      {
        caption: "Paso 4: Consulta segura de SOLO LECTURA al Nodo 03 (BD Profit Plus) — 0 alteraciones fiscales.",
        target: "node-3",
        state: { erp: "Profit Plus", activeNode: 3, n1: 168, n2: 136, n3: 264, n4: 224, highlight: "node-3" },
      },
      {
        caption: "Resultado final: Los indicadores llegan en vivo al Nodo 04 manteniendo tu sistema contable 100% intacto.",
        target: "node-4",
        state: { erp: "Profit Plus", activeNode: 4, n1: 168, n2: 136, n3: 264, n4: 264, highlight: "node-4" },
      },
    ],
    render(s) {
      const nodes = [
        { id: "node-1", num: "01", title: "Catálogo Web", items: s.n1, intact: false },
        { id: "node-2", num: "02", title: "Pre-facturación", items: s.n2, intact: false },
        { id: "node-3", num: "03", title: `BD ${s.erp}`, items: s.n3, intact: true },
        { id: "node-4", num: "04", title: "Dashboards", items: s.n4, intact: false },
      ];
      return `
        <div class="v-card ${s.highlight === "arch-erp" ? "v-focus" : ""}" data-v-target="arch-erp" style="display:flex;flex-wrap:wrap;gap:0.6rem;align-items:center;justify-content:space-between;">
          <div class="v-fake-input" style="flex:1 1 200px;"><span>ERP Actual: ${s.erp}</span><span>▾</span></div>
          <span class="v-pill v-pill-green">🛡 Alteraciones fiscales: 0</span>
        </div>

        <div class="v-grid-4">
          ${nodes
            .map(
              (n) => `
            <div class="v-card ${s.highlight === n.id ? "v-focus" : ""}" data-v-target="${n.id}" style="${
                n.intact ? "background:#fffbeb;border:2px dashed #f59e0b;" : ""
              }">
              <span class="v-pill ${n.intact ? "v-pill-amber" : "v-pill-blue"}">Nodo ${n.num}</span>
              <strong style="display:block;font-size:0.8rem;margin:0.35rem 0 0.2rem;color:#061830;">${n.title}</strong>
              <div class="v-big-num">${n.items}</div>
              <span style="font-size:0.7rem;color:#64748b;">${n.intact ? "Solo lectura · Intacto" : "ítems trazados"}</span>
            </div>
          `
            )
            .join("")}
        </div>

        <div class="v-card is-dark" style="font-family:var(--font-mono);font-size:0.74rem;">
          <div>[SAFE-READ] Conexión protegida con ${s.erp} · Modo solo lectura</div>
          <div style="color:#6ee7b7;margin-top:0.25rem;">
            ${s.activeNode > 0 ? `✓ Paquete de 40 ítems procesado en Nodo 0${s.activeNode} — Integridad fiscal 100%` : "Esperando simulación de tráfico…"}
          </div>
        </div>
      `;
    },
  },
  {
    id: "control-inventario",
    order: 5,
    company: "FerroTech Industrial",
    title: "Semáforo de Compras y Proyección de Quiebres",
    rubro: "Ferretería e Insumos",
    durationLabel: "00:18",
    summary:
      "Observa cómo cambiar el escenario a Pico de Demanda (+50%) y proyectar a 22 días enciende alertas críticas y calcula la orden de compra óptima.",
    steps: [
      {
        caption: "Paso 1: Inventario inicial con demanda normal (1.0x) y horizonte proyectado a 7 días.",
        target: "wh-ctrl",
        state: { scenario: "Demanda normal (1.0x)", days: 7, fer101: 12, status1: "critico", status2: "optimo", orderUsd: 551, highlight: "wh-ctrl" },
      },
      {
        caption: 'Paso 2: Se activa el escenario "Pico de demanda (+50%)" en la lista desplegable.',
        target: "wh-ctrl",
        state: { scenario: "Pico de demanda (+50%)", days: 7, fer101: 12, status1: "critico", status2: "critico", orderUsd: 885, highlight: "wh-ctrl" },
      },
      {
        caption: "Paso 3: Se desliza la proyección a 22 días — el semáforo alerta 2 SKUs críticos antes del quiebre.",
        target: "wh-sku2",
        state: { scenario: "Pico de demanda (+50%)", days: 22, fer101: 12, status1: "critico", status2: "critico", orderUsd: 1120, highlight: "wh-sku2" },
      },
      {
        caption: 'Paso 4: Se pulsa "+ Reponer" en FER-101 (+38 u.) — pasa de 🔴 Crítico a 🟢 Óptimo al instante.',
        target: "wh-sku1",
        state: { scenario: "Pico de demanda (+50%)", days: 22, fer101: 50, status1: "optimo", status2: "critico", orderUsd: 569, highlight: "wh-sku1" },
      },
      {
        caption: "Resultado final: La Orden de Compra Inteligente se recalcula automáticamente ($569.00) lista para comprar.",
        target: "wh-order",
        state: { scenario: "Pico de demanda (+50%)", days: 22, fer101: 50, status1: "optimo", status2: "critico", orderUsd: 569, highlight: "wh-order" },
      },
    ],
    render(s) {
      return `
        <div class="v-card ${s.highlight === "wh-ctrl" ? "v-focus" : ""}" data-v-target="wh-ctrl" style="display:flex;flex-wrap:wrap;gap:0.55rem;align-items:center;justify-content:space-between;">
          <div class="v-fake-input" style="flex:1 1 180px;"><span>${s.scenario}</span><span>▾</span></div>
          <span class="v-pill v-pill-blue">Proyección: ${s.days} días</span>
        </div>

        <div class="v-grid-3">
          <div class="v-card ${s.highlight === "wh-sku1" ? "v-focus" : ""}" data-v-target="wh-sku1">
            <span class="v-pill ${s.status1 === "critico" ? "v-pill-red" : "v-pill-green"}">
              ${s.status1 === "critico" ? "🔴 Crítico" : "🟢 Óptimo"}
            </span>
            <strong style="display:block;font-size:0.8rem;margin-top:0.35rem;">FER-101 · Empaque 500u</strong>
            <div style="font-size:0.74rem;color:#64748b;margin:0.2rem 0 0.4rem;">Stock: <strong>${s.fer101} u.</strong> / Mín: 25</div>
            <div class="v-bar-track"><div class="v-bar-fill" style="width:${s.fer101 >= 45 ? 95 : 24}%;background:${s.status1 === "critico" ? "#dc2626" : "#059669"};"></div></div>
          </div>

          <div class="v-card ${s.highlight === "wh-sku2" ? "v-focus" : ""}" data-v-target="wh-sku2">
            <span class="v-pill ${s.status2 === "critico" ? "v-pill-red" : "v-pill-green"}">
              ${s.status2 === "critico" ? "🔴 Crítico" : "🟢 Óptimo"}
            </span>
            <strong style="display:block;font-size:0.8rem;margin-top:0.35rem;">FER-204 · Válvula 1/2"</strong>
            <div style="font-size:0.74rem;color:#64748b;margin:0.2rem 0 0.4rem;">Stock: <strong>14 u.</strong> / Mín: 20</div>
            <div class="v-bar-track"><div class="v-bar-fill" style="width:${s.status2 === "critico" ? 30 : 65}%;background:${s.status2 === "critico" ? "#dc2626" : "#059669"};"></div></div>
          </div>

          <div class="v-card">
            <span class="v-pill v-pill-amber">🟡 Baja rotación</span>
            <strong style="display:block;font-size:0.8rem;margin-top:0.35rem;">FER-309 · Tornillo Ed. Ant.</strong>
            <div style="font-size:0.74rem;color:#64748b;margin:0.2rem 0 0.4rem;">Stock: <strong>72 u.</strong> · Frenar compra</div>
            <div class="v-bar-track"><div class="v-bar-fill" style="width:100%;background:#f59e0b;"></div></div>
          </div>
        </div>

        <div class="v-card is-dark ${s.highlight === "wh-order" ? "v-focus" : ""}" data-v-target="wh-order" style="display:flex;align-items:center;justify-content:space-between;gap:0.75rem;flex-wrap:wrap;">
          <div>
            <span class="v-label">🛒 Orden de Compra Inteligente</span>
            <div style="font-size:0.8rem;color:#e2e8f0;">Calculada automáticamente según escenario y proyección</div>
          </div>
          <div class="v-big-num">$${s.orderUsd.toLocaleString("en-US")}.00</div>
        </div>
      `;
    },
  },
];

/* ==================== Single-Video YouTube-Style Player Engine ==================== */
const VIRTUAL_W = 840;
const VIRTUAL_H = 472;
const STEP_DURATION_MS = 3400;
const SPEEDS = [1, 1.5, 2];

const activeIndex = getInitialVideoIndex();
let currentStep = 0;
let isPlaying = true;
let isEnded = false;
let speedIdx = 0;
let stepTimer = null;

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

/* Dynamically scales the virtual 840x472 16:9 stage so mobile never exceeds viewport height */
function fitCinemaCanvas() {
  const viewport = document.getElementById("cinemaViewport");
  const scaler = document.getElementById("cinemaCanvasScaler");
  if (!viewport || !scaler) return;

  const vpW = viewport.clientWidth || 360;
  const vpH = viewport.clientHeight || 202;
  const scale = Math.min(vpW / VIRTUAL_W, vpH / VIRTUAL_H);
  scaler.style.transform = `translate(-50%, -50%) scale(${scale.toFixed(4)})`;
}

/* Computes exact virtual coordinates inside 840x472 scaler (immune to scale & 90deg rotation) */
function getVirtualCenter(el, root) {
  let x = el.offsetWidth * 0.65;
  let y = el.offsetHeight * 0.55;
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
  if (stage) {
    stage.innerHTML = video.render(stepObj.state);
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
    endText.textContent = `Has visto cómo funciona ${video.company}. Puedes repetir este video o probar el simulador interactivo.`;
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
      // Stop cleanly at end of single video — NEVER auto-advance consecutively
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

/* Each other video opens in its own dedicated browser tab (one video per tab) */
function renderPlaylist() {
  const list = document.getElementById("videoPlaylist");
  if (!list) return;
  list.innerHTML = VIDEO_CATALOG.map((v, idx) => {
    const isCurrent = idx === activeIndex;
    const href = `./videos.html?branch=${encodeURIComponent(v.id)}`;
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
          <small>${v.rubro} · ${v.durationLabel}</small>
        </span>
        <span class="playlist-ext" title="Abrir en pestaña individual">↗</span>
      </a>
    `;
  }).join("");
}

/* Fullscreen + Mobile Horizontal (YouTube-style) Controllers */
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

  // Exit landscape rotation first if active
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

  // Try native Fullscreen + landscape lock (Android Chrome / Desktop) with CSS fallback (iOS Safari)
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
