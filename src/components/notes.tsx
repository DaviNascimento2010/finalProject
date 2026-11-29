import { Link } from "expo-router"
import { StyleSheet, Text, View } from "react-native"

type NoteProps = {
  title: string
  id: number
}

export function Note(props: NoteProps,) {
  return (
    <Link href={{pathname: "/[id]", params: {id: props.id} }} >
      <View style={styles.container}>
        <Text style={styles.title}>
          {props.title}
        </Text>
      </View>
    </Link>
    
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
