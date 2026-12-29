export const profile = {
  name: "Gerónimo Méndez",
  title: "Desarrollador Web Full-Stack",
  email: "geromendez199@gmail.com",
  phone: "+54 9 3492 680779",
  whatsapp: "https://wa.me/5493492680779",
  linkedin: "https://www.linkedin.com/in/-geromendez-/",
  github: "https://github.com/geromendez199",
  location: "Rafaela, Santa Fe, Argentina",
  intro:
    "Trabajo con Next.js y TypeScript. Desarrollo aplicaciones en producción que conectan las ventas online y en sucursal con la gestión de pedidos y stock.",
  availability: "Disponible para empleo",
  bio: "Estudio Ingeniería en Computación en la UNRaf y trabajo como desarrollador full-stack. En Insupec gestiono ventas en el local, la tienda online y Mercado Libre. Esa experiencia guía cómo diseño las herramientas que uso a diario. También hago fotografía y filmación aérea con drones.",
  cv: "/cv-geronimo-mendez.pdf",
  status: "Disponible para proyectos y posiciones full-stack",
};
export const sections = [
  "Proyectos",
  "Sobre mí",
  "Experiencia",
  "Stack",
  "Educación",
  "Contacto",
];
export const categories = [
  "Todos",
  "E-commerce",
  "SaaS / Paneles",
  "Marketplace",
  "Reservas",
  "Web Institucional",
];
export const projects: Project[] = [
  {
    name: "Insupec",
    role: "Desarrollador Full-Stack & Responsable Comercial",
    scope: "E-commerce público y panel de administración propio",
    highlights: [
      "Catálogo por categorías, buscador, carrito y envíos a todo el país con atención por WhatsApp",
      "Panel admin con creación, importación/exportación masiva de productos, control de stock, pedidos y valorización de inventario",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "Tailwind CSS",
      "SheetJS (xlsx)",
    ],
    url: "https://www.insupec.com.ar",
    subtitle: "Tienda online + panel de administración | Insumos pecuarios",
    categories: ["E-commerce"],
    problem:
      "Vender insumos a todo el país sin perder el control del inventario.",
    site: "E-commerce de Insupec S.A. con catálogo por categorías, buscador, carrito, envíos a todo el país y atención por WhatsApp.",
    panel:
      "Incluye panel de administración propio para gestionar, crear, importar y exportar productos, controlar stock, administrar pedidos, ver tráfico y valorizar el inventario.",
    image: "/proyectos/insupec.webp",
    color: "#305951",
    badge: "",
  },
  {
    name: "El Yagua Hospital Veterinario",
    role: "Desarrollador Full-Stack",
    scope: "Tienda online y panel de gestión integral (/admin)",
    highlights: [
      "Unifica operación de mostrador y venta online con retiro en sucursal o envío",
      "Panel integral con POS, caja, cobros, facturación ARCA, remitos, cuentas corrientes, clientes, agenda y club de puntos",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "Tailwind CSS",
      "SheetJS (xlsx)",
    ],
    url: "https://elyagua.com",
    subtitle: "Tienda online + panel de gestión integral | Rafaela",
    categories: ["E-commerce", "SaaS / Paneles"],
    problem: "Unificar la operación del mostrador y la tienda online.",
    site: "Sitio y tienda con catálogo, ofertas, programa de puntos, retiro en tienda o envío.",
    panel:
      "Su panel de control integra ventas online y en sucursal, punto de venta (POS), caja, cobros, facturación ARCA, remitos, cuentas corrientes, clientes, agenda y club de puntos.",
    image: "/proyectos/el-yagua.webp",
    color: "#3f507c",
    badge: "",
  },
  {
    name: "Rafaela Tech",
    role: "Desarrollador Full-Stack",
    scope: "Marketplace local de equipos Apple nuevos y usados",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Neon PostgreSQL",
      "Cloudinary",
      "Cloudflare Pages",
    ],
    highlights: [
      "Wizard de publicación en 3 pasos con catálogos JSON precargados (modelo, color y capacidad)",
      "Subida de hasta 3 fotos comprimidas en WebP y contacto directo por WhatsApp",
      "Opción de publicaciones destacadas por 7 días con Mercado Pago",
    ],
    url: "https://rafaelatech.com/",
    subtitle: "Marketplace de equipos Apple nuevos y usados en Rafaela",
    categories: ["Marketplace"],
    problem:
      "Comparar equipos disponibles en Rafaela cuando los avisos están dispersos y cada vendedor describe el producto de una manera distinta.",
    site: "Rafaela Tech reúne avisos de particulares que compran y venden iPhone, iPad y Mac. El buscador permite filtrar por modelo, color o capacidad. Las fichas muestran fotos, precio y, en los iPhone, el estado de la batería. Cada vendedor puede publicar y gestionar sus avisos.",
    panel: "",
    image: "/proyectos/rafaela-tech.webp",
    color: "#007aff",
  },
  {
    name: "ETVEK",
    role: "Desarrollador Full-Stack",
    scope: "Sitio institucional y panel de gestión",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Prisma",
      "Tailwind CSS",
      "Vercel Blob",
    ],
    url: "https://etvek-web.vercel.app",
    subtitle:
      "Sitio institucional + panel | Estudio Técnico Vocal de Eliana Kestler",
    categories: ["SaaS / Paneles", "Web Institucional"],
    problem: "Coordinar admisiones y horarios entre seis países.",
    site: "Plataforma para estudio de entrenamiento y rehabilitación vocal 100% online (Argentina, Chile, Colombia, México, EE. UU. y Uruguay). Incluye cuatro programas, detección automática de zona horaria, formulario de solicitud y WhatsApp con mensaje prellenado.",
    panel:
      "Panel interno para gestionar solicitudes, admisiones, comprobantes, programas, trayectoria, testimonios y biblioteca de archivos.",
    image: "/proyectos/etvek.webp",
    color: "#644876",
    badge: "",
  },
  {
    name: "Forrajería Guntern",
    role: "Desarrollador Full-Stack",
    scope: "Tienda con pedidos por WhatsApp y panel de administración",
    stack: ["Next.js", "TypeScript", "React", "PostgreSQL", "Supabase"],
    url: "https://guntern-tienda.vercel.app",
    subtitle: "Tienda con pedidos por WhatsApp + panel | Rafaela",
    categories: ["E-commerce"],
    problem: "Recibir pedidos completos por WhatsApp con precios actualizados.",
    site: "Catálogo de alimentos para mascotas, artículos de limpieza y accesorios donde el cliente arma el carrito y envía el pedido por WhatsApp.",
    panel:
      "El panel administra pedidos, productos, precios y stock, club de puntos, importación desde Excel, categorías y marcas.",
    image: "/proyectos/guntern.webp",
    color: "#8b5839",
    badge: "",
  },
  {
    name: "Sofir Studio",
    role: "Desarrollador Full-Stack",
    scope: "Sitio profesional y panel de contenidos",
    stack: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    url: "https://www.sofirstudio.website",
    subtitle:
      "Sitio profesional + panel de contenidos | Medios audiovisuales y digitales",
    categories: ["SaaS / Paneles", "Web Institucional"],
    problem: "Mostrar trabajos y centralizar solicitudes y presupuestos.",
    site: "Sitio profesional orientado a recibir proyectos de clientes.",
    panel:
      "Su panel permite subir y ordenar proyectos, editar servicios y portada, recibir pedidos de impresión con archivos adjuntos y utilizar una calculadora de costo real de trabajo y precio sugerido.",
    image: "/proyectos/sofir.webp",
    color: "#42414e",
    badge: "",
  },
  {
    name: "Hipermascota Rafaela",
    role: "Desarrollador Full-Stack",
    scope: "Tienda de accesorios para mascotas con pedidos por WhatsApp",
    stack: [
      "Next.js",
      "TypeScript",
      "React",
      "Supabase",
      "Tailwind CSS",
      "Zustand",
    ],
    url: "https://hipermascotarafaelaweb.vercel.app/",
    subtitle: "Tienda de accesorios para mascotas con pedidos por WhatsApp",
    categories: ["E-commerce"],
    problem:
      "Recibir pedidos con el detalle de los productos elegidos y los datos de entrega sin tener que reunirlos mensaje por mensaje.",
    site: "El cliente explora el catálogo por categorías, agrega accesorios al carrito y envía el pedido por WhatsApp. La tienda confirma la disponibilidad y coordina el envío a domicilio.",
    panel: "",
    image: "/proyectos/hipermascota.webp",
    color: "#548319",
  },
  {
    name: "Tuki",
    role: "Desarrollador Full-Stack",
    scope: "Plataforma de reservas de canchas (pádel, tenis y fútbol 5)",
    stack: ["Next.js", "TypeScript", "React", "Supabase", "Tailwind CSS"],
    url: "https://tuki-app.com.ar",
    subtitle: "Reservas de canchas de pádel, tenis y fútbol 5",
    categories: ["Reservas"],
    problem:
      "Encontrar una cancha libre para el grupo sin tener que consultar precios y horarios en cada club.",
    site: "En Tuki elegís la ciudad y el deporte, comparás horarios disponibles y precios, y reservás una cancha de pádel, tenis o fútbol 5. En Mis turnos podés consultar tus reservas.",
    panel: "",
    image: "/proyectos/tuki.webp",
    color: "#002d68",
    badge: "En desarrollo / Versión de prueba",
  },
];
export const experience = [
  [
    "Responsable Comercial",
    "Insupec S.A.",
    "03/2026 – Actualidad",
    "Rafaela",
    "Desarrollé insupec.com.ar, canal de venta online con catálogo, carrito y panel de administración propio.\nGestiono ventas de e-commerce, Mercado Libre y sucursal, incluyendo precios, stock y pedidos.",
  ],
  [
    "Desarrollador Web Freelance",
    "Independiente",
    "09/2025 – Actualidad",
    "",
    "Desarrollo sitios, tiendas online y aplicaciones completas, desde el diseño hasta la puesta en producción.\nImplementé soluciones funcionales con paneles de gestión y ventas reales registradas.",
  ],
  [
    "Operador de Drones Freelance",
    "Desde Arriba",
    "02/2021 – Actualidad",
    "",
    "Produzco filmaciones y fotografías aéreas de eventos, inmuebles, comercios y paisajes con DJI Mini 4 Pro y DJI Avata 2 (FPV).",
  ],
  [
    "Auxiliar en Desarrollo Comercial",
    "Insupec S.A.",
    "2021 – 2022",
    "Rafaela",
    "Gestioné el e-commerce, la fotografía de productos y la carga de fichas técnicas para ventas online.",
  ],
  [
    "Dibujante Técnico",
    "Basso S.A.",
    "07/2018 – 12/2018",
    "Rafaela",
    "Desarrollé planos y modelos de distribución industrial con AutoCAD 2D y SolidWorks.",
  ],
];
export const stack = [
  ["Lenguajes", "TypeScript, JavaScript, Python, C/C++ (inicial/intermedio)."],
  [
    "Desarrollo Web",
    "Next.js, React, Tailwind CSS, Node.js (inicial/intermedio).",
  ],
  [
    "Bases de datos & Deploy",
    "PostgreSQL, Supabase, Neon PostgreSQL, Cloudinary, Cloudflare Pages, Vercel.",
  ],
  [
    "E-commerce & Operaciones",
    "Mercado Libre avanzado, Mercado Ads, gestión de catálogo, promociones, Mercado Envíos, reputación, posventa y métricas comerciales.",
  ],
  [
    "Herramientas & Diseño",
    "Git, GitHub · Desarrollo asistido por IA (Codex, ChatGPT) · Diseño técnico (AutoCAD 2D, SolidWorks).",
  ],
  ["Idiomas", "Español (Nativo) | Inglés (Intermedio / Alto)."],
];
export const education = [
  [
    "Ingeniería en Computación",
    "Universidad Nacional de Rafaela (UNRaf)",
    "2024 – En curso",
  ],
  [
    "Operador de VANT / Drone",
    "Universidad Nacional de Rosario (UNR)",
    "2021 – 2022",
  ],
  [
    "Técnico en Equipos e Instalaciones Electromecánicas",
    'E.E.T.P. N.° 460 "Guillermo Lehmann"',
    "2014 – 2018",
  ],
];
export type Project = {
  name: string;
  url: string;
  subtitle: string;
  categories: string[];
  problem: string;
  site: string;
  panel: string;
  role?: string;
  scope?: string;
  stack?: string[];
  gallery?: { src: string; alt: string }[];
  highlights?: string[];
  repoUrl?: string;
  badge?: string;
  image?: string;
  color: string;
};
