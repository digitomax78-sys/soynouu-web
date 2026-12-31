import { MessageCircleMore, Rocket, Settings } from "lucide-react";
import { BulbIcon } from "./BulbIcon";
import { SectionHead } from "./SectionHead";

const steps = [
  { icon: MessageCircleMore, title: "Hablamos", text: "Entendemos tu idea y lo que necesitas." },
  { icon: BulbIcon, title: "Creamos", text: "Diseñamos una propuesta única y funcional." },
  { icon: Settings, title: "Producimos", text: "Llevamos tu proyecto a la realidad." },
  { icon: Rocket, title: "Entregamos", text: "Resultados de calidad, a tiempo y listos para usar." },
];

export function Process() {
  return (
    <section
      id="nosotros"
      className="bg-[radial-gradient(55%_70%_at_60%_40%,#35066b,transparent),linear-gradient(180deg,#1c0339,#13012b)] pt-32 pb-24 lg:pt-40 lg:pb-32"
    >
      <div className="wrap">
        <SectionHead top="Así" bottom="trabajamos" text="Un proceso claro, creativo y enfocado en tus objetivos." />
        <ol className="mt-14 grid gap-10 lg:grid-cols-4 lg:gap-0">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative flex items-start gap-5 not-last:before:absolute not-last:before:top-24 not-last:before:-bottom-7 not-last:before:left-10 not-last:before:w-0.5 not-last:before:bg-white/50 lg:flex-col lg:items-center lg:gap-6 lg:text-center lg:not-last:before:top-[3.7rem] lg:not-last:before:bottom-auto lg:not-last:before:left-[calc(50%+5rem)] lg:not-last:before:h-0.5 lg:not-last:before:w-[calc(100%-10rem)]"
            >
              <span className="grid size-20 shrink-0 place-items-center rounded-full bg-lilac text-violet lg:size-30">
                <Icon aria-hidden strokeWidth={1.8} className="size-10 lg:size-15" />
              </span>
              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {i + 1}. {title}
                </h3>
                <p className="mt-2 text-balance lg:max-w-[11.5em] text-lg leading-snug font-light lg:mx-auto">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
