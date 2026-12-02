import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CalendarClock, CalendarDays, MapPin } from "lucide-react";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Eventos",
  description:
    "Abertura Oficial da FUTURAS ESTRELAS — 19 Dezembro 2026 às 10H00, Campo do Mano Chaba, Cacuaco – Luanda.",
};

export default function EventosPage() {
  return (
    <>
      <PageHero
        label="Eventos"
        title={
          <>
            O próximo grande
            <br />
            <span className="text-gold-gradient">momento está a chegar.</span>
          </>
        }
      />

      <section className="container-site py-14 lg:py-20">
        <article className="card-dark overflow-hidden lg:flex lg:min-h-[280px]">
          <div className="flex-1 p-7 lg:p-10">
            <p className="flex items-center gap-2 font-semibold text-white">
              <CalendarDays size={20} className="text-gold-btn" aria-hidden />
              Próximo Evento
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,2.6rem)] leading-none font-black text-gold-gradient italic">
              Abertura Oficial
            </h2>
            <div className="mt-6 flex flex-col gap-3 text-white/85">
              <p className="flex items-center gap-3 text-lg">
                <CalendarClock size={20} className="shrink-0 text-gold-lum" aria-hidden />
                19 Dezembro 2026 às 10H00
              </p>
              <p className="flex items-center gap-3 text-lg">
                <MapPin size={20} className="shrink-0 text-gold-lum" aria-hidden />
                Campo do Mano Chaba, Cacuaco – Luanda
              </p>
            </div>
            <Link href="/inscricao" className="btn-gold mt-8 h-12 px-7">
              Inscreva-se Agora
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
          <div className="relative min-h-[200px] w-full lg:min-h-full lg:w-[420px]">
            <Image
              src="/images/stadium.jpg"
              alt="Estádio iluminado à noite"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent lg:from-[#0d0d0d]/85" />
          </div>
        </article>
      </section>
    </>
  );
}
