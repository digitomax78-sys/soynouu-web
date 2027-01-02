import { Fragment } from "react";
import { CurvedBackground } from "./Curve";

const items = ["Diseño", "Impresión", "DTF", "Personalizados"];

export function Statement() {
  return (
    <section className="on-light relative z-10 -my-10 text-night sm:-my-16 lg:-my-20">
      <CurvedBackground shape="lens" />
      <div className="wrap relative flex flex-col items-center pt-20 pb-16 text-center sm:pt-28 lg:pt-32 lg:pb-20">
        <svg aria-hidden viewBox="0 0 90 32" className="mb-3 w-16 lg:w-22" fill="none">
          <path d="M9 23Q45-5 81 23" stroke="#913ca4" strokeWidth="16" strokeLinecap="round" />
        </svg>
        <h2 className="title text-[clamp(2.2rem,5vw,4rem)]">
          Convertimos tus ideas <br className="hidden sm:block" />
          en <span className="text-violet">soluciones reales.</span>
        </h2>
        <p className="mt-6 flex items-center justify-center gap-x-[2vw] text-[clamp(.85rem,3.9vw,1.5rem)] whitespace-nowrap lg:gap-x-8">
          {items.map((item, i) => (
            <Fragment key={item}>
              {i > 0 && <span aria-hidden className="size-2.5 rounded-full bg-violet max-sm:size-1.5" />}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>
      </div>
    </section>
  );
}
