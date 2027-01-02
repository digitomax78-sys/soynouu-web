import Image from "next/image";
import mascot from "../../public/images/mascota-hero.webp";
import { Button } from "./Button";
import { SolidMark } from "./brand";

export function Hero() {
  return (
    <section id="inicio" className="relative">
      <div className="wrap grid pt-28 lg:grid-cols-[1fr_auto] lg:pt-32">
        <div className="animate-rise self-center lg:pb-24">
          <h1 className="title text-[clamp(1.7rem,8vw,4.2rem)] whitespace-nowrap lg:text-[clamp(2.6rem,4.15vw,3.75rem)]">
            <span className="block">Ideas que se ven.</span>
            <span className="block text-violet">Marcas que se recuerdan.</span>
          </h1>
          <p className="mt-6 max-w-[24em] text-xl leading-snug font-light max-lg:text-balance sm:text-2xl lg:max-w-[21em]">
            Diseño, impresión y productos personalizados que dan vida a tu marca.
          </p>
          <Button href="#servicios" className="mt-8 lg:px-10 lg:text-xl">
            Conoce nuestros servicios
          </Button>
        </div>

        {/* La mascota se sienta sobre la superficie lila de la sección siguiente (z-10) */}
        <div className="relative z-20 mx-auto mt-6 -mb-9 aspect-[1236/1080] w-full max-w-xl self-end sm:-mb-16 lg:mt-0 lg:-mr-8 lg:ml-0 lg:w-[41vw] lg:max-w-[36rem]">
          <div aria-hidden className="absolute top-[84.5%] left-[3%] h-[8%] w-[92%] rounded-[50%] bg-night/30 blur-lg" />
          <div aria-hidden className="absolute top-[86%] left-[9%] h-[4.5%] w-[20%] rounded-[50%] bg-night/70 blur-[6px]" />
          <div aria-hidden className="absolute top-[86%] left-[37%] h-[4.5%] w-[20%] rounded-[50%] bg-night/70 blur-[6px]" />
          <div aria-hidden className="absolute top-[85.5%] left-[54%] h-[3%] w-[39%] rounded-[50%] bg-night/60 blur-[5px]" />
          <SolidMark className="absolute inset-0 size-full" />
          <Image
            src={mascot}
            alt="Noou, la mascota de la marca, sentada y apoyada en el isotipo"
            preload
            sizes="(min-width: 1024px) 700px, 100vw"
            className="absolute inset-0 size-full"
          />
        </div>
      </div>
    </section>
  );
}
