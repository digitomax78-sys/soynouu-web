import Image from "next/image";
import mascot from "../../public/images/mascota-cta.webp";
import { site } from "@/content/site";
import { Button } from "./Button";

export function Cta() {
  return (
    <section id="contacto" className="bg-[linear-gradient(180deg,#13012b,#0f0123)] px-4 pt-6 pb-12 sm:px-8">
      <div className="relative mx-auto grid max-w-[84rem] rounded-[2rem] bg-[linear-gradient(105deg,#6a0f9d,#9a10e4_38%,#560488_68%,#4a0278)] lg:min-h-[25rem] lg:grid-cols-[1.25fr_1fr] lg:items-center">
        <div className="relative z-10 px-6 pt-12 sm:px-12 lg:py-12 lg:pl-24">
          <h2 className="title text-[clamp(2.2rem,5vw,4rem)]">
            ¿Tienes una idea?
            <span className="block text-sun lg:whitespace-nowrap">Hagámosla realidad.</span>
          </h2>
          <p className="mt-5 max-w-[19em] text-xl leading-snug font-light lg:text-2xl">
            Cuéntanos tu proyecto y recibe una propuesta personalizada.
          </p>
          <Button href={site.quoteUrl || "#contacto"} className="mt-7 px-11! lg:text-xl">
            Cotiza ahora
          </Button>
        </div>
        <div className="relative mx-auto mt-8 aspect-[680/788] w-[min(78%,20rem)] self-end lg:mt-[-2.5rem] lg:ml-0 lg:w-[23.5rem]">
          <Image
            src={mascot}
            alt="Nöou, la mascota de la marca, saludando"
            sizes="(min-width: 1024px) 400px, 80vw"
            className="absolute inset-0 size-full"
          />
          <svg aria-hidden viewBox="0 0 680 788" className="absolute inset-0 size-full overflow-visible" stroke="#ffe01b" strokeLinecap="round">
            <g className="origin-[570px_230px] animate-spark">
              <path d="M530 90L546 136" strokeWidth="29" />
              <path d="M613 81L588 138" strokeWidth="31" />
              <path d="M668 148L628 172" strokeWidth="29" />
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
}
