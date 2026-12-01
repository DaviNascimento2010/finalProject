import { detectLinkTrigger } from "@/utils/detectLinkTrigger";
import { useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";

type NoteContentProps = {
  content: string | undefined
  onSave: (content: string) => Promise<void>
}

export default function NoteContent({content, onSave}: NoteContentProps) {
  const db = useSQLiteContext()

  const [text, setText] = useState(content ?? "");
  const textRef = useRef(content ?? "");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const savedTextRef = useRef(content ?? "");

  const firstRender = useRef(true)

  const saveText = useCallback(async () => {
    const currentText = textRef.current;
    if (currentText === savedTextRef.current) return;

    try {
      await onSave(currentText);
      savedTextRef.current = currentText;
    } catch (error) {
      throw (error)
    }
  }, [onSave]);

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }

    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      void saveText();
    }, 1000);

    return () => clearTimeout(timeoutRef.current)
  }, [text, saveText]);

  useFocusEffect(
    useCallback(() => {
      return () => {
        if (timeoutRef.current) {
          clearTimeout(timeoutRef.current);
          timeoutRef.current = null;
        }

        void saveText();
      };
    }, [saveText])
  );

  return (
    <View style={styles.sheet}>
      <TextInput
      style={styles.input}
      multiline
      textAlignVertical="top"
      value={text}
      onChangeText={(value) => {setText(value); textRef.current = value}}
      selectTextOnFocus={false}
      textBreakStrategy="simple"
      onSelectionChange={(e) => {
        const { start } = e.nativeEvent.selection
        detectLinkTrigger(db, textRef.current, start)
      }}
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