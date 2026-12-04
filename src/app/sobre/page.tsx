import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Sobre Nós",
  description:
    "Conheça a FUTURAS ESTRELAS — mais que uma Academia, um caminho para o futuro. Academia de futebol em Cacuaco, Luanda.",
};

export default function SobrePage() {
  return (
    <>
      <PageHero
        label="Sobre Nós"
        title={
          <>
            Mais que uma Academia,
            <br />
            <span className="text-gold-gradient">um caminho para o futuro.</span>
          </>
        }
        subtitle="Formamos campeões, com disciplina, sonhos e futuro."
      />

      <section className="container-site py-14 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div data-reveal data-cascade>
            <p className="label-gold">Quem Somos</p>
            <h2 className="mt-4 text-3xl leading-tight font-black text-white italic lg:text-4xl">
              A nossa missão
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/80">
              A Futuras Estrelas é uma academia de futebol dedicada a formar
              jovens talentos, promovendo valores, disciplina e paixão pelo
              jogo.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-white/80">
              Localizada em Cacuaco, Luanda, a academia existe para dar aos
              jovens um caminho de futuro através do desporto — com
              profissionalismo, ambição e confiança.
            </p>
            <Link href="/inscricao" className="btn-gold mt-8 h-12 px-7">
              Inscreva-se Agora
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>

          <ul data-reveal data-cascade className="flex flex-col gap-4">
            {[
              {
                t: "Excelência desportiva",
                d: "Treino de qualidade com metodologia moderna.",
              },
              {
                t: "Disciplina e respeito",
                d: "Valores que formam pessoas para a vida.",
              },
              {
                t: "Desenvolvimento integral",
                d: "Esporte, educação e crescimento pessoal.",
              },
              {
                t: "Oportunidades reais",
                d: "Preparando talentos para grandes conquistas.",
              },
            ].map((item) => (
              <li key={item.t} className="card-dark p-6">
                <h3 className="text-lg font-bold text-gold-btn">{item.t}</h3>
                <p className="mt-1 text-white/70">{item.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
