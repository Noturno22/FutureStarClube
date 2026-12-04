import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import InscricaoForm from "@/components/InscricaoForm";

export const metadata: Metadata = {
  title: "Inscrição",
  description:
    "Inscreve-te na FUTURAS ESTRELAS — academia de futebol em Cacuaco, Luanda. Formulário de inscrição online.",
};

export default function InscricaoPage() {
  const whatsappNumber = process.env.WHATSAPP_NUMBER || undefined;

  return (
    <>
      <PageHero
        label="Inscrição"
        title={
          <>
            O teu futuro começa
            <br />
            <span className="text-gold-gradient">na FUTURAS ESTRELAS.</span>
          </>
        }
        subtitle="Preenche a ficha de inscrição. Não inventamos preços nem horários — a nossa equipa contacta-te com toda a informação."
      />

      <section className="container-site pt-14 pb-24 lg:pt-20 lg:pb-32">
        <div data-reveal className="mx-auto max-w-[820px]">
          <InscricaoForm whatsappNumber={whatsappNumber} />
        </div>
      </section>
    </>
  );
}
