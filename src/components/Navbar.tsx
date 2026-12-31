"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/content/site";
import { Logo } from "./brand";
import { Button } from "./Button";

export function Navbar() {
  const [active, setActive] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const atEnd =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8;
      let current = site.nav[0].id;
      for (const { id } of site.nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) current = id;
      }
      setActive(atEnd ? "contacto" : current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled || open ? "bg-night/95 shadow-lg shadow-black/20" : ""
      }`}
    >
      <div className={`wrap flex items-center justify-between transition-[padding] duration-300 ${scrolled ? "py-3" : "py-5 lg:py-8"}`}>
        <a href="#inicio" aria-label="nöou, ir al inicio">
          <Logo className="h-11 w-auto lg:h-14" />
        </a>

        <nav aria-label="Principal" className="hidden gap-9 lg:flex xl:gap-11">
          {site.nav.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="relative py-2 text-lg transition-colors after:absolute after:-inset-x-1 after:bottom-0 after:h-[3px] after:origin-left after:scale-x-0 after:rounded-full after:bg-neon after:transition-transform after:duration-300 hover:text-[#e3b4ff] aria-[current]:after:scale-x-100"
            >
              {label}
            </a>
          ))}
        </nav>

        <Button href="#contacto" variant="outline" className="px-6! py-2.5! max-lg:hidden">
          Cotiza tu proyecto
        </Button>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="menu-movil"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          className="-mr-2 grid size-12 place-items-center lg:hidden"
        >
          {open ? <X className="size-7" /> : <Menu className="size-7" />}
        </button>
      </div>

      <nav id="menu-movil" aria-label="Móvil" hidden={!open} className="wrap pb-8 lg:hidden">
        {site.nav.map(({ label, id }) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={() => setOpen(false)}
            className="block border-b border-white/10 py-4 text-2xl font-medium"
          >
            {label}
          </a>
        ))}
        <a
          href="#contacto"
          onClick={() => setOpen(false)}
          className="mt-6 block rounded-full bg-sun py-4 text-center text-lg font-semibold text-night"
        >
          Cotiza tu proyecto
        </a>
      </nav>
    </header>
  );
}
