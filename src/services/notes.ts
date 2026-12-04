import { Note } from "@/types/notes";
import { SQLiteDatabase } from "expo-sqlite";

// Query for the notes
export async function getNotes(db: SQLiteDatabase) {
  return await db.getAllAsync<Note>("SELECT * FROM notes");
}

// Query for a single note
export async function getNote(db: SQLiteDatabase, id: Note["id"]) {
  return await db.getFirstAsync<Note>("SELECT * FROM notes WHERE id = ?", Number(id))
}

// Add notes
export async function addNote(db:SQLiteDatabase, title: string) {
  await db.runAsync(
    "INSERT INTO notes (title) VALUES (?)", title
  )
}

// Delete notes
export async function deleteNote(db: SQLiteDatabase, id: number) {
      await db.runAsync("DELETE FROM notes WHERE id = ?", id)
}

// Search notes by title
export async function suggestNotes(db: SQLiteDatabase, query: string) {
  return await db.getAllAsync<Note>("SELECT * FROM notes WHERE title LIKE ? LIMIT 3", `%${query}%`)
}
