import Database from "better-sqlite3";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const globalForContactDb = globalThis as typeof globalThis & {
  contactDatabase?: InstanceType<typeof Database>;
};

function getDatabase() {
  if (globalForContactDb.contactDatabase) {
    return globalForContactDb.contactDatabase;
  }

  const databasePath = resolve(
    process.env.DATABASE_PATH ?? "data/contact-messages.sqlite",
  );
  mkdirSync(dirname(databasePath), { recursive: true });

  const database = new Database(databasePath);
  database.pragma("journal_mode = WAL");
  database.exec(`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
    )
  `);

  globalForContactDb.contactDatabase = database;
  return database;
}

export type ContactMessage = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export function saveContactMessage(contact: ContactMessage) {
  return getDatabase()
    .prepare(
      `INSERT INTO contact_messages (name, email, subject, message)
       VALUES (@name, @email, @subject, @message)`,
    )
    .run(contact);
}
