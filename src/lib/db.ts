import { mkdirSync } from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { neon } from "@neondatabase/serverless";
import type { InscricaoInput } from "./schema";

type InscricaoData = InscricaoInput & { telefone: string; idade: number };

declare global {
  var __feDb: DatabaseSync | undefined;
}

function getSqlite() {
  if (!globalThis.__feDb) {
    const dataDir = path.join(process.cwd(), "data");
    mkdirSync(dataDir, { recursive: true });
    const db = new DatabaseSync(path.join(dataDir, "inscricoes.db"));
    db.exec(`
      CREATE TABLE IF NOT EXISTS inscricoes (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome_atleta TEXT NOT NULL,
        data_nascimento TEXT NOT NULL,
        idade INTEGER NOT NULL,
        sexo TEXT NOT NULL,
        nome_encarregado TEXT NOT NULL,
        telefone TEXT NOT NULL,
        email TEXT,
        experiencia TEXT,
        posicao TEXT,
        observacoes TEXT,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
    globalThis.__feDb = db;
  }
  return globalThis.__feDb;
}

let neonClient: ReturnType<typeof neon> | null = null;
let neonSchema: Promise<void> | null = null;

function getNeon() {
  const url = process.env.DATABASE_URL;
  if (!url) throw new Error("DATABASE_URL não definido");
  if (!neonClient) neonClient = neon(url);
  return neonClient;
}

function ensureNeonSchema() {
  if (!neonSchema) {
    const sql = getNeon();
    neonSchema = sql`
      CREATE TABLE IF NOT EXISTS inscricoes (
        id SERIAL PRIMARY KEY,
        nome_atleta TEXT NOT NULL,
        data_nascimento TEXT NOT NULL,
        idade INTEGER NOT NULL,
        sexo TEXT NOT NULL,
        nome_encarregado TEXT NOT NULL,
        telefone TEXT NOT NULL,
        email TEXT,
        experiencia TEXT,
        posicao TEXT,
        observacoes TEXT,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `.then(() => undefined);
  }
  return neonSchema;
}

export async function saveInscricao(data: InscricaoData): Promise<number> {
  if (process.env.DATABASE_URL) {
    await ensureNeonSchema();
    const sql = getNeon();
    const rows = (await sql`
      INSERT INTO inscricoes
        (nome_atleta, data_nascimento, idade, sexo, nome_encarregado,
         telefone, email, experiencia, posicao, observacoes)
      VALUES
        (${data.nomeAtleta}, ${data.dataNascimento}, ${data.idade}, ${data.sexo},
         ${data.nomeEncarregado}, ${data.telefone}, ${data.email || null},
         ${data.experiencia || null}, ${data.posicao || null},
         ${data.observacoes || null})
      RETURNING id
    `) as unknown as Record<string, unknown>[];
    return Number(rows[0]?.id ?? 0);
  }

  const db = getSqlite();
  const res = db
    .prepare(
      `INSERT INTO inscricoes
        (nome_atleta, data_nascimento, idade, sexo, nome_encarregado,
         telefone, email, experiencia, posicao, observacoes)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
    .run(
      data.nomeAtleta,
      data.dataNascimento,
      data.idade,
      data.sexo,
      data.nomeEncarregado,
      data.telefone,
      data.email || null,
      data.experiencia || null,
      data.posicao || null,
      data.observacoes || null,
    );
  return Number(res.lastInsertRowid ?? 0);
}
