"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const MIN_MS = 1300;
const FADE_MS = 450;

export default function SplashScreen() {
  const [phase, setPhase] = useState<"show" | "fade" | "gone">("show");
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const start = performance.now();

    const fadeOut = () => {
      const elapsed = performance.now() - start;
      timers.current.push(
        window.setTimeout(
          () => {
            setPhase("fade");
            timers.current.push(
              window.setTimeout(() => setPhase("gone"), FADE_MS),
            );
          },
          Math.max(0, MIN_MS - elapsed),
        ),
      );
    };

    if (document.readyState === "complete") {
      fadeOut();
    } else {
      window.addEventListener("load", fadeOut, { once: true });
    }

    timers.current.push(window.setTimeout(() => setPhase("gone"), 5000));

    return () => {
      window.removeEventListener("load", fadeOut);
      for (const t of timers.current) window.clearTimeout(t);
      timers.current = [];
    };
  }, []);

  if (phase === "gone") return null;

  return (
    <div
      id="splash"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink transition-opacity duration-[450ms] ease-out ${
        phase === "fade" ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="splash-in flex flex-col items-center gap-7">
        <Image
          src="/images/logo.png"
          alt=""
          width={1331}
          height={1182}
          priority
          className="h-auto w-[150px] sm:w-[190px]"
        />
        <div className="h-[3px] w-44 overflow-hidden rounded-full bg-white/10">
          <div className="splash-sweep h-full w-1/3 rounded-full bg-gradient-to-r from-gold to-gold-lum" />
        </div>
      </div>
    </div>
  );
}
