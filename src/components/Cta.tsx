import Image from "next/image";
import mascot from "../../public/images/mascota-cta.webp";
import { site } from "@/content/site";
import { Button } from "./Button";

export function Cta() {
  return (
    <section id="contacto" className="px-4 pt-6 pb-12 sm:px-8">
      <div className="relative mx-auto grid max-w-[84rem] rounded-[2rem] bg-violet lg:min-h-[25rem] lg:grid-cols-[1.25fr_1fr] lg:items-center">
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
            alt="Noou, la mascota de la marca, saludando"
            sizes="(min-width: 1024px) 400px, 80vw"
            className="absolute inset-0 size-full"
          />
        </div>
      </div>
    </section>
  );
}
