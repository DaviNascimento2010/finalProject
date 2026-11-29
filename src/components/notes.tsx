import { StyleSheet, Text, View } from "react-native"

type NoteProps = {
  title: string
}

export function Note(props: NoteProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {props.title}
      </Text>
    </View>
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
