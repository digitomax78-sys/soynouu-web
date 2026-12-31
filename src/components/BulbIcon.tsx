import type { LucideProps } from "lucide-react";

/** Bombillo con rayos, como en el diseño */
export function BulbIcon({ className, strokeWidth }: LucideProps) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
      <path d="M9.5 17.5c0-1.8-.7-2.4-1.5-3.4a5 5 0 1 1 8 0c-.8 1-1.5 1.6-1.5 3.4ZM10 20.5h4M11 23h2M12 1.5v1.5M4.2 4.7l1.1 1M19.8 4.7l-1.1 1M1.8 11h1.5M20.7 11h1.5" />
    </svg>
  );
}
