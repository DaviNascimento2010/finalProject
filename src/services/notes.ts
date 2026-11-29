import { Note } from "@/types/notes";
import { SQLiteDatabase } from "expo-sqlite";

// Query for the notes
export async function getNotes(db: SQLiteDatabase) {
  return await db.getAllAsync<Note>("SELECT * FROM notes");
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
