import { Note } from "@/types/notes";
import { SQLiteDatabase } from "expo-sqlite";

// Query for the notes
export async function getNotes(db: SQLiteDatabase) {
  return await db.getAllAsync<Note>("SELECT * FROM notes");
}
