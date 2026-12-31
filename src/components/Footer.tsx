import { site } from "@/content/site";
import { Logo } from "./brand";

const icons = {
  instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r=".6" fill="currentColor" />
    </g>
  ),
  facebook: <path d="M14 8.5V6.3c0-1 .3-1.6 1.7-1.6H18V1.2C17.6 1.1 16.3 1 14.8 1 11.7 1 9.7 2.9 9.7 6.2v2.3H6.5v4h3.2V23H14V12.5h3.3l.6-4H14Z" />,
  tiktok: <path d="M16.2 1h-3.9v15.2a3.1 3.1 0 1 1-2.2-3V9.2a7 7 0 1 0 6.1 7V8.5a8.3 8.3 0 0 0 4.8 1.5V6.1A4.9 4.9 0 0 1 16.2 1Z" />,
  youtube: <path fillRule="evenodd" d="M4 4h16a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4Zm5.7 4.4v7.2L16 12 9.7 8.4Z" />,
};
const names = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok", youtube: "YouTube" };

export function Footer() {
  return (
    <footer className="bg-[linear-gradient(135deg,#0f0123,#0c0119_60%,#1a0233)] pt-8 pb-20">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2.6fr_1fr_1.1fr]">
          <div className="flex flex-col gap-6 sm:col-span-2 lg:col-span-1 lg:flex-row lg:items-center lg:gap-12 lg:self-start lg:pt-5">
            <Logo className="h-18 w-auto self-start" />
            <span aria-hidden className="hidden h-20 w-[3px] bg-violet lg:block" />
            <p className="text-lg leading-relaxed">
              Diseño · Impresión · DTF
              <br />
              Personalizados
            </p>
          </div>
          <nav aria-label="Enlaces">
            <h2 className="text-xl font-semibold">Enlaces</h2>
            <ul className="mt-2 text-lg">
              {site.nav.map(({ label, id }) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-block py-1 transition-colors hover:text-neon">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="text-xl font-semibold">Síguenos</h2>
            <ul className="mt-3 -ml-2 flex gap-3">
              {(Object.keys(icons) as (keyof typeof icons)[]).map((k) => (
                <li key={k}>
                  <a
                    href={site.social[k] || undefined}
                    aria-label={names[k]}
                    className="grid size-12 place-items-center transition-colors hover:text-neon"
                  >
                    <svg aria-hidden viewBox="0 0 24 24" className="size-8" fill="currentColor">
                      {icons[k]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 border-b-2 border-violet pb-5 text-base">
          © 2026 nöou. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
