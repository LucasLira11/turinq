"use client";

import Link from "@/components/layout/TransitionLink";
import Monogram from "@/components/brand/Monogram";
import Wordmark from "@/components/brand/Wordmark";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ROUTES } from "@/content/routes";
import { whatsappUrl } from "@/content/site";

const NAV = ROUTES.filter((r) => r.inNav);

export default function Header() {
  const pathname = usePathname();
  // Guarda a rota em que o menu foi aberto: navegar fecha o menu sem efeito extra.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between rounded-full border border-ink/10 bg-paper/80 pr-2 pl-5 text-ink backdrop-blur-md transition-colors duration-500 tone-dark:border-white/10 tone-dark:bg-night/70 tone-dark:text-white">
        <Link
          href="/"
          aria-label="Turinq — início"
          className="flex min-w-0 flex-1 text-brand transition-colors tone-dark:text-white"
        >
          {/* Se o "turinq" não couber inteiro (tela estreita, letra grande no celular), ele desce
              para uma segunda linha escondida e fica só o ícone, sem cortar letra no meio. */}
          <span className="flex h-7 flex-wrap items-center gap-x-2.5 overflow-hidden">
            <Monogram className="h-7 w-7 shrink-0" />
            <Wordmark className="w-[74px] shrink-0" />
          </span>
        </Link>

        <nav aria-label="Principal" className="hidden items-center gap-7 md:flex">
          {NAV.map((r) => (
            <Link
              key={r.path}
              href={r.path}
              aria-current={pathname === r.path ? "page" : undefined}
              className="text-[13px] font-semibold tracking-wide opacity-70 transition-opacity hover:opacity-100 aria-[current=page]:opacity-100"
            >
              {r.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-ink px-3.5 py-2 text-xs font-bold whitespace-nowrap text-white sm:px-4 sm:py-2.5 sm:text-[13px] transition-colors hover:bg-brand tone-dark:bg-white tone-dark:text-night tone-dark:hover:bg-gis"
          >
            Fale conosco
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpenOn(open ? null : pathname)}
            // Largura fixa (em "em", acompanha a letra do aparelho): trocar "Menu" por "Fechar" não
            // pode empurrar o "Fale conosco".
            className="min-w-[5.2em] rounded-full px-2 py-2 text-center text-xs font-bold whitespace-nowrap sm:py-2.5 sm:text-[13px] md:hidden"
          >
            {open ? "Fechar" : "Menu"}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="menu-mobile"
          aria-label="Principal"
          className="mx-auto mt-2 flex max-w-7xl flex-col rounded-3xl border border-ink/10 bg-paper/95 p-3 text-ink backdrop-blur-xl md:hidden tone-dark:border-white/10 tone-dark:bg-night/95 tone-dark:text-white"
        >
          {NAV.map((r) => (
            <Link
              key={r.path}
              href={r.path}
              aria-current={pathname === r.path ? "page" : undefined}
              className="rounded-2xl px-4 py-3 font-display text-lg aria-[current=page]:bg-ink/5 tone-dark:aria-[current=page]:bg-white/10"
            >
              {r.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
