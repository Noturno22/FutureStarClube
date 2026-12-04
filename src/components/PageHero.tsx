import Link from "next/link";

export default function PageHero({
  label,
  title,
  subtitle,
}: {
  label: string;
  title: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink pt-[140px] pb-12 lg:pt-[170px] lg:pb-16">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 right-[10%] hidden h-[320px] w-[80px] -skew-x-[28deg] bg-gradient-to-b from-gold-lum/50 via-gold/30 to-transparent opacity-60 lg:block"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent"
      />
      <div className="container-site relative">
        <p className="label-gold animate-fade-up anim-d1">{label}</p>
        <h1 className="animate-fade-up anim-d2 mt-4 max-w-[900px] text-[clamp(2.1rem,5vw,3.4rem)] leading-[1.08] font-black text-white italic">
          {title}
        </h1>
        {subtitle && (
          <p className="animate-fade-up anim-d3 mt-4 max-w-[640px] text-lg leading-relaxed text-white/75">
            {subtitle}
          </p>
        )}
        <nav
          aria-label="Migalhas"
          className="animate-fade-up anim-d4 mt-6 text-sm text-white/50"
        >
          <Link href="/" className="hover:text-gold-btn">
            Início
          </Link>
          <span className="mx-2">/</span>
          <span className="text-white/80">{label}</span>
        </nav>
      </div>
    </section>
  );
}
