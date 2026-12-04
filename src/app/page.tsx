import Hero from "@/components/Hero";
import ValuesBar from "@/components/ValuesBar";
import EventCard from "@/components/EventCard";
import QuemSomos from "@/components/QuemSomos";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Barra de valores + cartão de evento */}
      <section
        aria-label="Valores e próximo evento"
        className="container-site relative z-10 -mt-2 pb-2 lg:-mt-[0px] lg:pb-0"
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,867px)_minmax(0,641px)] lg:gap-6 lg:pt-0">
          <div className="lg:pt-0">
            <ValuesBar />
          </div>
          <div className="lg:-mt-[5px]">
            <EventCard />
          </div>
        </div>

        {/* Glow abaixo da barra */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-4 left-10 hidden h-10 w-[420px] rounded-full bg-gold/25 blur-2xl lg:block"
        />
      </section>

      {/* Espaço até Quem Somos (medido: evento termina ~651, label ~660) */}
      <div aria-hidden className="h-6 lg:h-0" />

      <QuemSomos />

      <div aria-hidden className="h-10 lg:h-20" />
    </>
  );
}
