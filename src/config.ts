/*
  ============================================================
  CONFIGURACIÓN DEL SITIO — Hacienda Olivares
  ------------------------------------------------------------
  Este es el lugar central para editar la información del sitio.
  Si necesitas cambiar el número de WhatsApp, las redes sociales
  o la descripción, hazlo AQUÍ y se actualizará en todo el sitio.
  ============================================================
*/

export const site = {
  name: "Hacienda Olivares",

  // Descripción corta del sitio (se usa en buscadores y al compartir el enlace).
  description:
    "Hacienda Olivares: rancho y jardín de eventos en Xico, Veracruz. Un escenario elegante y natural para bodas y celebraciones inolvidables.",

  // URL pública del sitio. La actualizaremos cuando publiquemos en Netlify.
  url: "https://hacienda-olivares.netlify.app",

  location: "Xico, Veracruz, México",

  // Imagen que aparece al compartir el enlace en WhatsApp/Instagram (1200x630 px).
  // Agrega el archivo a public/images/og-image.jpg cuando lo tengas.
  ogImage: "/images/og-image.jpg",

  // Redes sociales (del brief del proyecto)
  social: {
    facebook: "https://www.facebook.com/p/Hacienda-Olivares-61576056306973/",
    instagram: "https://www.instagram.com/haciendaolivares",
  },

  whatsapp: {
    // ⚠️ PENDIENTE: reemplaza esto con el número REAL de WhatsApp del rancho.
    // Formato: código de país + número, solo dígitos (sin +, sin espacios).
    // Ejemplo para México (lada 228 de Xalapa): 52 + 1 + 2281234567
    number: "5212281234567",
    message: "Hola, me gustaría más información sobre Hacienda Olivares.",
  },

  // Correo de contacto (opcional, lo usaremos en la página de Contacto).
  email: "",
};

// Enlaces del menú de navegación (encabezado y pie de página).
export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/fotos", label: "Fotos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/agendar", label: "Agendar" },
  { href: "/contacto", label: "Contacto" },
];
