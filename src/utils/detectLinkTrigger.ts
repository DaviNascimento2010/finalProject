import { suggestNotes } from "@/services/notes";
import { SQLiteDatabase } from 'expo-sqlite';


export async function detectLinkTrigger(db: SQLiteDatabase, text: string, cursorPosition: number) {
  // Look for the two last characters before the cursor
  const beforeCursor = text.slice(0, cursorPosition)

  const lastOpen = beforeCursor.lastIndexOf("[[")
  const lastClose = beforeCursor.lastIndexOf("]]")

  const isLink: boolean = lastOpen !== -1 && lastOpen > lastClose 

  if (isLink) {
    const linkText = text.slice(lastOpen + 2, cursorPosition)
    const data = await suggestNotes(db, linkText.trim())
    return data
  }
}
