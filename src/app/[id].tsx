import NoteContent from "@/components/noteContent";
import { getNote } from "@/services/notes";
import { commonStyles } from "@/styles/commonStyles";
import { Note } from "@/types/notes";
import { useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function NotePage() {
  const {id} = useLocalSearchParams()
  const db = useSQLiteContext()

  const [note, setNote] = useState<Note | null>(null)
  async function loadNote() {
    const result = await getNote(db, Number(id))
    setNote(result)
  }

  useEffect(() => {
    loadNote()
  }, [])

  const handleSave = useCallback(async (content: string) => {
    try {
      await db.runAsync("UPDATE notes SET content = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?", [content, Number(id)])
      loadNote()
    } catch (error) {
      console.error("Erro ao atualizar nota:", error);
      throw(error);
    }
  }, [db, id])

  return (
        <View style={commonStyles.container}>
          <View style={styles.header}>
            <Text style={styles.title}>{note?.title}</Text>
          </View>
          <View>
            {note !== null && <NoteContent content={note.content} onSave={handleSave}
              />}
          </View>
        </View>
      )
}

const styles = StyleSheet.create({
  header: {
    justifyContent: "center",
    alignItems: "center",
    padding: 70,
  },
  title: {
    color: "#afafaf",
    fontSize: 58,
    fontWeight: 600,
  }
})