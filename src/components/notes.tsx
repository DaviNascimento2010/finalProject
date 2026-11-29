import { Note } from "@/types/notes"
import { useRouter } from "expo-router"
import { StyleSheet, Text, TouchableOpacity, TouchableOpacityProps, View } from "react-native"

type NoteProps = Note & Omit<TouchableOpacityProps, "id">

export function NoteCard({ id, title, ...touchableProps }: NoteProps) {
  const route = useRouter()
  return (
    <TouchableOpacity {...touchableProps} onPress={() => route.push({ pathname: "/[id]", params: {id: id.toString()}})}>
        <View style={styles.container}>
          <Text style={styles.title}>
            {title}
          </Text>
        </View>
    </TouchableOpacity>
    
    
  )
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 48,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 46,
    borderBottomWidth: 0.7,
    borderColor: "#4a4a4a"
  },
  title: {
    fontSize: 24,
    fontWeight: "medium",
    color: "#d6d6d6",
  }
})
