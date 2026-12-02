"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { calcIdade } from "@/lib/schema";

type FieldErrors = Record<string, string>;

const initial = {
  nomeAtleta: "",
  dataNascimento: "",
  sexo: "",
  nomeEncarregado: "",
  telefone: "",
  email: "",
  experiencia: "",
  posicao: "",
  observacoes: "",
};

export default function InscricaoForm({
  whatsappNumber,
}: {
  whatsappNumber?: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    // Data só após montar no cliente para não divergir da hidratação do servidor
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
  }, []);

  const idade = useMemo(
    () => (form.dataNascimento ? calcIdade(form.dataNascimento) : null),
    [form.dataNascimento],
  );

  const whatsappHref = useMemo(() => {
    if (!whatsappNumber) return null;
    const digits = whatsappNumber.replace(/\D/g, "");
    const text = encodeURIComponent(
      `Olá! Gostaria de inscrever ${form.nomeAtleta || "o atleta"} na FUTURAS ESTRELAS.`,
    );
    return `https://wa.me/${digits}?text=${text}`;
  }, [whatsappNumber, form.nomeAtleta]);

  function set(name: keyof typeof initial, value: string) {
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const next = { ...e };
      delete next[name];
      return next;
    });
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/inscricoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok: boolean;
        fieldErrors?: FieldErrors;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) setErrors(data.fieldErrors);
        setFormError(data.error || "Verifique os campos indicados.");
        return;
      }
      setSuccess(true);
      setForm(initial);
      router.refresh();
    } catch {
      setFormError("Erro de ligação. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="card-dark flex flex-col items-center px-7 py-12 text-center">
        <CheckCircle2 size={56} className="text-gold-lum" aria-hidden />
        <h2 className="mt-5 text-2xl font-black text-white italic">
          Inscrição enviada!
        </h2>
        <p className="mt-3 max-w-md text-white/70">
          Recebemos a sua inscrição. A nossa equipa entrará em contacto
          consigo em breve.
        </p>
        {whatsappHref && (
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold mt-7 h-12 px-7"
          >
            <MessageCircle size={18} aria-hidden />
            Enviar também por WhatsApp
          </a>
        )}
        <button
          type="button"
          onClick={() => setSuccess(false)}
          className="mt-5 text-sm text-white/50 underline-offset-4 hover:text-gold-btn hover:underline"
        >
          Fazer outra inscrição
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card-dark p-6 lg:p-9">
      <h2 className="text-2xl font-black text-white italic">
        Ficha de Inscrição
      </h2>
      <p className="mt-2 text-sm text-white/60">
        Campos com * são obrigatórios. Dados pessoais de menores tratados com
        confidencialidade.
      </p>

      {formError && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {formError}
        </p>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="nomeAtleta">
            Nome completo do atleta *
          </label>
          <input
            id="nomeAtleta"
            className="field-input"
            value={form.nomeAtleta}
            onChange={(e) => set("nomeAtleta", e.target.value)}
            aria-invalid={!!errors.nomeAtleta}
            autoComplete="name"
          />
          {errors.nomeAtleta && (
            <p className="mt-1 text-xs text-red-300">{errors.nomeAtleta}</p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="dataNascimento">
            Data de nascimento *
          </label>
          <input
            id="dataNascimento"
            type="date"
            className="field-input"
            value={form.dataNascimento}
            onChange={(e) => set("dataNascimento", e.target.value)}
            aria-invalid={!!errors.dataNascimento}
            max={today || undefined}
          />
          {errors.dataNascimento && (
            <p className="mt-1 text-xs text-red-300">{errors.dataNascimento}</p>
          )}
          {idade !== null && idade >= 0 && (
            <p className="mt-1 text-xs text-gold-btn">Idade: {idade} anos</p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="sexo">
            Sexo *
          </label>
          <select
            id="sexo"
            className="field-input"
            value={form.sexo}
            onChange={(e) => set("sexo", e.target.value)}
            aria-invalid={!!errors.sexo}
          >
            <option value="" disabled>
              Selecionar…
            </option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
          {errors.sexo && (
            <p className="mt-1 text-xs text-red-300">{errors.sexo}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="nomeEncarregado">
            Nome do encarregado de educação *
          </label>
          <input
            id="nomeEncarregado"
            className="field-input"
            value={form.nomeEncarregado}
            onChange={(e) => set("nomeEncarregado", e.target.value)}
            aria-invalid={!!errors.nomeEncarregado}
          />
          {errors.nomeEncarregado && (
            <p className="mt-1 text-xs text-red-300">{errors.nomeEncarregado}</p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="telefone">
            Contacto telefónico *
          </label>
          <input
            id="telefone"
            type="tel"
            inputMode="tel"
            placeholder="9XX XXX XXX"
            className="field-input"
            value={form.telefone}
            onChange={(e) => set("telefone", e.target.value)}
            aria-invalid={!!errors.telefone}
            autoComplete="tel"
          />
          {errors.telefone && (
            <p className="mt-1 text-xs text-red-300">{errors.telefone}</p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="email">
            Email (opcional)
          </label>
          <input
            id="email"
            type="email"
            className="field-input"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={!!errors.email}
            autoComplete="email"
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-300">{errors.email}</p>
          )}
        </div>

        <div>
          <label className="field-label" htmlFor="experiencia">
            Experiência futebolística
          </label>
          <input
            id="experiencia"
            placeholder="Ex.: iniciante, escola, clube…"
            className="field-input"
            value={form.experiencia}
            onChange={(e) => set("experiencia", e.target.value)}
          />
        </div>

        <div>
          <label className="field-label" htmlFor="posicao">
            Posição em campo
          </label>
          <input
            id="posicao"
            placeholder="Ex.: guarda-redes, médio…"
            className="field-input"
            value={form.posicao}
            onChange={(e) => set("posicao", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="observacoes">
            Observações
          </label>
          <textarea
            id="observacoes"
            rows={4}
            className="field-input resize-y"
            value={form.observacoes}
            onChange={(e) => set("observacoes", e.target.value)}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="btn-gold mt-7 h-12 w-full px-7 sm:w-auto"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" aria-hidden />A enviar…
          </>
        ) : (
          <>
            <CalendarDays size={18} aria-hidden />
            Enviar Inscrição
          </>
        )}
      </button>
    </form>
  );
}
