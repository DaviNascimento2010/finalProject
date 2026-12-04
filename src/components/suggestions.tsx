import { commonStyles } from "@/styles/commonStyles";
import { Note } from "@/types/notes";
import { StyleSheet, Text, View, Platform } from "react-native";

export default function Suggestions({ array }: { array: Note[] | undefined}) {
  return (
    <View style={styles.container}>
        {array?.map((note) => (
        <>
          <Text key={note.id} style={styles.suggestion}>{note.title}</Text>
          <View style={commonStyles.divider} />
        </>
      ))}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#4e4e4e",
    borderRadius: 8,
    margin: 8,
    padding: 8,
  },
  suggestion: {
    color: "#FFFFFF",
    fontSize: 16,
    padding: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#FFFFFF"
  }
})
