/**
 * Configuración global y ramas del portafolio interactivo de EnlacApp.
 * Ubicación recomendada en tu proyecto: data/branches.js
 *
 * Cómo actualizar medios:
 * 1. Sube tus imágenes o videos a Cloudinary.
 * 2. Cambia `mediaType` a 'image' o 'video'.
 * 3. Pega el enlace seguro (https://...) en `mediaUrl`.
 */

export const SITE_CONFIG = {
  brandName: "EnlacApp",
  slogan: "Soluciones que se adaptan a tu forma exacta de trabajar",
  serviceMode: "Servicio remoto",
  logoPath: "./assets/logo-enlacapp.png", // Logo oficial de EnlacApp (PNG transparente)
  mascotPath: "./assets/mascot-enlacapp.jpg", // Mascota guía interactiva (puedes cambiar por una URL pública o GIF)
  contact: {
    phoneDisplay: "04145732553",
    whatsappNumber: "584145732553",
    whatsappBaseUrl: "https://wa.me/584145732553",
    email: "enlacapp.contacto@gmail.com",
    instagramUrl: "https://www.instagram.com/", // Actualiza con el enlace exacto de tu perfil
  },
  theme: {
    primaryBlue: "#0056B3",
    techCyan: "#00B4D8",
    amberAccent: "#F59E0B",
    deepNavy: "#061830",
    lightBg: "#F4F8FC",
    surfaceWhite: "#FFFFFF",
  },
};

export const AUTOMATION_BRANCHES = [
  {
    id: "catalogo-web",
    order: 1,
    category: "Ventas y Pedidos",
    badge: "Caso Real · JD Parfum",
    title: "Catálogo Web Móvil con Pedidos a WhatsApp",
    subtitle:
      "Deja de enviar fotos y precios uno por uno por chat. Tus clientes exploran, eligen y te envían el pedido listo para despachar.",
    problem:
      "Responder mensajes repetitivos pasando fotos, disponibilidad y precios manualmente consume horas, genera confusiones en los totales y hace perder ventas cuando tardas en contestar.",
    solution:
      "Diseñamos un catálogo web ligero y pensado para celulares (ideal para tráfico de Instagram) con buscador, categorías, carrito con cálculo automático y botón directo a WhatsApp. Si tu sistema administrativo lo permite, también podemos conectarlo a tu stock real.",
    highlights: [
      "Navegación rápida tipo app desde cualquier celular",
      "Carrito inteligente con cálculo automático del total",
      "Pedido estructurado directo a tu WhatsApp",
      "Conexión opcional al inventario real de tu sistema",
    ],
    mediaType: "none", // Cambia a 'image' o 'video' cuando pegues tu enlace de Cloudinary
    mediaUrl: "",
    mediaCaption: "Demo móvil del catálogo interactivo desarrollado para JD Parfum",
    simulatorType: "catalog",
    ctaText: "Quiero un catálogo para mi negocio",
    ctaMessage:
      "Hola EnlacApp, vi el catálogo web en su portafolio y quiero cotizar uno para mi negocio.",
    simulatorData: {
      storeName: "JD Parfum",
      categories: ["Todos", "Caballero", "Dama", "Unisex"],
      products: [
        {
          id: "jd-01",
          name: "Aroma Nocturno EDP 100ml",
          category: "Caballero",
          price: 42.0,
          stock: 14,
          tag: "Más vendido",
        },
        {
          id: "jd-02",
          name: "Brisa Floral Intense 100ml",
          category: "Dama",
          price: 38.5,
          stock: 9,
          tag: "Nuevo",
        },
        {
          id: "jd-03",
          name: "Ámbar & Cedro Reserve 75ml",
          category: "Unisex",
          price: 48.0,
          stock: 4,
          tag: "Últimas unidades",
        },
        {
          id: "jd-04",
          name: "Citrus Fresh Sport 100ml",
          category: "Caballero",
          price: 34.0,
          stock: 18,
          tag: "En stock",
        },
      ],
    },
  },
  {
    id: "excel-a-sistema",
    order: 2,
    category: "Automatización de Procesos",
    badge: "Flujo en 3 Pasos",
    title: "De Excel Desordenado a Sistema Automatizado",
    subtitle:
      "Transforma hojas de cálculo llenas de errores de copiado en un formulario inteligente con flujo continuo: Captura, Procesa y Analiza.",
    problem:
      "Trabajar con múltiples archivos de Excel sueltos provoca fórmulas rotas, datos duplicados, versiones desactualizadas y horas perdidas buscando información básica.",
    solution:
      "Convertimos tus hojas manuales en una aplicación limpia con formularios guiados, validaciones automáticas y cálculos en segundo plano. Todo queda centralizado y listo para consultar desde cualquier lugar.",
    highlights: [
      "Paso 1 — Captura: formularios limpios con validación de datos",
      "Paso 2 — Procesa: cálculos y cruces automáticos sin intervención manual",
      "Paso 3 — Analiza: resultados claros en tiempo real sin copiar y pegar",
      "Diseño adaptado exactamente a tu flujo operativo actual",
    ],
    mediaType: "none",
    mediaUrl: "",
    mediaCaption: "Transformación visual de hoja de cálculo manual a formulario inteligente",
    simulatorType: "excel-transform",
    ctaText: "Automatizar mis hojas de Excel",
    ctaMessage:
      "Hola EnlacApp, manejo varios procesos en Excel y me gustaría pasarlos a un sistema automatizado.",
    simulatorData: {
      steps: [
        {
          step: 1,
          label: "Captura",
          description: "Formulario guiado sin campos libres propensos a error.",
        },
        {
          step: 2,
          label: "Procesa",
          description: "Cálculo automático de montos, estados y validaciones.",
        },
        {
          step: 3,
          label: "Analiza",
          description: "Resumen inmediato listo para auditar y tomar decisiones.",
        },
      ],
      beforeMessyRows: [
        { cell: "A4", value: "Cliente: Juan P. (sin rif)", issue: "Dato incompleto" },
        { cell: "C9", value: "#¡REF! / $450??", issue: "Fórmula rota" },
        { cell: "E12", value: "Pagado?? confirmar", issue: "Estado ambiguo" },
      ],
      afterFormDefaults: {
        client: "Comercializadora Norte C.A.",
        service: "Despacho Mayorista",
        quantity: 12,
        unitPrice: 28.5,
        status: "Validado automáticamente",
      },
    },
  },
  {
    id: "reportes-vs-dashboards",
    order: 3,
    category: "Analítica y Decisiones",
    badge: "Auditoría + Tiempo Real",
    title: "Reportes vs. Dashboards Estratégicos",
    subtitle:
      "Aprende a combinar el respaldo exacto de los reportes históricos con la velocidad de acción de los dashboards en vivo.",
    problem:
      "Muchos negocios confunden reportes con tableros o solo revisan números a fin de mes, descubriendo fallos de caja, fugas o quiebres de stock cuando ya es tarde para corregirlos.",
    solution:
      "Construimos ambas capas conectadas a tus datos: reportes detallados para responder '¿qué pasó exactamente?' (conciliaciones, cierres y detección de fallos por SKU) y dashboards visuales para responder '¿qué está pasando ahora?' y actuar en el momento.",
    highlights: [
      "Reporte: auditoría histórica, cierres y detección de inconsistencias",
      "Dashboard: ventas del día, margen y alertas operativas al instante",
      "Estrategia combinada para gerencia, administración y operaciones",
      "Cero trabajo manual exportando y armando gráficos cada semana",
    ],
    mediaType: "none",
    mediaUrl: "",
    mediaCaption: "Comparativa estratégica de Reporte Histórico vs. Dashboard en Vivo",
    simulatorType: "analytics",
    ctaText: "Quiero ver mis datos con claridad",
    ctaMessage:
      "Hola EnlacApp, me interesa implementar reportes y dashboards a medida para mi empresa.",
    simulatorData: {
      companyExample: "Distribuidora Andina",
      reportView: {
        question: "¿Qué pasó exactamente?",
        period: "Cierre Semanal Auditado",
        totalClosed: "$18,450.00",
        findings: [
          {
            sku: "SKU-402",
            detail: "Diferencia de precio en 3 facturas",
            impact: "-$145.00",
            severity: "alta",
          },
          {
            sku: "SKU-118",
            detail: "Registro duplicado en nota de entrega",
            impact: "Corregido",
            severity: "media",
          },
          {
            sku: "SKU-890",
            detail: "Producto de baja rotación (42 días sin salida)",
            impact: "Capital retenido",
            severity: "baja",
          },
        ],
      },
      dashboardView: {
        question: "¿Qué está pasando ahora?",
        liveLabel: "Actualizado hoy · En vivo",
        kpis: [
          { label: "Ventas del día", value: "$2,840.00", trend: "+14%" },
          { label: "Margen operativo", value: "31.4%", trend: "+2.1%" },
          { label: "Pedidos en curso", value: "19", trend: "Activos" },
          { label: "Alertas de stock", value: "3 SKUs", trend: "Atención" },
        ],
      },
    },
  },
  {
    id: "arquitectura-integral",
    order: 4,
    category: "Alcance y Arquitectura",
    badge: "Tu Sistema Sigue Intacto",
    title: "Qué Somos, Qué No Somos y Cómo Nos Conectamos",
    subtitle:
      "No reemplazamos tu sistema administrativo ni contable. Complementamos toda tu operación alrededor de tu base de datos actual.",
    problem:
      "El mayor temor al automatizar es pensar que hay que cambiar el software contable, arriesgar el cumplimiento fiscal o detener la empresa por una migración traumática.",
    solution:
      "En EnlacApp no estamos fiscalmente homologados ni sustituimos tu núcleo administrativo/contable. Ordenamos los procesos previos (catálogo y logística de pre-facturación), respetamos tu sistema actual intacto y nos conectamos a su base de datos para crear dashboards y reportes a medida.",
    highlights: [
      "NO reemplazamos tu sistema administrativo ni exigimos migración",
      "SÍ ordenamos catálogo web y logística previa a la facturación",
      "SÍ respetamos al 100% tu núcleo contable y fiscal actual",
      "SÍ conectamos tu base de datos a reportes y dashboards a medida",
    ],
    mediaType: "none",
    mediaUrl: "",
    mediaCaption: "Flujo operativo de EnlacApp conectado a tu sistema administrativo intacto",
    simulatorType: "architecture",
    ctaText: "Consultar compatibilidad con mi sistema",
    ctaMessage:
      "Hola EnlacApp, quiero saber cómo pueden conectar reportes o catálogos a mi sistema administrativo actual sin reemplazarlo.",
    simulatorData: {
      nodes: [
        {
          id: "node-1",
          step: "01",
          title: "Catálogo Web",
          owner: "EnlacApp",
          role: "Captación y pedidos digitales",
          description:
            "Tus clientes exploran productos o insumos con precios claros y stock actualizado, generando pedidos ordenados desde el móvil.",
        },
        {
          id: "node-2",
          step: "02",
          title: "Logística y Pre-facturación",
          owner: "EnlacApp",
          role: "Orden previo a documentación oficial",
          description:
            "Organizamos recepción de pedidos, validación de existencias, despacho y preparación de datos antes de emitir la factura oficial.",
        },
        {
          id: "node-3",
          step: "03",
          title: "Base de Datos del Sistema Administrativo",
          owner: "Tu Sistema Actual (Intacto)",
          role: "Núcleo contable y fiscal protegido",
          description:
            "Tu software administrativo y contable sigue operando exactamente igual, sin migraciones forzadas ni alteraciones fiscales.",
        },
        {
          id: "node-4",
          step: "04",
          title: "Dashboards y Reportes a Medida",
          owner: "EnlacApp",
          role: "Inteligencia y control de negocio",
          description:
            "Nos conectamos de forma segura a los datos que ya genera tu sistema para ofrecer indicadores en vivo y reportes gerenciales claros.",
        },
      ],
    },
  },
  {
    id: "control-inventario",
    order: 5,
    category: "Control Operativo",
    badge: "Prevención de Quiebres",
    title: "Control Operativo e Inventario Inteligente",
    subtitle:
      "Detecta productos críticos antes de quedarte sin stock y frena la compra de artículos estancados sin alterar tu facturación.",
    problem:
      "Darse cuenta de que un producto estrella se agotó justo cuando el cliente quiere comprarlo —o tener dinero inmovilizado en mercancía que no rota— frena el crecimiento del negocio.",
    solution:
      "Creamos vistas operativas por semáforo que monitorean existencias mínimas, velocidad de rotación y sugerencias automáticas de reposición para que compres a tiempo y con criterio.",
    highlights: [
      "Alertas visuales de stock crítico antes del quiebre",
      "Identificación rápida de productos de baja rotación",
      "Cálculo automático de cantidades sugeridas para reposición",
      "Compatible con tu flujo actual de compras y almacén",
    ],
    mediaType: "none",
    mediaUrl: "",
    mediaCaption: "Panel operativo de alertas de reposición y rotación de inventario",
    simulatorType: "inventory",
    ctaText: "Optimizar mi control de inventario",
    ctaMessage:
      "Hola EnlacApp, necesito mejorar el control de inventario y alertas de reposición en mi negocio.",
    simulatorData: {
      items: [
        {
          sku: "INV-101",
          name: "Insumo Empaque Premium 500u",
          currentStock: 6,
          minStock: 20,
          dailySales: 4,
          status: "critico",
          suggestedReorder: 34,
        },
        {
          sku: "INV-204",
          name: "Válvula Estándar 1/2 Pulgada",
          currentStock: 11,
          minStock: 15,
          dailySales: 2,
          status: "critico",
          suggestedReorder: 19,
        },
        {
          sku: "INV-309",
          name: "Accesorio Edición Anterior",
          currentStock: 64,
          minStock: 10,
          dailySales: 0.1,
          status: "baja-rotacion",
          suggestedReorder: 0,
        },
        {
          sku: "INV-415",
          name: "Repuesto Línea Comercial A",
          currentStock: 48,
          minStock: 25,
          dailySales: 3,
          status: "optimo",
          suggestedReorder: 0,
        },
      ],
    },
  },
];
