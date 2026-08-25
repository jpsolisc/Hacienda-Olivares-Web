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

  // URL pública del sitio (en vivo en Netlify).
  url: "https://hacienda-olivares-mx.netlify.app",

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
    // Número de WhatsApp del rancho.
    // Formato: código de país + número, solo dígitos (sin +, sin espacios).
    // +52 228 776 0164  ->  52 (México) + 2287760164 (10 dígitos)
    // Nota: si al hacer clic WhatsApp no encuentra el contacto, prueba
    //       anteponiendo un "1" después del 52 (ej. 5212287760164).
    number: "522287760164",

    // El mismo número, pero "bonito", como se muestra en la página de Contacto.
    display: "+52 228 776 0164",

    message: "Hola, me gustaría más información sobre Hacienda Olivares.",
  },

  // Correo de contacto (opcional). Si lo dejas vacío, no aparece en la página.
  email: "",

  // Dirección para mostrar en la página de Contacto (opcional).
  address: "Xico, Veracruz, México",

  /*
    ⚠️ NO SE USA POR AHORA (decidido 2026-08-25)
    ------------------------------------------------------------
    El formulario de Contacto ya NO manda correos: ahora abre
    WhatsApp con el mensaje listo. Esta clave se queda guardada
    por si algún día se quiere volver a activar el envío por
    correo, pero hoy no la lee ninguna página.

    ⭐ CLAVE DE WEB3FORMS (formulario de contacto)
    ------------------------------------------------------------
    Web3Forms es el servicio gratuito que envía a tu correo lo que
    la gente escribe en el formulario de la página de Contacto.

    CÓMO OBTENERLA (5 minutos, gratis):
      1. Entra a https://web3forms.com
      2. Escribe el correo donde quieres RECIBIR los mensajes.
      3. Te llega un correo con una "Access Key" (se ve así:
         "a1b2c3d4-e5f6-7890-abcd-ef1234567890").
      4. Pégala aquí abajo, entre las comillas.

    Mientras esté vacía, el formulario se muestra desactivado y la
    página invita a escribir por WhatsApp. No se rompe nada.
  */
  web3formsKey: "d2f2df36-72c3-45d0-96be-eea10ba1e088",

  /*
    MAPA DE GOOGLE (página de Contacto)
    ------------------------------------------------------------
    Por ahora buscamos el rancho por su nombre. Si el mapa no cae en
    el punto exacto, abre Google Maps, busca la ubicación real del
    rancho, y copia aquí lo que aparece en la barra de direcciones
    después de "?q=" — o simplemente pega las coordenadas,
    por ejemplo: "19.4245,-97.0021".
  */
  mapsQuery: "Hacienda Olivares, Xico, Veracruz, México",

  /*
    ⭐ ENLACE DE CAL.COM (página de Agendar)
    ------------------------------------------------------------
    Cal.com es el servicio gratuito donde la gente elige el día y la
    hora para visitar el rancho. Aquí va SOLO la parte final del
    enlace: lo que viene DESPUÉS de "cal.com/".

    Ejemplo — si tu enlace completo es:
        https://cal.com/haciendaolivares/reunion-de-hacienda
    aquí se escribe únicamente:
        "haciendaolivares/reunion-de-hacienda"

    Mientras esté vacío, la página de Agendar muestra un aviso
    amable e invita a escribir por WhatsApp. No se rompe nada.
  */
  calLink: "haciendaolivares/reunion-de-hacienda",
};

// Enlaces del menú de navegación (encabezado y pie de página).
export const navLinks = [
  { href: "/", label: "Inicio" },
  { href: "/fotos", label: "Fotos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/ubicacion", label: "Ubicación" },
  { href: "/agendar", label: "Agendar" },
  { href: "/contacto", label: "Contacto" },
];
