import Database from "better-sqlite3";
import path from "path";
import { randomUUID } from "crypto";

const db = new Database(path.join(process.cwd(), "services.db"));

db.exec(`
    CREATE TABLE IF NOT EXISTS services (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        url TEXT NOT NULL UNIQUE,
        status TEXT DEFAULT 'DOWN',
        latencyMs INTEGER DEFAULT 0,
        lastCheckedAt TEXT DEFAULT '',
        healthScore REAL DEFAULT 0
    )
`);

const count = (
  db.prepare("SELECT COUNT(*) AS count FROM services").get() as {
    count: number;
  }
).count;

if (count === 0) {
  const insert = db.prepare(
    "INSERT INTO services (id, name, url) VALUES (?, ?, ?)",
  );
  insert.run(
    randomUUID(),
    "Hacker News",
    "https://hn.algolia.com/api/v1/search?query=ai",
  );
  insert.run(
    randomUUID(),
    "Open-Meteo",
    "https://api.open-meteo.com/v1/forecast?latitude=1.29&longitude=103.85&t_weather=true",
  );
  insert.run(
    randomUUID(),
    "GitHub",
    "https://api.github.com/repos/vercel/next.js",
  );
  insert.run(
    randomUUID(),
    "Countries",
    "https://restcountries.com/v3.1/name/singapore",
  );
}

export default db;
