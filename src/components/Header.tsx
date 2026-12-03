"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CalendarDays, X } from "lucide-react";

const links = [
  { href: "/", label: "Início" },
  { href: "/sobre", label: "Sobre Nós" },
  { href: "/academia", label: "Academia" },
  { href: "/eventos", label: "Eventos" },
  { href: "/galeria", label: "Galeria" },
  { href: "/donativos", label: "Donativos" },
  { href: "/contato", label: "Contato" },
];

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="container-site">
        <div className="relative flex h-[93px] items-center">
          <Link
            href="/"
            aria-label="FUTURAS ESTRELAS — Início"
            className="absolute left-0 top-1 z-10 lg:top-0"
          >
            <Image
              src="/images/logo-header.png"
              alt="FUTURAS ESTRELAS"
              width={192}
              height={170}
              priority
              className="h-auto w-[112px] lg:w-[192px]"
            />
          </Link>

          <span
            aria-hidden
            className="ml-3 hidden h-11 w-px bg-gradient-to-b from-transparent via-gold/70 to-transparent sm:block lg:ml-5"
          />

          <nav className="ml-[260px] hidden items-center gap-10 lg:flex" aria-label="Principal">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                data-active={pathname === l.href}
                className="nav-link"
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto hidden lg:block">
            <Link
              href="/inscricao"
              className="btn-gold h-10 px-5 text-sm"
            >
              <CalendarDays size={16} aria-hidden />
              Inscreva-se Agora
            </Link>
          </div>

          <div className="ml-auto flex items-center gap-3 lg:hidden">
            <button
              type="button"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] text-gold-lum"
            >
              {open ? (
                <X size={26} />
              ) : (
                <>
                  <span className="h-[3px] w-6 rounded-full bg-current" />
                  <span className="h-[3px] w-6 rounded-full bg-current" />
                  <span className="h-[3px] w-6 rounded-full bg-current" />
                </>
              )}
            </button>
            <Link href="/inscricao" className="btn-gold h-11 px-4 text-[13.5px]">
              <CalendarDays size={16} aria-hidden />
              Inscreva-se Agora
            </Link>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 top-0 z-40 lg:hidden">
          <button
            type="button"
            aria-label="Fechar menu"
            className="absolute inset-0 bg-black/75"
            onClick={() => setOpen(false)}
          />
          <nav
            aria-label="Menu móvel"
            className="absolute inset-x-0 top-0 border-b border-gold/30 bg-ink pt-[100px] pb-8"
          >
            <div className="container-site flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  data-active={pathname === l.href}
                  onClick={() => setOpen(false)}
                  className="nav-link rounded-lg px-3 py-3 text-lg"
                >
                  {l.label}
                </Link>
              ))}
              <Link
                href="/inscricao"
                onClick={() => setOpen(false)}
                className="btn-gold mt-4 py-3"
              >
                <CalendarDays size={18} aria-hidden />
                Inscreva-se Agora
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
