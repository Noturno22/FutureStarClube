import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Globe,
  HandHeart,
  Landmark,
  MessageCircle,
  Shirt,
  Trophy,
  Users,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import CopyButton from "@/components/CopyButton";

export const metadata: Metadata = {
  title: "Donativos",
  description:
    "Apoie a FUTURAS ESTRELAS — faça um donativo para material desportivo, competições e oportunidades para jovens em Cacuaco, Luanda.",
};

const donativos = [
  {
    icon: <Shirt size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Material desportivo",
    desc: "Bolas, equipamentos, chuteiras e botiquins para treinos com dignidade.",
  },
  {
    icon: <Trophy size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Competições e viagens",
    desc: "Inscrições, transporte e deslocações para os jovens representarem a academia.",
  },
  {
    icon: <Users size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Oportunidades para todos",
    desc: "Apoio a famílias para que nenhum talento fique de fora por razões económicas.",
  },
  {
    icon: <HandHeart size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: "Campo e estrutura",
    desc: "Manutenção do Campo do Mano Chaba e melhoria das condições de treino.",
  },
];

const iban = process.env.DONATION_IBAN || "";
const holder = process.env.DONATION_HOLDER || "";
const paypal = process.env.DONATION_PAYPAL || "";
const whatsapp = process.env.WHATSAPP_NUMBER || "";

export default function DonativosPage() {
  const waLink = whatsapp
    ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
        "Olá! Gostaria de fazer um donativo para a FUTURAS ESTRELAS.",
      )}`
    : "/contato";

  return (
    <>
      <PageHero
        label="Donativos"
        title={
          <>
            Apoia as
            <br />
            <span className="text-gold-gradient">futuras estrelas.</span>
          </>
        }
        subtitle="Cada donativo leva um jovem mais perto do treino, da competição e do sonho de jogar futebol."
      />

      <section data-reveal data-cascade className="container-site py-14 lg:py-20">
        <h2 className="max-w-[700px] text-[clamp(1.6rem,3vw,2.2rem)] font-black text-white italic">
          Onde vai o teu{" "}
          <span className="text-gold-gradient">apoio</span>
        </h2>
        <div
          data-cascade
          className="mt-8 grid gap-6 sm:grid-cols-2"
        >
          {donativos.map((d) => (
            <article key={d.title} className="card-dark p-7 lg:p-8">
              <span aria-hidden>{d.icon}</span>
              <h3 className="mt-4 text-xl font-black text-white italic">
                {d.title}
              </h3>
              <p className="mt-3 leading-relaxed text-white/70">{d.desc}</p>
            </article>
          ))}
        </div>
      </section>

        <section className="border-t border-white/10 bg-ink-2 pt-14 pb-24 lg:pt-20 lg:pb-32">
        <div data-reveal data-cascade className="container-site">
          <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-black text-white italic">
            Como <span className="text-gold-gradient">doar</span>
          </h2>
          <p className="mt-3 max-w-[640px] leading-relaxed text-white/70">
            Escolhe o método mais conveniente. Para qualquer dúvida, fale
            connosco antes de fazer a transferência.
          </p>

          <div
            data-cascade
            className="mt-8 grid gap-6 lg:grid-cols-3"
          >
            <article className="card-dark flex flex-col p-7">
              <span aria-hidden>
                <Landmark size={34} strokeWidth={1.8} className="text-gold-lum" />
              </span>
              <h3 className="mt-4 text-xl font-black text-white italic">
                Transferência / Multicaixa
              </h3>
              {iban ? (
                <>
                  <dl className="mt-4 space-y-3 text-sm">
                    <div>
                      <dt className="text-white/50">Titular</dt>
                      <dd className="mt-1 font-medium text-white">{holder}</dd>
                    </div>
                    <div>
                      <dt className="text-white/50">IBAN</dt>
                      <dd className="mt-1 font-mono text-[13.5px] break-all text-white">
                        {iban}
                      </dd>
                    </div>
                  </dl>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <CopyButton value={iban} label="IBAN" />
                  </div>
                </>
              ) : (
                <p className="mt-4 leading-relaxed text-white/70">
                  Os dados bancários serão disponibilizados em breve. Fale
                  connosco para combinar a transferência.
                </p>
              )}
              <Link
                href={waLink}
                className="btn-ghost mt-5 h-11 gap-2 px-5 text-sm"
              >
                <MessageCircle size={16} aria-hidden />
                Combinar pelo WhatsApp
              </Link>
            </article>

            <article className="card-dark flex flex-col p-7">
              <span aria-hidden>
                <Globe size={34} strokeWidth={1.8} className="text-gold-lum" />
              </span>
              <h3 className="mt-4 text-xl font-black text-white italic">
                Internacional (PayPal)
              </h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Para doadores fora de Angola, pode enviar o seu donativo via
                PayPal.
              </p>
              {paypal ? (
                <a
                  href={`https://paypal.me/${paypal}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-5 h-11 px-6 text-sm"
                >
                  Doar via PayPal
                  <ArrowRight size={16} aria-hidden />
                </a>
              ) : (
                <p className="mt-4 text-sm text-white/50">
                  PayPal: em breve. Contacte-nos para alternativas
                  internacionais.
                </p>
              )}
            </article>

            <article className="card-dark flex flex-col p-7">
              <span aria-hidden>
                <MessageCircle
                  size={34}
                  strokeWidth={1.8}
                  className="text-gold-lum"
                />
              </span>
              <h3 className="mt-4 text-xl font-black text-white italic">
                Falar connosco
              </h3>
              <p className="mt-4 leading-relaxed text-white/70">
                Prefere combinar manualmente ou tem dúvidas sobre para onde vai
                o donativo? Envie-nos uma mensagem — respondemos rápido.
              </p>
              <a
                href={waLink}
                target={whatsapp ? "_blank" : undefined}
                rel={whatsapp ? "noopener noreferrer" : undefined}
                className="btn-gold mt-5 h-11 px-6 text-sm"
              >
                <MessageCircle size={16} aria-hidden />
                WhatsApp
              </a>
            </article>
          </div>

          <div className="card-dark mt-10 flex flex-col items-start gap-5 p-7 sm:flex-row sm:items-center sm:justify-between lg:p-9">
            <div>
              <h2 className="text-2xl font-black text-gold-gradient italic">
                Também podes ajudar sem dinheiro
              </h2>
              <p className="mt-2 text-white/70">
                Voluntariado, doação de material e parcerias são bem-vindos.
              </p>
            </div>
            <Link href="/contato" className="btn-gold h-12 shrink-0 px-7">
              Falar connosco
              <ArrowRight size={17} aria-hidden />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
