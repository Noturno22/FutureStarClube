import { Medal, Star, Trophy } from "lucide-react";

function BallIcon({ size = 34 }: { size?: number }) {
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

const items = [
  {
    icon: <Trophy size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: (
      <>
        Formação
        <br />
        de Campeões
      </>
    ),
  },
  {
    icon: <Medal size={34} strokeWidth={1.8} className="text-gold-lum" />,
    title: (
      <>
        Disciplina
        <br />
        e Respeito
      </>
    ),
  },
  {
    icon: <BallIcon />,
    title: (
      <>
        Desenvolvimento
        <br />
        Técnico
      </>
    ),
  },
  {
    icon: (
      <Star size={34} strokeWidth={1.8} className="text-gold-lum" fill="currentColor" />
    ),
    title: (
      <>
        Realização
        <br />
        de Sonhos
      </>
    ),
  },
];

export default function ValuesBar() {
  return (
    <div
      className="relative overflow-hidden rounded-2xl"
      style={{
        backgroundImage:
          "linear-gradient(#060606,#060606), linear-gradient(100deg, #d6a52d 0%, rgba(214,165,45,0.55) 18%, rgba(214,165,45,0.08) 45%, rgba(214,165,45,0.06) 70%, rgba(214,165,45,0.35) 100%)",
        backgroundOrigin: "padding-box",
        backgroundClip: "padding-box, border-box",
        border: "1px solid transparent",
      }}
    >
      <div className="grid grid-cols-4 gap-y-4 px-3 py-5 sm:gap-y-0 sm:px-7 sm:py-6 lg:h-[124px] lg:items-center lg:py-0">
        {items.map((item, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center justify-center gap-1.5 px-0.5 text-center sm:flex-row sm:gap-3 sm:px-3 sm:text-left lg:gap-4"
          >
            <span className="shrink-0 scale-[0.78] sm:scale-100" aria-hidden>
              {item.icon}
            </span>
            <span className="text-[11px] leading-[1.2] font-semibold text-white sm:text-sm lg:text-[15px]">
              {item.title}
            </span>
            {i < items.length - 1 && (
              <span
                aria-hidden
                className="absolute -right-2 top-1/2 h-10 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/25 to-transparent lg:hidden"
              />
            )}
          </div>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        {[25, 50, 75].map((pct) => (
          <span
            key={pct}
            className="absolute top-1/2 h-14 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/25 to-transparent"
            style={{ left: `${pct}%` }}
          />
        ))}
      </div>
    </div>
  );
}
