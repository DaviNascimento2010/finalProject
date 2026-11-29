import { useLocalSearchParams } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useInsertionEffect, useState } from "react";
import { Text } from "react-native";

export default function NotePage() {
  const {id} = useLocalSearchParams()
  const db = useSQLiteContext()

  type Note = {
    id: number;
    title: string;
    content: string;
    created_at: string;
    updated_at: string;
  };

  useInsertionEffect(() => {
    getNote()
  }, [])

  const [note, setNote] = useState<Note | null>(null)
  async function getNote() {
    const result = await db.getFirstAsync<Note>("SELECT * FROM notes WHERE id = ?", Number(id))
    setNote(result)
  }

  return <Text style={{fontSize: 64, fontWeight: "900", alignSelf: "center", paddingVertical: 100}}> 
  {note?.title} </Text>
}