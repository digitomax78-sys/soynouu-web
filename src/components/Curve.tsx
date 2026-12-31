const fills = {
  lens: ["#e0d0f7", "#f4edfe", "#f4edfe", "#e0d0f7"],
  wave: ["#ebe0fb", "#f5eeff", "#efe5fd", "#d9c4f4"],
};
const caps = {
  lens: { top: "M0 97Q720-97 1440 97V101H0Z", bottom: "M0-1H1440V3Q720 197 0 3Z" },
  wave: {
    top: "M0 75C360-20 640-10 900 28S1290 72 1440 24V101H0Z",
    bottom: "M0-1H1440V3C1130 125 330 125 0 42Z",
  },
};

/** Fondo claro con bordes curvos de altura fija: no se deforma cuando la sección crece en móvil. */
export function CurvedBackground({ shape }: { shape: keyof typeof caps }) {
  const c = fills[shape];
  const cap = (side: "top" | "bottom") => (
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="block h-10 w-full shrink-0 sm:h-16 lg:h-20"
    >
      <defs>
        <linearGradient id={`${shape}-${side}`} gradientUnits="userSpaceOnUse" x1="0" x2="1440">
          {c.map((color, i) => (
            <stop key={i} offset={[0, 0.3, 0.7, 1][i]} stopColor={color} />
          ))}
        </linearGradient>
      </defs>
      <path d={caps[shape][side]} fill={`url(#${shape}-${side})`} />
    </svg>
  );
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col">
      {cap("top")}
      <div
        className="-my-px flex-1"
        style={{ background: `linear-gradient(90deg, ${c[0]}, ${c[1]} 30%, ${c[2]} 70%, ${c[3]})` }}
      />
      {cap("bottom")}
    </div>
  );
}
