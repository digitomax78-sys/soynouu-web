import Image from "next/image";
import mascot from "../../public/images/mascota-hero.webp";
import { Button } from "./Button";
import { NeonMark } from "./brand";

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[radial-gradient(60%_75%_at_72%_42%,#43067a_0%,#26044c_50%,transparent_100%),linear-gradient(90deg,#110129,#1b0339)]"
    >
      {/* piso iluminado */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-56 bg-[radial-gradient(55%_50%_at_62%_50%,#7d12c4a0,transparent)] lg:h-72"
      />
      <div className="wrap relative grid items-center pt-28 pb-24 lg:grid-cols-[1fr_1fr] lg:pt-28 lg:pb-24">
        <div className="relative z-10 animate-rise">
          <h1 className="title text-[clamp(2.1rem,10vw,4.5rem)] lg:text-[clamp(3.5rem,5.8vw,5.5rem)]">
            <span className="block lg:whitespace-nowrap">Ideas que se ven.</span>
            <span className="block text-neon-fade lg:whitespace-nowrap">Marcas que existen.</span>
          </h1>
          <p className="mt-6 max-w-[24em] max-lg:text-balance text-xl leading-snug font-light sm:text-2xl lg:max-w-[21em]">
            Diseño, impresión y productos personalizados que dan vida a tu marca.
          </p>
          <Button href="#servicios" className="mt-8 lg:px-10 lg:text-xl">
            Conoce nuestros servicios
          </Button>
        </div>

        <div className="relative mx-auto mt-6 aspect-[1236/1080] w-full max-w-xl lg:mt-0 lg:-ml-[6%] lg:w-[118%] lg:max-w-none">
          <div aria-hidden className="absolute top-[4%] left-[2%] h-[62%] w-[66%] rounded-full bg-[#8a18d8] opacity-45 blur-3xl" />
          {/* reflejos sobre el piso */}
          <div aria-hidden className="absolute bottom-[4%] left-[4%] h-[9%] w-[56%] rounded-[50%] bg-[#0c0119] opacity-80 blur-lg" />
          <div aria-hidden className="absolute bottom-[3%] left-[54%] h-[10%] w-[42%] rounded-[50%] bg-[#b32bf5] opacity-60 blur-xl" />
          <NeonMark className="absolute inset-0 size-full" />
          <Image
            src={mascot}
            alt="Nöou, la mascota de la marca, sentada y apoyada en el isotipo de neón"
            preload
            sizes="(min-width: 1024px) 700px, 100vw"
            className="absolute inset-0 size-full"
          />
        </div>
      </div>
    </section>
  );
}
