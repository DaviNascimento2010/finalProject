import { initializeDatabase } from "@/database";
import { Stack } from "expo-router";
import { SQLiteProvider } from "expo-sqlite"

export default function layout() {
  return (
    <SQLiteProvider databaseName="database.db" onInit={initializeDatabase}>
      <Stack screenOptions={{ headerShown: false }}/>
    </SQLiteProvider>
)
}