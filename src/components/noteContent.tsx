import { useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

type NoteContentProps = {
  content: string | undefined
  onSave: (content: string) => Promise<void>
}

export default function NoteContent({content, onSave}: NoteContentProps) {
  const [text, setText] = useState(content ?? "");
  const firstRender = useRef(true)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    const timeout = setTimeout(() => {
      onSave(text);
    }, 1000)

    return () => clearTimeout(timeout)
  }, [text, onSave])

  return (
    <View style={styles.sheet}>
      <TextInput
      style={styles.input}
      multiline
      textAlignVertical="top"
      value={text}
      onChangeText={setText}
      selectTextOnFocus={false}
      textBreakStrategy="simple"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  sheet: {
    marginHorizontal: 32,
    backgroundColor: "#f3f3f3e1",
    borderRadius: 16,
    height: "80%",
    padding: 28
  },
  input: {
    flex: 1,
    width: "100%",
    textAlignVertical: "top",
  }
})