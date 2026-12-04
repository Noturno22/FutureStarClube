import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Galeria",
  description:
    "Galeria da FUTURAS ESTRELAS — academia de futebol em Cacuaco, Luanda.",
};

const photos = [
  {
    src: "/images/hero-players.jpg",
    alt: "Jovens futebolistas em treino ao pôr do sol",
    span: "sm:col-span-2 sm:row-span-2",
  },
  {
    src: "/images/stadium.jpg",
    alt: "Estádio com pista de atletismo e bancadas",
    span: "",
  },
  {
    src: "/images/ball.png",
    alt: "Bola de futebol dourada",
    span: "",
  },
];

export default function GaleriaPage() {
  return (
    <>
      <PageHero
        label="Galeria"
        title={
          <>
            A emoção do
            <br />
            <span className="text-gold-gradient">jogo em imagens.</span>
          </>
        }
      />

      <section className="container-site py-14 lg:py-20">
        <div
          data-reveal
          data-cascade
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {photos.map((p) => (
            <figure
              key={p.src}
              className={`card-dark group relative aspect-[4/3] overflow-hidden p-0 ${p.span}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 text-sm font-medium text-white/90">
                {p.alt}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
