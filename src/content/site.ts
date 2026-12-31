// Todo lo editable por el cliente vive aquí.
export const site = {
  // Pendiente del cliente: enlace de WhatsApp o formulario, ej. "https://wa.me/57..."
  quoteUrl: "",
  nav: [
    { label: "Inicio", id: "inicio" },
    { label: "Servicios", id: "servicios" },
    { label: "Proyectos", id: "proyectos" },
    { label: "Nosotros", id: "nosotros" },
    { label: "Contacto", id: "contacto" },
  ],
  // Pendiente del cliente: URLs de sus perfiles
  social: { instagram: "", facebook: "", tiktok: "", youtube: "" },
  // Para mostrar un trabajo: poner la foto en public/images y su ruta en `image`.
  // Sin imagen se muestra la tarjeta morada del diseño.
  projects: Array.from({ length: 9 }, (_, i) => ({
    title: `Proyecto ${i + 1}`,
    image: "",
  })),
};
