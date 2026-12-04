import { Medal, Star, Trophy } from "lucide-react";

function BallIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
      className="h-full w-full text-gold-lum"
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
    icon: <Trophy strokeWidth={1.7} className="h-full w-full text-gold-lum" />,
    title: (
      <>
        Formação
        <br />
        de Campeões
      </>
    ),
  },
  {
    icon: <Medal strokeWidth={1.7} className="h-full w-full text-gold-lum" />,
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
      <Star
        strokeWidth={1.7}
        fill="currentColor"
        className="h-full w-full text-gold-lum"
      />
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
      data-reveal
      className="@container relative overflow-hidden rounded-2xl"
      style={{
        backgroundImage:
          "linear-gradient(#060606,#060606), linear-gradient(100deg, #d6a52d 0%, rgba(214,165,45,0.55) 18%, rgba(214,165,45,0.08) 45%, rgba(214,165,45,0.06) 70%, rgba(214,165,45,0.35) 100%)",
        backgroundOrigin: "padding-box",
        backgroundClip: "padding-box, border-box",
        border: "1px solid transparent",
      }}
    >
      <div
        data-cascade
        className="grid grid-cols-[1.25fr_1.05fr_1.5fr_1.1fr] px-3 py-4 @xl:h-[124px] @xl:items-center @xl:px-4 @xl:py-0"
      >
        {items.map((item, i) => (
          <div
            key={i}
            className="relative flex flex-col items-center justify-center gap-2 px-0.5 text-center @xl:flex-row @xl:gap-3 @xl:px-1.5 @xl:text-left"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center @xl:h-10 @xl:w-10"
              aria-hidden
            >
              {item.icon}
            </span>
            <span className="text-[clamp(9.5px,1.7cqw,13px)] leading-[1.2] font-medium tracking-[-0.01em] text-white">
              {item.title}
            </span>
            {i > 0 && (
              <span
                aria-hidden
                className="absolute left-0 top-1/2 h-16 w-px -translate-y-1/2 bg-gradient-to-b from-transparent via-white/30 to-transparent @xl:h-20"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

