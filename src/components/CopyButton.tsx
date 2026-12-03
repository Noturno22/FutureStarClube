"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export default function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard indisponível */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copiar ${label}`}
      className="btn-ghost h-10 shrink-0 gap-2 px-4 text-sm"
    >
      {copied ? (
        <>
          <Check size={15} aria-hidden />
          Copiado
        </>
      ) : (
        <>
          <Copy size={15} aria-hidden />
          Copiar
        </>
      )}
    </button>
  );
}
