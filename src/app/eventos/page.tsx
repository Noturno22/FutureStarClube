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

const programacao: { hora: string; titulo: string; desc?: string }[] = [
  {
    hora: "09h00",
    titulo: "DJ abre o ambiente",
    desc: "DJ a dar o seu show até às 10h00.",
  },
  {
    hora: "10h00",
    titulo: "Abertura oficial",
    desc:
      "Momento de abertura com o nosso orador. Apresentação do pessoal, convidados especiais, dirigentes e treinadores.",
  },
  {
    hora: "10h20",
    titulo: "Domino de bolas",
    desc: "Com os nossos cracks — 5 minutos.",
  },
  {
    hora: "10h25",
    titulo: "Jogo das duas equipas",
    desc: "Com relato. Jogo corrido, sem intervalo — 25 minutos. Pausa de 10 minutos com o DJ.",
  },
  {
    hora: "11h00",
    titulo: "Jogo oficial",
    desc:
      "Futuras Estrelas vs Academia Futebol Clube do Kikolo — 1ª parte 20 min, intervalo 10 min (DJ), 2ª parte 20 min. Termina às 11h50.",
  },
  {
    hora: "12h00",
    titulo: "Entrega das taças",
    desc:
      "Melhor jogador, Jogador Fair-play, Taça da equipa perdedora e Taça da equipa vencedora. Termina às 12h30.",
  },
  {
    hora: "12h40",
    titulo: "Palavra a um dirigente",
    desc: "Quem somos nós e o que queremos para o futuro.",
  },
  {
    hora: "13h00",
    titulo: "Convidados de honra",
    desc: "Cada convidado fala um pouco do que viu.",
  },
  {
    hora: "13h30",
    titulo: "Momentos de fotos e entrevistas",
    desc:
      "As duas equipas juntas; as duas equipas com os convidados especiais; a nossa equipa com dirigentes e convidados; a nossa equipa com os dirigentes. Entrevistas com treinadores, dirigentes e jogadores.",
  },
  {
    hora: "14h00",
    titulo: "Comer e beber",
  },
  {
    hora: "14h30",
    titulo: "Agradecimento e fim da actividade",
  },
];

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
        <article
          data-reveal
          className="card-dark overflow-hidden lg:flex lg:min-h-[280px]"
        >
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
              alt="Estádio com pista de atletismo e bancadas"
              fill
              sizes="(min-width: 1024px) 420px, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d0d] via-transparent to-transparent lg:from-[#0d0d0d]/85" />
          </div>
        </article>

        <div data-reveal data-cascade className="mt-14 lg:mt-20">
          <p className="label-gold">Programação</p>
          <h2 className="mt-3 text-[clamp(1.7rem,3vw,2.3rem)] leading-tight font-black text-white italic">
            Dia de actividade —{" "}
            <span className="text-gold-gradient">das 10h00 às 14h30.</span>
          </h2>
          <p className="mt-3 max-w-[560px] text-[15px] leading-relaxed text-white/75">
            19 de Dezembro de 2026, Campo do Mano Chaba, Cacuaco – Luanda.
            Abertura às 10h00 com DJ desde as 9h00.
          </p>

          <ol className="mt-8 max-w-[760px]">
            {programacao.map((item) => (
              <li
                key={item.hora + item.titulo}
                className="relative flex gap-4 pb-7 last:pb-0 sm:gap-6"
              >
                <div
                  aria-hidden
                  className="absolute left-[43px] top-6 h-full w-px bg-white/10 sm:left-[55px]"
                />
                <span className="relative z-10 w-[38px] shrink-0 rounded-md border border-gold-btn/30 bg-ink py-1 text-center text-[12px] font-bold text-gold-lum sm:w-[50px] sm:text-[13px]">
                  {item.hora}
                </span>
                <div className="-mt-0.5 min-w-0">
                  <h3 className="text-[15.5px] font-bold text-white sm:text-base">
                    {item.titulo}
                  </h3>
                  {item.desc && (
                    <p className="mt-1 text-[14px] leading-relaxed text-white/70">
                      {item.desc}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
