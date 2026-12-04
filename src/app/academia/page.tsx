import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Medal, Star, Trophy } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Academia",
  description:
    "Treino de qualidade, desenvolvimento integral e oportunidades reais na FUTURAS ESTRELAS — academia de futebol em Cacuaco, Luanda.",
};

function BallIcon({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 6.5l3.2 2.3-1.2 3.7h-4L8.8 8.8 12 6.5z" fill="currentColor" />
      <path
        d="M12 2.2v4.3M4.6 9.4l4.2-.6M19.4 9.4l-4.2-.6M7 20.2l2.8-5.7M17 20.2l-2.8-5.7"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

const pilares = [
  {
    icon: <Trophy size={36} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Formação de Campeões",
    desc: "Metodologia moderna e profissionais experientes para formar jovens talentos com excelência desportiva.",
  },
  {
    icon: <Medal size={36} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Disciplina e Respeito",
    desc: "Valores, disciplina e respeito no treino e fora dele — a base para a vida e para o jogo.",
  },
  {
    icon: (
      <span className="text-gold-lum">
        <BallIcon />
      </span>
    ),
    title: "Desenvolvimento Técnico",
    desc: "Trabalho técnico individual e coletivo para evoluir a cada sessão com foco real no progresso.",
  },
  {
    icon: (
      <Star size={36} strokeWidth={1.8} fill="currentColor" className="text-gold-lum" />
    ),
    title: "Realização de Sonhos",
    desc: "Preparando talentos para grandes conquistas e abrindo caminhos de futuro através do futebol.",
  },
];

export default function AcademiaPage() {
  return (
    <>
      <PageHero
        label="Academia"
        title={
          <>
            Onde nascem as
            <br />
            <span className="text-gold-gradient">futuras estrelas.</span>
          </>
        }
        subtitle="Mais que uma Academia, um caminho para o futuro."
      />

      <section className="container-site pt-14 pb-24 lg:pt-20 lg:pb-32">
        <div data-reveal data-cascade className="grid gap-6 sm:grid-cols-2">
          {pilares.map((p) => (
            <article key={p.title} className="card-dark p-7 lg:p-8">
              <span aria-hidden>{p.icon}</span>
              <h2 className="mt-4 text-xl font-black text-white italic">
                {p.title}
              </h2>
              <p className="mt-3 leading-relaxed text-white/70">{p.desc}</p>
            </article>
          ))}
        </div>

        <div
          data-reveal
          className="card-dark mt-10 flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9"
        >
          <div>
            <h2 className="text-2xl font-black text-gold-gradient italic">
              Pronto para começar?
            </h2>
            <p className="mt-2 text-white/70">
              Junta-te à FUTURAS ESTRELAS e dá o primeiro passo.
            </p>
          </div>
          <Link href="/inscricao" className="btn-gold h-12 shrink-0 px-7">
            Inscreva-se Agora
            <ArrowRight size={17} aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
