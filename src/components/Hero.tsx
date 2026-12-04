import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";

export default function Hero() {
  return (
    <section id="video" className="relative bg-ink">
      {/* Fotografia — desktop à direita, desde o topo, até atrás do cartão de evento */}
      <div className="pointer-events-none absolute right-0 top-0 hidden h-[648px] w-[810px] lg:block">
        <Image
          src="/images/hero-players.jpg"
          alt="Jovens futebolistas da FUTURAS ESTRELAS em campo"
          fill
          priority
          sizes="810px"
          className="object-cover object-[50%_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/45 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      {/* Fotografia — mobile/tablet como fundo */}
      <div className="pointer-events-none absolute inset-0 lg:hidden">
        <Image
          src="/images/hero-players.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[60%_25%] opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink" />
      </div>

      {/* Banda diagonal dourada no header direito */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[18%] top-0 hidden h-[240px] w-[70px] -skew-x-[28deg] bg-gradient-to-b from-gold-lum/80 via-gold/45 to-transparent opacity-70 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-[14%] top-0 hidden h-[200px] w-[26px] -skew-x-[28deg] bg-gradient-to-b from-gold-btn/70 to-transparent opacity-60 lg:block"
      />

      {/* Borda diagonal direita */}
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 hidden h-[648px] w-[90px] overflow-hidden lg:block"
      >
        <div className="absolute right-6 top-0 h-full w-[3px] rotate-[18deg] bg-gradient-to-b from-transparent via-gold/70 to-transparent" />
      </div>

      <div className="container-site relative z-10 pb-3 pt-[150px] lg:min-h-[490px] lg:pb-6 lg:pt-[164px]">
        <p className="label-gold animate-fade-up anim-d1 justify-self-start lg:ml-[185px]">
          Academia de Futebol
        </p>

        <h1 className="animate-fade-up anim-d2 mt-4 max-w-[820px] text-[clamp(2.6rem,7vw,4.6rem)] leading-[1.02] font-black tracking-tight text-gold-gradient italic lg:mt-3 lg:text-[72px]">
          FUTURAS ESTRELAS
        </h1>

        <h2 className="animate-fade-up anim-d3 mt-1 max-w-[780px] text-[clamp(2.4rem,6.5vw,4.4rem)] leading-[1.05] font-black tracking-tight text-white italic lg:mt-0 lg:text-[70px]">
          ESTÁ A CHEGAR!
        </h2>

        <p className="animate-fade-up anim-d4 mt-5 max-w-[460px] text-lg leading-8 text-white/90 italic lg:mt-4 lg:text-2xl">
          Formamos campeões,
          <br className="lg:hidden" /> com disciplina,
          <br className="hidden lg:block" /> sonhos e futuro.
        </p>

        <div className="animate-fade-up anim-d5 mt-8 flex flex-col gap-6 sm:flex-row sm:items-center lg:mt-3">
          <Link
            href="/inscricao"
            className="btn-gold h-[49px] w-full px-7 text-base sm:w-auto lg:w-[274px]"
          >
            <span
              aria-hidden
              className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-black/85 text-xs font-black"
            >
              ⚽
            </span>
            Inscreva-se Agora
            <ArrowRight size={18} aria-hidden />
          </Link>
          <Link
            href="#video"
            className="btn-ghost h-[46px] w-full px-6 text-base sm:w-auto"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-current">
              <Play size={12} fill="currentColor" aria-hidden />
            </span>
            Assista ao Vídeo
          </Link>
        </div>
      </div>
    </section>
  );
}
