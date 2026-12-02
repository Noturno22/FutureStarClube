import { z } from "zod";

export const inscricaoSchema = z.object({
  nomeAtleta: z
    .string()
    .trim()
    .min(3, "Indique o nome completo do atleta")
    .max(120, "Nome demasiado longo"),
  dataNascimento: z
    .string()
    .min(1, "Indique a data de nascimento")
    .refine((v) => {
      const d = new Date(v);
      return !Number.isNaN(d.getTime()) && d < new Date();
    }, "Data de nascimento inválida"),
  sexo: z.enum(["M", "F"], { message: "Selecione o sexo" }),
  nomeEncarregado: z
    .string()
    .trim()
    .min(3, "Indique o nome do encarregado de educação")
    .max(120, "Nome demasiado longo"),
  telefone: z
    .string()
    .trim()
    .min(9, "Contacto inválido")
    .max(20, "Contacto inválido")
    .refine((v) => {
      const digits = v.replace(/\D/g, "");
      return /^(?:244)?9\d{8}$/.test(digits) || /^(?:244)?2\d{8}$/.test(digits);
    }, "Contacto telefónico inválido (ex.: 9XX XXX XXX)"),
  email: z
    .string()
    .trim()
    .email("Email inválido")
    .optional()
    .or(z.literal("")),
  experiencia: z
    .string()
    .trim()
    .max(500)
    .optional()
    .or(z.literal("")),
  posicao: z
    .string()
    .trim()
    .max(60)
    .optional()
    .or(z.literal("")),
  observacoes: z
    .string()
    .trim()
    .max(1000)
    .optional()
    .or(z.literal("")),
});

export type InscricaoInput = z.input<typeof inscricaoSchema>;

export function calcIdade(dataNascimento: string): number | null {
  const d = new Date(dataNascimento);
  if (Number.isNaN(d.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - d.getFullYear();
  const m = now.getMonth() - d.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < d.getDate())) age--;
  return age;
}

export function formatPhone(digits: string): string {
  const d = digits.replace(/\D/g, "").replace(/^244/, "");
  if (d.length === 9) return `+244 ${d.slice(0, 3)} ${d.slice(3, 6)} ${d.slice(6)}`;
  return digits;
}
