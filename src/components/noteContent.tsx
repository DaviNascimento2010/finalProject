import type { Note } from "@/types/notes";
import { detectLinkTrigger } from "@/utils/detectLinkTrigger";
import { useFocusEffect } from "expo-router";
import { useSQLiteContext } from "expo-sqlite";
import { useCallback, useEffect, useRef, useState } from "react";
import { StyleSheet, TextInput, View } from "react-native";
import Suggestions from "./suggestions";

type NoteEditorProps = {
  content: string | undefined
  onSave: (content: string) => Promise<void>
}

export default function NoteEditor({content, onSave}: NoteEditorProps) {
  const db = useSQLiteContext()

  const [text, setText] = useState(content ?? "");
  const [data, setData] = useState<Note[] | undefined>(undefined)

  const textRef = useRef(content ?? "");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const savedTextRef = useRef(content ?? "");
  const selectionRequestRef = useRef(0)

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

  const handleSelectionChange = async (e: any) => {
    const requestId = ++selectionRequestRef.current
    const { start } = e.nativeEvent.selection
    const result = await detectLinkTrigger(db, textRef.current, start)
    if (requestId === selectionRequestRef.current) {
      setData(result)
    }
  }

  const handleSuggestionSelect = async (title: Note["title"]) => {
    const lastOpen = text.lastIndexOf("[[")
    const lastClose = text.lastIndexOf("]]")

    if (lastClose > lastOpen ) {
      setText(text.slice(0, lastOpen + 2) + title + text.slice(lastClose))
    }
    else {
      setText(text.slice(0, lastOpen + 2) + title + ']]')
    }
  }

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
      onSelectionChange={handleSelectionChange}
      />
      <View style={{position: "absolute", bottom: 0, left: 0, right: 0, height: "70%"}}>
        {data !== undefined && <Suggestions array={data} onSelect={handleSuggestionSelect}/>}
      </View>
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