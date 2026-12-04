"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  CheckCircle2,
  History,
  Loader2,
  MessageCircle,
} from "lucide-react";
import { calcIdade, inscricaoSchema } from "@/lib/schema";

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

type Form = typeof initial;

const FIELD_ORDER = Object.keys(initial) as (keyof Form)[];
const REQUIRED = [
  "nomeAtleta",
  "dataNascimento",
  "sexo",
  "nomeEncarregado",
  "telefone",
] as const;

const DRAFT_KEY = "fe:inscricao:draft:v1";

function SectionHead({ n, title }: { n: string; title: string }) {
  return (
    <div className="col-span-full mt-3 flex items-center gap-3 first:mt-0">
      <span className="text-[11px] font-black tracking-[0.22em] text-gold-btn">
        {n}
      </span>
      <span className="h-px flex-1 bg-white/10" />
      <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/50">
        {title}
      </span>
    </div>
  );
}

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
  const [referencia, setReferencia] = useState("");
  const [homepage, setHomepage] = useState("");
  const [restored, setRestored] = useState(false);
  const [today, setToday] = useState("");

  useEffect(() => {
    // Dados só após montar no cliente para não divergir da hidratação do servidor
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setToday(new Date().toISOString().slice(0, 10));
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as Partial<Form>;
        if (saved && typeof saved === "object") {
          const picked: Form = { ...initial };
          let any = false;
          for (const k of FIELD_ORDER) {
            const v = saved[k];
            if (typeof v === "string" && v) {
              picked[k] = v;
              any = true;
            }
          }
          if (any) {
            setForm(picked);
            setRestored(true);
          }
        }
      }
    } catch {
      /* rascunho corrompido — ignora */
    }
  }, []);

  const idade = useMemo(
    () => (form.dataNascimento ? calcIdade(form.dataNascimento) : null),
    [form.dataNascimento],
  );

  const progresso = useMemo(
    () => REQUIRED.filter((k) => form[k].trim() !== "").length,
    [form],
  );

  const whatsappHref = useMemo(() => {
    if (!whatsappNumber) return null;
    const digits = whatsappNumber.replace(/\D/g, "");
    const text = encodeURIComponent(
      `Olá! Gostaria de inscrever ${form.nomeAtleta || "o atleta"} na FUTURAS ESTRELAS.`,
    );
    return `https://wa.me/${digits}?text=${text}`;
  }, [whatsappNumber, form.nomeAtleta]);

  function saveDraft(f: Form) {
    try {
      const hasValue = FIELD_ORDER.some((k) => f[k].trim() !== "");
      if (hasValue) localStorage.setItem(DRAFT_KEY, JSON.stringify(f));
      else localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* storage indisponível */
    }
  }

  function clearDraft() {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      /* storage indisponível */
    }
    setForm(initial);
    setRestored(false);
    setErrors({});
    setFormError("");
  }

  function focusField(name: string) {
    const el = document.getElementById(name);
    if (!el) return;
    el.focus({ preventScroll: true });
    el.scrollIntoView({ block: "center", behavior: "smooth" });
  }

  function toFieldErrors(err: { issues: { path: PropertyKey[]; message: string }[] }): FieldErrors {
    const out: FieldErrors = {};
    for (const issue of err.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!out[key]) out[key] = issue.message;
    }
    return out;
  }

  function validateField(name: keyof Form, value: string) {
    if (value.trim() === "") return;
    const schema = inscricaoSchema.shape[name];
    const res = schema.safeParse(value);
    setErrors((e) => {
      const next = { ...e };
      if (res.success) delete next[name];
      else next[name] = res.error.issues[0]?.message ?? "Valor inválido.";
      return next;
    });
  }

  function set(name: keyof Form, value: string) {
    const next: Form = { ...form, [name]: value };
    setForm(next);
    saveDraft(next);
    setErrors((e) => {
      if (!e[name]) return e;
      const copy = { ...e };
      delete copy[name];
      return copy;
    });
  }

  function describedBy(name: keyof Form) {
    return errors[name] ? `${name}-error` : undefined;
  }

  function errorNode(name: keyof Form) {
    if (!errors[name]) return null;
    return (
      <p id={`${name}-error`} className="mt-1 text-xs text-red-300">
        {errors[name]}
      </p>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");

    // 1) valida no cliente — evita um POST só para receber 400
    const local = inscricaoSchema.safeParse(form);
    if (!local.success) {
      const fe = toFieldErrors(local.error);
      setErrors(fe);
      const first = FIELD_ORDER.find((k) => fe[k]);
      if (first) requestAnimationFrame(() => focusField(first));
      return;
    }

    setErrors({});
    setLoading(true);
    try {
      const res = await fetch("/api/inscricoes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, homepage }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        fieldErrors?: FieldErrors;
        error?: string;
        referencia?: string;
      };
      if (!res.ok || !data.ok) {
        if (data.fieldErrors) {
          const fe = data.fieldErrors;
          setErrors(fe);
          const first = FIELD_ORDER.find((k) => fe[k]);
          if (first) requestAnimationFrame(() => focusField(first));
        }
        setFormError(data.error || "Verifique os campos indicados.");
        return;
      }
      setReferencia(data.referencia || "");
      setSuccess(true);
      setForm(initial);
      setHomepage("");
      setRestored(false);
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        /* storage indisponível */
      }
      router.refresh();
    } catch {
      setFormError("Erro de ligação. Tente novamente.");
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="card-dark relative flex flex-col items-center px-7 py-12 text-center">
        <CheckCircle2 size={56} className="text-gold-lum" aria-hidden />
        <h2 className="mt-5 text-2xl font-black text-white italic">
          Inscrição enviada!
        </h2>
        <p className="mt-3 max-w-md text-white/70">
          Recebemos a sua inscrição. A nossa equipa entrará em contacto
          consigo em breve.
        </p>
        {referencia && (
          <p className="mt-5 rounded-xl border border-gold-btn/35 bg-gold-btn/10 px-5 py-3 text-sm text-white">
            Número de referência{" "}
            <strong className="font-black text-gold-btn">#{referencia}</strong>
          </p>
        )}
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
    <form
      onSubmit={onSubmit}
      noValidate
      className="card-dark relative p-6 lg:p-9"
    >
      <h2 className="text-2xl font-black text-white italic">
        Ficha de Inscrição
      </h2>
      <p className="mt-2 text-sm text-white/60">
        Campos com * são obrigatórios. Dados pessoais de menores tratados com
        confidencialidade.
      </p>

      {/* honeypot — humano nenhum preenche */}
      <div className="sr-only">
        <label htmlFor="homepage">Deixe este campo vazio</label>
        <input
          id="homepage"
          name="homepage"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={homepage}
          onChange={(e) => setHomepage(e.target.value)}
        />
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.14em] text-white/45">
          <span>Preenchimento</span>
          <span className="text-gold-btn">
            {progresso}/{REQUIRED.length}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-gold-btn to-gold-lum transition-[width] duration-300"
            style={{ width: `${(progresso / REQUIRED.length) * 100}%` }}
          />
        </div>
        {restored && (
          <p className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gold-btn/90">
            <History size={14} aria-hidden />
            Recuperámos o rascunho anterior.
            <button
              type="button"
              onClick={clearDraft}
              className="underline underline-offset-2 hover:text-white"
            >
              Limpar
            </button>
          </p>
        )}
      </div>

      {formError && (
        <p
          role="alert"
          className="mt-5 rounded-lg border border-red-400/40 bg-red-500/10 px-4 py-3 text-sm text-red-200"
        >
          {formError}
        </p>
      )}

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <SectionHead n="01" title="Atleta" />

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="nomeAtleta">
            Nome completo do atleta *
          </label>
          <input
            id="nomeAtleta"
           
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.nomeAtleta}
            onChange={(e) => set("nomeAtleta", e.target.value)}
            onBlur={(e) => validateField("nomeAtleta", e.target.value)}
            aria-invalid={!!errors.nomeAtleta}
            aria-describedby={describedBy("nomeAtleta")}
            autoComplete="off"
            maxLength={120}
            required
            enterKeyHint="next"
          />
          {errorNode("nomeAtleta")}
        </div>

        <div>
          <label className="field-label" htmlFor="dataNascimento">
            Data de nascimento *
          </label>
          <input
            id="dataNascimento"
           
            type="date"
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.dataNascimento}
            onChange={(e) => set("dataNascimento", e.target.value)}
            onBlur={(e) => validateField("dataNascimento", e.target.value)}
            aria-invalid={!!errors.dataNascimento}
            aria-describedby={describedBy("dataNascimento")}
            max={today || undefined}
            required
          />
          {errorNode("dataNascimento")}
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
           
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.sexo}
            onChange={(e) => set("sexo", e.target.value)}
            onBlur={(e) => validateField("sexo", e.target.value)}
            aria-invalid={!!errors.sexo}
            aria-describedby={describedBy("sexo")}
            required
          >
            <option value="" disabled>
              Selecionar…
            </option>
            <option value="M">Masculino</option>
            <option value="F">Feminino</option>
          </select>
          {errorNode("sexo")}
        </div>

        <SectionHead n="02" title="Encarregado" />

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="nomeEncarregado">
            Nome do encarregado de educação *
          </label>
          <input
            id="nomeEncarregado"
           
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.nomeEncarregado}
            onChange={(e) => set("nomeEncarregado", e.target.value)}
            onBlur={(e) => validateField("nomeEncarregado", e.target.value)}
            aria-invalid={!!errors.nomeEncarregado}
            aria-describedby={describedBy("nomeEncarregado")}
            autoComplete="name"
            maxLength={120}
            required
            enterKeyHint="next"
          />
          {errorNode("nomeEncarregado")}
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
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.telefone}
            onChange={(e) => set("telefone", e.target.value)}
            onBlur={(e) => validateField("telefone", e.target.value)}
            aria-invalid={!!errors.telefone}
            aria-describedby={describedBy("telefone")}
            autoComplete="tel"
            maxLength={20}
            required
            enterKeyHint="next"
          />
          {errorNode("telefone")}
        </div>

        <div>
          <label className="field-label" htmlFor="email">
            Email (opcional)
          </label>
          <input
            id="email"
           
            type="email"
            inputMode="email"
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.email}
            onChange={(e) => set("email", e.target.value)}
            onBlur={(e) => validateField("email", e.target.value)}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            autoComplete="email"
            maxLength={254}
          />
          {errorNode("email")}
        </div>

        <SectionHead n="03" title="Futebol" />

        <div>
          <label className="field-label" htmlFor="experiencia">
            Experiência futebolística
          </label>
          <input
            id="experiencia"
           
            placeholder="Ex.: iniciante, escola, clube…"
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.experiencia}
            onChange={(e) => set("experiencia", e.target.value)}
            onBlur={(e) => validateField("experiencia", e.target.value)}
            aria-invalid={!!errors.experiencia}
            aria-describedby={describedBy("experiencia")}
            autoComplete="off"
            maxLength={500}
            enterKeyHint="next"
          />
          {errorNode("experiencia")}
        </div>

        <div>
          <label className="field-label" htmlFor="posicao">
            Posição em campo
          </label>
          <input
            id="posicao"
           
            placeholder="Ex.: guarda-redes, médio…"
            className="field-input py-3 focus:ring-2 focus:ring-gold-btn/25"
            value={form.posicao}
            onChange={(e) => set("posicao", e.target.value)}
            onBlur={(e) => validateField("posicao", e.target.value)}
            aria-invalid={!!errors.posicao}
            aria-describedby={describedBy("posicao")}
            autoComplete="off"
            maxLength={60}
            enterKeyHint="next"
          />
          {errorNode("posicao")}
        </div>

        <div className="sm:col-span-2">
          <label className="field-label" htmlFor="observacoes">
            Observações
          </label>
          <textarea
            id="observacoes"
           
            rows={4}
            className="field-input resize-y focus:ring-2 focus:ring-gold-btn/25"
            value={form.observacoes}
            onChange={(e) => set("observacoes", e.target.value)}
            onBlur={(e) => validateField("observacoes", e.target.value)}
            aria-invalid={!!errors.observacoes}
            aria-describedby={describedBy("observacoes")}
            maxLength={1000}
          />
          {errorNode("observacoes")}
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
