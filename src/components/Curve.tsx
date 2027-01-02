const caps = {
  lens: { top: "M0 97Q720-97 1440 97V101H0Z", bottom: "M0-1H1440V3Q720 197 0 3Z" },
  wave: {
    top: "M0 75C360-20 640-10 900 28S1290 72 1440 24V101H0Z",
    bottom: "M0-1H1440V3C1130 125 330 125 0 42Z",
  },
};

/** Fondo lila con bordes curvos de altura fija: no se deforma cuando la sección crece en móvil. */
export function CurvedBackground({ shape }: { shape: keyof typeof caps }) {
  const cap = (side: "top" | "bottom") => (
    <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="block h-10 w-full shrink-0 fill-lilac sm:h-16 lg:h-20">
      <path d={caps[shape][side]} />
    </svg>
  );
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col">
      {cap("top")}
      <div className="-my-px flex-1 bg-lilac" />
      {cap("bottom")}
    </div>
  );
}
