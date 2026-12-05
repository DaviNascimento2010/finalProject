import { commonStyles } from "@/styles/commonStyles";
import { Note } from "@/types/notes";
import { StyleSheet, Text, View, Platform, Pressable } from "react-native";

type SuggestionsProps = {
  array: Note[] | undefined
  onSelect: (title: Note["title"]) => void
}

export default function Suggestions({ array, onSelect }: SuggestionsProps) {
  return (
    <View style={styles.container}>
        {array?.map((note) => (
        <View key={note.id}>
          <Pressable
          style={ styles.suggestion}
          onPress={() => {
            onSelect(note.title)
          }}>
            <Text style={styles.suggestionText}>{note.title}</Text>
          </Pressable>

          <View style={commonStyles.divider} />
        </View>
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
    padding: 8,
  },
  suggestionText: {
    color: "#FFFFFF",
    fontSize: 16,
  }
})
