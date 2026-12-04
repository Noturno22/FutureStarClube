import { NextResponse } from "next/server";
import { saveInscricao } from "@/lib/db";
import { calcIdade, formatPhone, inscricaoSchema } from "@/lib/schema";

// Rate limit em memória: suficiente para `next start` dedicado.
// Em serverless (Vercel) cada instância tem o seu contador — revisar se mudar.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;
const buckets = new Map<string, number[]>();

function clientKey(request: Request) {
  const fwd = request.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "local";
}

function allow(key: string) {
  const now = Date.now();
  const list = (buckets.get(key) ?? []).filter(
    (t) => now - t < RATE_WINDOW_MS,
  );
  if (list.length >= RATE_MAX) {
    buckets.set(key, list);
    return false;
  }
  list.push(now);
  buckets.set(key, list);
  if (buckets.size > 500) {
    for (const [k, v] of buckets) {
      if (v.every((t) => now - t >= RATE_WINDOW_MS)) buckets.delete(k);
    }
  }
  return true;
}

export async function POST(request: Request) {
  if (!allow(clientKey(request))) {
    return NextResponse.json(
      {
        ok: false,
        error: "Demasiadas tentativas. Aguarde alguns minutos e tente de novo.",
      },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== "object") throw new Error("not object");
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Pedido inválido." },
      { status: 400 },
    );
  }

  // Honeypot: campo oculto que humanos nunca preenchem.
  // Responde "ok" sem guardar para não revelar o filtro aos bots.
  if (typeof body.homepage === "string" && body.homepage.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const parsed = inscricaoSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return NextResponse.json(
      { ok: false, fieldErrors },
      { status: 400 },
    );
  }

  const data = parsed.data;
  const idade = calcIdade(data.dataNascimento);
  if (idade === null || idade < 0 || idade > 120) {
    return NextResponse.json(
      { ok: false, fieldErrors: { dataNascimento: "Data de nascimento inválida" } },
      { status: 400 },
    );
  }

  try {
    const id = await saveInscricao({
      ...data,
      telefone: formatPhone(data.telefone),
      idade,
    });

    return NextResponse.json({
      ok: true,
      referencia: String(id).padStart(4, "0"),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Não foi possível guardar a inscrição. Tente novamente." },
      { status: 500 },
    );
  }
}
