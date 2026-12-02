import { NextResponse } from "next/server";
import { saveInscricao } from "@/lib/db";
import { calcIdade, formatPhone, inscricaoSchema } from "@/lib/schema";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Pedido inválido." },
      { status: 400 },
    );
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
    await saveInscricao({
      ...data,
      telefone: formatPhone(data.telefone),
      idade,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Não foi possível guardar a inscrição. Tente novamente." },
      { status: 500 },
    );
  }
}
