export function SectionHead({ top, bottom, text }: { top: string; bottom: string; text: string }) {
  return (
    <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-14 lg:gap-24">
      <h2 className="title text-[clamp(2.6rem,5vw,4rem)]">
        {top}
        <span className="block text-neon-fade">{bottom}</span>
      </h2>
      <span aria-hidden className="hidden h-24 w-0.5 bg-white/70 md:block" />
      <p className="max-w-[21em] text-balance text-xl leading-snug font-light lg:text-2xl">{text}</p>
    </div>
  );
}
