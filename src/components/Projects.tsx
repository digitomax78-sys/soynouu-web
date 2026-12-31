"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { site } from "@/content/site";
import { Button } from "./Button";
import { CurvedBackground } from "./Curve";
import { Mark } from "./brand";

const PAGES = 3;

export function Projects() {
  const track = useRef<HTMLUListElement>(null);
  const [page, setPage] = useState(0);

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setPage(max > 0 ? Math.round((el.scrollLeft / max) * (PAGES - 1)) : 0);
  };

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    el.scrollTo({ left: ((el.scrollWidth - el.clientWidth) * i) / (PAGES - 1), behavior: "smooth" });
  };

  return (
    <section id="proyectos" className="on-light relative z-10 -my-10 text-night sm:-my-16 lg:-my-20">
      <CurvedBackground shape="wave" />

      <div className="wrap relative grid gap-10 py-24 lg:grid-cols-[19rem_1fr] lg:items-start lg:gap-14 lg:py-28 xl:grid-cols-[22rem_1fr]">
        <div>
          <h2 className="title text-[clamp(2.6rem,4.4vw,3.5rem)]">
            Proyectos <br />
            que hablan <br />
            <span className="whitespace-nowrap text-violet">por nosotros</span>
          </h2>
          <span aria-hidden className="mt-7 block h-2 w-20 bg-violet" />
          <p className="mt-6 max-w-[14em] text-xl leading-snug">
            Conoce algunos de los trabajos que hemos realizado para marcas como la tuya.
          </p>
          <Button href="#galeria" variant="violet" className="mt-7 py-3!">
            Ver portafolio
          </Button>
        </div>

        <div id="galeria" className="min-w-0 scroll-mt-32">
          <ul
            ref={track}
            onScroll={onScroll}
            tabIndex={0}
            aria-label="Galería de proyectos"
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-5 overflow-x-auto px-5 sm:mx-0 sm:scroll-px-0 sm:px-0"
          >
            {site.projects.map(({ title, image }) => (
              <li
                key={title}
                className="relative grid aspect-[3/4] w-[72%] shrink-0 snap-start place-items-center overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#4d0482,#3a0066)] sm:w-[calc((100%-2.5rem)/3)]"
              >
                {image ? (
                  <Image src={image} alt={title} fill sizes="(min-width: 640px) 300px, 72vw" className="object-cover" />
                ) : (
                  <>
                    <span className="sr-only">{title}</span>
                    <Mark className="w-1/3 text-white/[.07]" />
                  </>
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-center">
            {Array.from({ length: PAGES }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Ver grupo ${i + 1} de ${PAGES}`}
                aria-current={page === i}
                className="group grid size-9 cursor-pointer place-items-center"
              >
                <span className="size-4 rounded-full bg-[#c3b4d8] transition-colors group-hover:bg-neon group-aria-[current=true]:bg-violet" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
