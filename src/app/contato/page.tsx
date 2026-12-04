import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Contato",
  description:
    "Contacte a FUTURAS ESTRELAS — academia de futebol em Cacuaco, Luanda, Angola.",
};

export default function ContatoPage() {
  return (
    <>
      <PageHero
        label="Contato"
        title={
          <>
            Fale connosco.
            <br />
            <span className="text-gold-gradient">O futuro começa aqui.</span>
          </>
        }
      />

      <section className="container-site py-14 lg:py-20">
        <div data-reveal data-cascade className="grid gap-8 lg:grid-cols-2">
          <div className="card-dark p-7 lg:p-9">
            <h2 className="text-2xl font-black text-white italic">
              Onde estamos
            </h2>
            <p className="mt-5 flex items-start gap-3 text-lg text-white/85">
              <MapPin size={22} className="mt-1 shrink-0 text-gold-lum" aria-hidden />
              Campo do Mano Chaba
              <br />
              Cacuaco – Luanda, Angola
            </p>
            <div className="mt-8 border-t border-white/10 pt-6">
              <h3 className="font-bold text-gold-btn">Próximo evento</h3>
              <p className="mt-2 text-white/80">
                Abertura Oficial — 19 Dezembro 2026 às 10H00
              </p>
            </div>
          </div>

          <div className="card-dark flex flex-col justify-center p-7 lg:p-9">
            <h2 className="text-2xl font-black text-gold-gradient italic">
              Queres juntar-te?
            </h2>
            <p className="mt-3 leading-relaxed text-white/75">
              Faz a tua inscrição online de forma simples e rápida. Nossa equipa
              entrará em contacto consigo.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/inscricao" className="btn-gold h-12 px-7">
                Fazer Inscrição
                <ArrowRight size={17} aria-hidden />
              </Link>
              <Link href="/eventos" className="btn-ghost h-12 px-7">
                Ver Eventos
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
