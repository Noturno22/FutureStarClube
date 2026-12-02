import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "inscricoes.db");

declare global {
  var __feDb: DatabaseSync | undefined;
}

function createDb(): DatabaseSync {
  mkdirSync(DATA_DIR, { recursive: true });
  const db = new DatabaseSync(DB_FILE);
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
  return db;
}

export function getDb(): DatabaseSync {
  if (!globalThis.__feDb) {
    globalThis.__feDb = createDb();
  }
  return globalThis.__feDb;
}
