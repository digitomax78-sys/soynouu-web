import { Gem, MonitorSmartphone, PenTool, Printer, Shirt } from "lucide-react";
import { SectionHead } from "./SectionHead";

const services = [
  { icon: PenTool, lines: ["Diseño", "de marca"] },
  { icon: Printer, lines: ["Impresión"] },
  { icon: Shirt, lines: ["Personalizados", "DTF"] },
  { icon: Gem, lines: ["Merchandising", "y promocionales"] },
  { icon: MonitorSmartphone, lines: ["Diseño", "web"] },
];

export function Services() {
  return (
    <section
      id="servicios"
      className="pt-28 pb-32 lg:pt-32 lg:pb-40"
    >
      <div className="wrap">
        <SectionHead
          top="Nuestros"
          bottom="servicios"
          text="Soluciones creativas e integrales para marcas, negocios y emprendimientos."
        />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-6 lg:grid-cols-5 lg:gap-6">
          {services.map(({ icon: Icon, lines }, i) => (
            <li
              key={lines.join()}
              className="group flex flex-col items-center gap-4 rounded-3xl bg-lilac px-2 py-9 text-center text-night transition-transform duration-300 last:max-md:col-span-2 hover:-translate-y-2 md:max-lg:col-span-2 md:max-lg:nth-[n+4]:col-span-3 lg:py-10"
            >
              <Icon aria-hidden strokeWidth={1.6} className={`size-16 text-violet transition-transform duration-300 group-hover:scale-110 lg:size-18 ${i === 0 ? "-rotate-90" : ""}`} />
              <h3 className="text-lg leading-tight font-semibold tracking-tight sm:text-xl xl:text-[1.4rem]">
                {lines.map((line) => (
                  <span key={line} className="block">{line}</span>
                ))}
              </h3>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
