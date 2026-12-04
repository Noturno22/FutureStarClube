import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CalendarDays, CalendarClock, MapPin } from "lucide-react";

export default function EventCard() {
  return (
    <article data-reveal className="card-dark relative flex min-h-[132px] overflow-hidden">
      <div className="flex flex-1 flex-col justify-center gap-1.5 p-4">
        <p className="flex items-center gap-2 text-[12.5px] font-semibold text-white lg:text-[14px]">
          <CalendarDays size={16} className="text-gold-btn" aria-hidden />
          Próximo Evento
        </p>
        <h3 className="text-[21px] leading-none font-black text-gold-gradient italic lg:text-[28px]">
          Abertura Oficial
        </h3>
        <p className="flex items-start gap-2 text-[12px] text-white/90 lg:text-sm">
          <CalendarClock size={14} className="mt-0.5 shrink-0 text-white/80" aria-hidden />
          19 Dezembro 2026 às 10H00
        </p>
        <p className="flex items-start gap-2 text-[12px] text-white/90 lg:text-sm">
          <MapPin size={14} className="mt-0.5 shrink-0 text-white/80" aria-hidden />
          Campo do Mano Chaba, Cacuaco – Luanda
        </p>
      </div>

      <div className="relative w-[48%] shrink-0 lg:w-[274px]">
        <Image
          src="/images/stadium.jpg"
          alt="Estádio com pista de atletismo e bancadas"
          fill
          sizes="(min-width: 1024) 274px, 44vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-[#0d0d0d]/25 to-transparent lg:from-[#0d0d0d]/90 lg:via-transparent" />
        <div className="absolute inset-0 flex items-center justify-center lg:justify-end lg:pr-5">
          <Link
            href="/eventos"
            className="btn-gold h-9 px-4 text-[13px] lg:h-11 lg:px-5 lg:text-sm"
          >
            Saiba Mais
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
