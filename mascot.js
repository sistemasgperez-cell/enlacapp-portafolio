import { SITE_CONFIG } from "./data/branches.js";

const PAGE_TYPE = detectPageType();

function detectPageType() {
  const path = window.location.pathname.toLowerCase();
  if (path.includes("videos")) return "videos";
  if (path.includes("demo")) return "demo";
  if (path.includes("terminos")) return "terminos";
  return "home";
}

function getTourStops() {
  if (PAGE_TYPE === "videos") {
    return [
      {
        selector: "#cinemaFrame",
        title: "Reproductor automático en vivo",
        text: "Aquí ves paso a paso cómo el sistema registra datos ficticios y actualiza los resultados y gráficos sin que tengas que tocar nada.",
        dock: "bottom-right",
      },
      {
        selector: "#videoPlaylist",
        title: "Lista de los 5 modelos",
        text: "Elige cualquier modelo (Perfumería, Logística, Farmacia, ERP o Ferretería) para ver su video demo automático.",
        dock: "bottom-left",
      },
      {
        selector: "#btnLandscape",
        title: "Vista horizontal o pantalla completa",
        text: "En tu celular puedes pulsar '↻ Horizontal' o '⛶' para ver la demo a pantalla completa igual que en YouTube.",
        dock: "bottom-right",
      },
    ];
  }
  if (PAGE_TYPE === "demo") {
    return [
      {
        selector: "#systemDropdownTrigger",
        title: "Cambia entre 5 sistemas distintos",
        text: "Usa esta lista desplegable para comparar cómo cada rubro (Perfumería, Logística, Farmacia, ERP y Ferretería) tiene su propia dinámica.",
        dock: "bottom-right",
      },
      {
        selector: "#demoBanner",
        title: "Identidad de cada herramienta",
        text: "Aquí ves el rubro ficticio y el objetivo del sistema que estás probando. Todos los datos viven solo en memoria temporal.",
        dock: "right-mid",
      },
      {
        selector: "#demoStageRoot",
        title: "¡Juega en tiempo real!",
        text: "Suma productos al carrito, cambia estatus de despacho o mueve los controles para ver los gráficos y cantidades actualizarse al instante.",
        dock: "bottom-left",
      },
      {
        selector: "#btnResetDemo",
        title: "Reinicia cuando quieras",
        text: "Como nada se guarda en base de datos, puedes reiniciar los datos ficticios en cualquier momento con un clic.",
        dock: "bottom-right",
      },
    ];
  }

  if (PAGE_TYPE === "terminos") {
    return [
      {
        selector: ".legal-callout",
        title: "Resumen legal obligatorio",
        text: "Aquí dejamos explícito que desarrollamos herramientas de control y análisis, sin reemplazar tu sistema contable ni eximir deberes fiscales.",
        dock: "bottom-right",
      },
      {
        selector: "#derecho-admision",
        title: "Derecho de admisión y uso lícito",
        text: "Nos reservamos el derecho de aceptar o rechazar proyectos y garantizamos integraciones seguras de solo lectura.",
        dock: "bottom-left",
      },
      {
        selector: ".legal-doc-footer",
        title: "¿Listo para conversar?",
        text: "Puedes volver al portafolio o escribirnos directo por WhatsApp para cotizar tu herramienta a medida.",
        dock: "bottom-right",
      },
    ];
  }

  // Home portfolio stops
  return [
    {
      selector: ".hero-hub",
      title: "Mapa rápido de las 5 soluciones",
      text: "Haz clic en cualquiera de las 5 ramas aquí para saltar directo al simulador que más se parezca a tu negocio.",
      dock: "bottom-right",
    },
    {
      selector: "#catalogo-web",
      title: "01 · Catálogo Web y Pedidos",
      text: "Prueba el carrito móvil de JD Parfum o pulsa '⚡ Realizar demo' para emitir salidas y ver gráficos de Entrada vs. Salida.",
      dock: "bottom-left",
    },
    {
      selector: "#excel-a-sistema",
      title: "02 · Adiós al Excel desordenado",
      text: "Mira cómo pasamos hojas con errores a un flujo logístico donde ves cantidades exactas en despacho, carga y despachado.",
      dock: "bottom-right",
    },
    {
      selector: "#arquitectura-integral",
      title: "Tu sistema actual sigue intacto",
      text: "No reemplazamos tu software contable ni fiscal. Nos conectamos en modo lectura alrededor de tu base de datos.",
      dock: "bottom-left",
    },
    {
      selector: "#contacto",
      title: "Cotiza sin compromiso",
      text: "Escríbenos por WhatsApp y diseñamos una herramienta de control y análisis a tu forma exacta de trabajar.",
      dock: "bottom-right",
    },
  ];
}

function initMascotGuide() {
  if (document.getElementById("enlaceapp-widget")) return;

  const stops = getTourStops();
  let currentStop = -1;
  let activeHighlightEl = null;
  let bubbleDismissed = false;
  let userDragged = false;

  const mascotSrc = SITE_CONFIG.mascotPath || "./assets/mascot-enlacapp.jpg";
  const waHref = `${SITE_CONFIG.contact.whatsappBaseUrl}?text=${encodeURIComponent(
    "Hola EnlacApp, estuve recorriendo el portafolio con su guía interactiva y quiero cotizar una solución."
  )}`;

  const widget = document.createElement("div");
  widget.id = "enlaceapp-widget";
  widget.innerHTML = `
    <div id="enlaceapp-bubble" role="status" aria-live="polite">
      <span id="enlaceapp-bubble-text">¡Hola! Soy tu guía EnlacApp. Tócame para recorrer las demos.</span>
      <button type="button" id="enlaceapp-bubble-close" aria-label="Ocultar aviso">✕</button>
    </div>

    <div id="enlaceapp-panel" role="dialog" aria-label="Guía interactiva EnlacApp">
      <div class="enlaceapp-panel-head">
        <span class="enlaceapp-panel-badge" id="enlaceapp-step-badge">✦ Guía interactiva</span>
        <button type="button" class="enlaceapp-panel-close" id="enlaceapp-close-panel" aria-label="Cerrar panel">✕</button>
      </div>
      <div class="enlaceapp-panel-profile">
        <img class="enlaceapp-panel-thumb" src="${mascotSrc}" alt="Mascota EnlacApp" />
        <h4 id="enlaceapp-panel-title">¡Hola! ¿En qué te ayudo?</h4>
      </div>
      <p id="enlaceapp-panel-desc">
        Soy tu guía EnlacApp. Te acompaño por la página para ubicar módulos, demos y reportes sin alterar tu sistema contable. También puedes arrastrarme donde prefieras.
      </p>

      <button type="button" class="enlaceapp-btn-primary" id="enlaceapp-highlight">
        ▶ Iniciar recorrido guiado
      </button>

      <div class="enlaceapp-tour-nav" id="enlaceapp-tour-nav" hidden>
        <button type="button" class="enlaceapp-btn-secondary" id="enlaceapp-prev">← Anterior</button>
        <button type="button" class="enlaceapp-btn-primary" id="enlaceapp-next">Siguiente →</button>
      </div>

      <div class="enlaceapp-quick-links">
        ${
          PAGE_TYPE !== "demo"
            ? `<a class="enlaceapp-quick-link" href="./demo.html"><span>⚡ Ir al Laboratorio de Demos</span><span>→</span></a>`
            : `<a class="enlaceapp-quick-link" href="./index.html"><span>🏠 Volver al Portafolio</span><span>→</span></a>`
        }
        ${
          PAGE_TYPE !== "videos"
            ? `<a class="enlaceapp-quick-link" href="./videos.html"><span>🎬 Ver Videos Demo (5 modelos)</span><span>→</span></a>`
            : ""
        }
        <a class="enlaceapp-quick-link" href="./terminos.html"><span>🛡 Términos y alcance fiscal</span><span>→</span></a>
        <a class="enlaceapp-quick-link" href="${waHref}" target="_blank" rel="noopener noreferrer"><span>💬 Cotizar por WhatsApp</span><span>↗</span></a>
      </div>
    </div>

    <button id="enlaceapp-toggle" type="button" aria-label="Abrir asistente guía EnlacApp" title="Guía EnlacApp (clic para abrir o arrastra para mover)">
      <span class="enlaceapp-avatar-clip">
        <img src="${mascotSrc}" alt="Mascota guía EnlacApp" />
      </span>
      <span class="enlaceapp-online-dot" aria-hidden="true"></span>
    </button>
  `;

  document.body.appendChild(widget);

  const toggle = document.getElementById("enlaceapp-toggle");
  const panel = document.getElementById("enlaceapp-panel");
  const closePanelBtn = document.getElementById("enlaceapp-close-panel");
  const bubble = document.getElementById("enlaceapp-bubble");
  const bubbleText = document.getElementById("enlaceapp-bubble-text");
  const bubbleClose = document.getElementById("enlaceapp-bubble-close");
  const stepBadge = document.getElementById("enlaceapp-step-badge");
  const panelTitle = document.getElementById("enlaceapp-panel-title");
  const panelDesc = document.getElementById("enlaceapp-panel-desc");
  const startBtn = document.getElementById("enlaceapp-highlight");
  const tourNav = document.getElementById("enlaceapp-tour-nav");
  const prevBtn = document.getElementById("enlaceapp-prev");
  const nextBtn = document.getElementById("enlaceapp-next");

  function clearSpotlight() {
    if (activeHighlightEl) {
      activeHighlightEl.classList.remove("enlaceapp-spotlight");
      activeHighlightEl = null;
    }
  }

  function moveMascotToDock(dock) {
    if (userDragged) return;
    const isMobile = window.innerWidth <= 720;
    const margin = isMobile ? 14 : 24;

    widget.classList.remove("is-free-drag");
    widget.style.top = "";

    if (isMobile || dock === "bottom-right") {
      widget.classList.remove("is-roaming");
      widget.style.left = "";
      widget.style.bottom = "";
      widget.style.alignItems = "flex-end";
      return;
    }

    // Measure actual current widget width & height (including open panel if visible)
    const fullW = Math.max(widget.offsetWidth || 74, panel.classList.contains("open") ? 310 : 74);
    const fullH = widget.offsetHeight || 74;
    const maxSafeBottom = Math.max(20, window.innerHeight - fullH - 96);

    widget.classList.add("is-roaming");
    let targetLeft = window.innerWidth - fullW - margin;
    let targetBottom = 20;

    if (dock === "bottom-left") {
      targetLeft = margin;
      // Sit cleanly above the bottom-left WhatsApp button (~48px + 20px margin = 68px)
      targetBottom = Math.min(88, maxSafeBottom);
      widget.style.alignItems = "flex-start";
    } else if (dock === "right-mid") {
      targetLeft = window.innerWidth - fullW - margin;
      targetBottom = Math.min(110, maxSafeBottom);
      widget.style.alignItems = "flex-end";
    } else {
      widget.style.alignItems = "flex-end";
    }

    widget.style.left = `${Math.max(margin, Math.min(window.innerWidth - fullW - margin, targetLeft))}px`;
    widget.style.bottom = `${Math.max(20, targetBottom)}px`;
  }

  function showBubble(message, durationMs = 5500) {
    if (bubbleDismissed || panel.classList.contains("open")) return;
    bubbleText.textContent = message;
    bubble.classList.add("is-visible");
    clearTimeout(showBubble._t);
    showBubble._t = setTimeout(() => {
      bubble.classList.remove("is-visible");
    }, durationMs);
  }

  function goToStop(index) {
    if (!stops.length) return;
    currentStop = ((index % stops.length) + stops.length) % stops.length;
    const stop = stops[currentStop];
    const target =
      document.querySelector(stop.selector) ||
      document.querySelector("[data-guide-target]") ||
      document.querySelector("main, header");

    clearSpotlight();
    userDragged = false;
    moveMascotToDock(stop.dock);

    stepBadge.textContent = `Paso ${currentStop + 1} de ${stops.length}`;
    panelTitle.textContent = stop.title;
    panelDesc.textContent = stop.text;
    startBtn.hidden = true;
    tourNav.hidden = false;
    nextBtn.textContent = currentStop === stops.length - 1 ? "Finalizar ✓" : "Siguiente →";

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "center" });
      target.classList.add("enlaceapp-spotlight");
      activeHighlightEl = target;
      clearTimeout(goToStop._t);
      goToStop._t = setTimeout(() => {
        if (activeHighlightEl === target) target.classList.remove("enlaceapp-spotlight");
      }, 3600);
    }
  }

  function resetPanelHome() {
    clearSpotlight();
    currentStop = -1;
    stepBadge.textContent = "✦ Guía interactiva";
    panelTitle.textContent = "¡Hola! ¿En qué te ayudo?";
    panelDesc.textContent =
      "Soy tu guía EnlacApp. Te acompaño por la página para ubicar módulos, demos y reportes sin alterar tu sistema contable. También puedes arrastrarme donde prefieras.";
    startBtn.hidden = false;
    tourNav.hidden = true;
    moveMascotToDock("bottom-right");
  }

  // Drag-and-drop support (mouse & touch) without blocking regular clicks
  let dragging = false;
  let moved = false;
  let startX = 0;
  let startY = 0;
  let origLeft = 0;
  let origTop = 0;

  toggle.addEventListener("pointerdown", (e) => {
    dragging = true;
    moved = false;
    startX = e.clientX;
    startY = e.clientY;
    const rect = widget.getBoundingClientRect();
    origLeft = rect.left;
    origTop = rect.top;
    toggle.setPointerCapture(e.pointerId);
  });

  toggle.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
      moved = true;
      userDragged = true;
      widget.classList.add("is-free-drag", "is-dragging");
      widget.classList.remove("is-roaming");
      widget.style.bottom = "";
      const maxX = window.innerWidth - widget.offsetWidth - 10;
      const maxY = window.innerHeight - widget.offsetHeight - 10;
      const nextX = Math.max(10, Math.min(maxX, origLeft + dx));
      const nextY = Math.max(76, Math.min(maxY, origTop + dy));
      widget.style.left = `${nextX}px`;
      widget.style.top = `${nextY}px`;
      widget.style.alignItems = nextX < window.innerWidth / 2 ? "flex-start" : "flex-end";
    }
  });

  toggle.addEventListener("pointerup", (e) => {
    if (!dragging) return;
    dragging = false;
    widget.classList.remove("is-dragging");
    if (toggle.hasPointerCapture(e.pointerId)) {
      toggle.releasePointerCapture(e.pointerId);
    }
    if (!moved) {
      const willOpen = !panel.classList.contains("open");
      panel.classList.toggle("open", willOpen);
      bubble.classList.remove("is-visible");
      if (!willOpen) clearSpotlight();
    }
  });

  closePanelBtn.addEventListener("click", () => {
    panel.classList.remove("open");
    clearSpotlight();
  });

  bubbleClose.addEventListener("click", () => {
    bubbleDismissed = true;
    bubble.classList.remove("is-visible");
  });

  startBtn.addEventListener("click", () => goToStop(0));
  prevBtn.addEventListener("click", () => goToStop(currentStop - 1));
  nextBtn.addEventListener("click", () => {
    if (currentStop >= stops.length - 1) {
      panel.classList.remove("open");
      resetPanelHome();
      showBubble("¡Recorrido completado! Si necesitas algo más, aquí sigo.", 4500);
    } else {
      goToStop(currentStop + 1);
    }
  });

  // Gentle scroll-aware contextual roaming & tips on desktop
  if (PAGE_TYPE === "home" && "IntersectionObserver" in window) {
    const scrollHints = [
      { id: "catalogo-web", msg: "🛍 Prueba el carrito móvil o pulsa 'Realizar demo' para emitir salidas." },
      { id: "excel-a-sistema", msg: "🚚 En la demo logística puedes cambiar estatus y ver cantidades exactas." },
      { id: "arquitectura-integral", msg: "🛡 Tu sistema administrativo actual sigue 100% intacto." },
      { id: "contacto", msg: "💬 ¿Quieres una herramienta así para tu negocio? ¡Te ayudo a cotizar!" },
    ];
    const shownIds = new Set();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || panel.classList.contains("open")) return;
          const hint = scrollHints.find((h) => h.id === entry.target.id);
          if (hint && !shownIds.has(hint.id)) {
            shownIds.add(hint.id);
            showBubble(hint.msg, 4800);
          }
        });
      },
      { threshold: 0.35 }
    );

    setTimeout(() => {
      scrollHints.forEach((h) => {
        const el = document.getElementById(h.id);
        if (el) obs.observe(el);
      });
    }, 800);
  }

  // Initial friendly greeting after 1.6s
  setTimeout(() => {
    if (PAGE_TYPE === "demo") {
      showBubble("🧪 ¡Hola! Cambia de sistema en la lista desplegable para explorar las 5 demos.", 5200);
    } else if (PAGE_TYPE === "terminos") {
      showBubble("🛡 Tócame si quieres un resumen rápido de nuestras cláusulas clave.", 4800);
    } else {
      showBubble("👋 ¡Hola! Soy tu guía EnlacApp. Tócame para un recorrido interactivo.", 5200);
    }
  }, 1600);

  window.addEventListener("resize", () => {
    if (!userDragged && currentStop >= 0) {
      moveMascotToDock(stops[currentStop].dock);
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMascotGuide);
} else {
  initMascotGuide();
}
