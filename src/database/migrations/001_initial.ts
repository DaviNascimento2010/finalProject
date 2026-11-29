import type { SQLiteDatabase } from "expo-sqlite";

  
export async function migration001(db: SQLiteDatabase) {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTs notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL DEFAULT "",
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS note_links (
      parent_note INTEGER NOT NULL,
      child_note INTEGER NOT NULL,

      PRIMARY KEY (parent_note, child_note),

      FOREIGN KEY (parent_note) REFERENCES notes(id) ON DELETE CASCADE,
      FOREIGN KEY (child_note) REFERENCES notes(id) ON DELETE CASCADE,

      CHECK (parent_note != child_note)
    );
  `)
}