import { ArrowRight } from "lucide-react";

const styles = {
  solid: "bg-sun text-night hover:bg-white",
  outline: "border-2 border-sun text-sun hover:bg-sun hover:text-night",
  violet: "border-2 border-violet text-[#6d0ab0] hover:bg-violet hover:text-white",
};

export function Button({
  href,
  variant = "solid",
  className = "",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-4 rounded-full px-8 py-4 text-lg font-semibold whitespace-nowrap transition duration-200 active:scale-[.97] ${styles[variant]} ${className}`}
    >
      {children}
      <ArrowRight aria-hidden className="size-5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={2.5} />
    </a>
  );
}
