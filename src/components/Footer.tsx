function IconInstagram() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden>
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M14 8.5V6.8c0-.7.5-1.3 1.2-1.3H17V2.5h-2.6C11.9 2.5 10 4.5 10 7.1v1.4H8v3h2V21.5h4V11.5h2.7l.4-3H14z" />
    </svg>
  );
}

function IconYoutube() {
  return (
    <svg width="28" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.2 12c0 1.6.1 3.2.3 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.2-1.6.3-3.2.3-4.8s-.1-3.2-.3-4.8zM9.8 15.2V8.8l5.8 3.2-5.8 3.2z" />
    </svg>
  );
}

function IconWhatsapp() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4 0-.5.1-.7l.4-.5c.1-.2.1-.3 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.5-.3z" />
    </svg>
  );
}

const socials = [
  { name: "Instagram", icon: <IconInstagram /> },
  { name: "Facebook", icon: <IconFacebook /> },
  { name: "YouTube", icon: <IconYoutube /> },
  { name: "WhatsApp", icon: <IconWhatsapp /> },
];

export default function Footer() {
  return (
    <footer className="relative mt-auto">
      {/* Linha dourada com gradiente */}
      <div
        aria-hidden
        className="h-[3px] w-full"
        style={{
          background:
            "linear-gradient(90deg, #ffc94a 0%, #f1ba4f 8%, #d6a52d 18%, rgba(214,165,45,0.25) 38%, rgba(214,165,45,0.12) 55%, rgba(214,165,45,0.3) 72%, #d6a52d 88%, #f1ba4f 100%)",
        }}
      />
      <div data-reveal className="bg-ink py-6 lg:py-3.5">
        <div className="container-site flex items-center justify-between gap-4 lg:gap-0">
          <div className="flex items-center gap-5 text-gold-lum sm:gap-6" aria-hidden>
            {socials.map((s) => (
              <span
                key={s.name}
                title={s.name}
                className="opacity-90 transition-opacity hover:opacity-100"
              >
                {s.icon}
              </span>
            ))}
          </div>

          <p className="hidden text-center text-[15px] text-white/90 lg:block lg:text-base">
            Futuras Estrelas
            <span className="mx-3 text-white/40">|</span>
            Luanda, Angola
          </p>

          <p className="text-base font-bold text-gold-btn italic lg:text-[17px]">
            #FuturasEstrelas
          </p>
        </div>
      </div>
    </footer>
  );
}
