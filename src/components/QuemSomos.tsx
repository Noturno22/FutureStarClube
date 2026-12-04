import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChartNoAxesColumnIncreasing, Star } from "lucide-react";

function BallIcon({ size = 30 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="text-gold-lum"
    >
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M12 6.5l3.2 2.3-1.2 3.7h-4L8.8 8.8 12 6.5z"
        fill="currentColor"
      />
      <path
        d="M12 2.2v4.3M4.6 9.4l4.2-.6M19.4 9.4l-4.2-.6M7 20.2l2.8-5.7M17 20.2l-2.8-5.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const cards = [
  {
    icon: <BallIcon />,
    title: "Treino de Qualidade",
    desc: (
      <>
        Metodologia moderna
        <br />e profissionais experientes.
      </>
    ),
    wide: true,
  },
  {
    icon: (
      <ChartNoAxesColumnIncreasing
        size={32}
        strokeWidth={2}
        className="text-gold-lum"
        aria-hidden
      />
    ),
    title: "Desenvolvimento Integral",
    desc: (
      <>
        Esporte, educação e
        <br />
        valores para a vida.
      </>
    ),
    wide: false,
  },
  {
    icon: (
      <Star
        size={32}
        strokeWidth={2}
        fill="currentColor"
        className="text-gold-lum"
        aria-hidden
      />
    ),
    title: "Oportunidades Reais",
    desc: (
      <>
        Preparando talentos
        <br />
        para grandes conquistas.
      </>
    ),
    wide: false,
  },
];

export default function QuemSomos() {
  return (
    <section className="container-site relative py-12 lg:py-0 lg:pt-0">
      {/* Bola decorativa parcial à esquerda */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-28 top-0 hidden h-[285px] w-[280px] overflow-hidden xl:block"
      >
        <Image
          src="/images/ball.png"
          alt=""
          width={175}
          height={255}
          className="h-auto w-full opacity-95"
        />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-ink to-transparent" />
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative grid gap-8 lg:grid-cols-[640px_minmax(0,1fr)] lg:items-start lg:gap-[26px]">
        <div data-reveal data-cascade className="lg:pl-[100px] lg:pt-1">
          <p className="label-gold">Quem Somos</p>
          <h2 className="mt-2 text-[clamp(1.7rem,2.2vw,2.05rem)] leading-[1.16] font-black tracking-[-0.03em] text-white italic lg:whitespace-nowrap">
            Mais que uma Academia
            <br />
            <span className="text-gold-gradient">um caminho para o futuro.</span>
          </h2>
          <p className="mt-2 max-w-[540px] text-[17px] leading-[1.5] text-white/85 lg:text-[17.5px] lg:leading-[1.5]">
            A Futuras Estrelas é uma academia de futebol dedicada a formar
            jovens talentos, promovendo valores, disciplina e paixão pelo jogo.
          </p>
          <div className="mt-2 flex justify-center lg:justify-start">
            <Link href="/sobre" className="btn-gold h-11 px-7 text-[15px]">
              Conheça a Academia
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </div>

        <div
          data-reveal
          data-cascade
          className="grid grid-cols-3 gap-2 sm:gap-[26px] sm:grid-cols-[1.4fr_1fr_1fr] lg:pt-9"
        >
          {cards.map((c) => (
            <article
              key={c.title}
              className={`card-dark flex flex-col items-center justify-center px-2 py-4 text-center sm:px-5 sm:py-7 lg:h-[146px] lg:py-4 ${
                c.wide ? "lg:px-7" : ""
              }`}
            >
              <span aria-hidden className="mb-2 sm:mb-3">
                {c.icon}
              </span>
              <h3 className="text-[12px] leading-tight font-bold text-white sm:text-[15px] lg:text-[15.5px]">
                {c.title}
              </h3>
              <p className="mt-2 hidden text-[13px] leading-snug text-white/70 sm:block">
                {c.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
