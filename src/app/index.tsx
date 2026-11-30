import { NoteCard } from "@/components/noteCard"
import { Popup } from "@/components/popup";
import { addNote, deleteNote, getNotes } from "@/services/notes";
import { commonStyles } from "@/styles/commonStyles";
import { Note } from "@/types/notes";
import { useSQLiteContext } from "expo-sqlite"
import { SymbolView } from "expo-symbols";
import { useInsertionEffect, useState } from "react";
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

export default function Index() {
    // Gets the database
    const db = useSQLiteContext();

    // Query for the notes's titles
    const [notes, setNotes] = useState<Note[]>([])
    const loadNotes = async () => {
      const result = await getNotes(db)
      setNotes(result)
    }

    // Loads when page loaded
    useInsertionEffect(() => {
      loadNotes()
    }, [])
    
    // Gets the added note's name
    const [visibleAdd, setVisibleAdd] = useState(false);
    const [title, setTitle] = useState("");

    // Adds the notes
    const handleAddNote = async (title: string) => {
      await addNote(db, title)
      await loadNotes()
    }

    // Removes notes
    const [visibleDel, setVisibleDel] = useState(false);
    const handleDeleteNote = async (id: number) => {
      await deleteNote(db, id)
      await loadNotes()
    }
    

    return (
    <View style={commonStyles.container}>
      <View style={{flex: 2}}>

      </View>
      <View style={styles.filesContainer}>
        <View style={styles.actionsBar}>
          <TouchableOpacity onPress={() => setVisibleAdd(true)} >
            <SymbolView name={{android: "add", ios: "plus", web: "add"}} tintColor={"#afafaf"} size={32}/>
          </TouchableOpacity>
          <Popup visible={visibleAdd} onRequestClose={() => setVisibleAdd(false)}>
            <>
              <TextInput style={styles.titleInput} placeholder="Título da nota" placeholderTextColor={"#afafaf"} onChangeText={setTitle} />
              <View style={{ flexDirection: "row", gap: 12 }}>
                  <TouchableOpacity onPress={() => {
                  handleAddNote(title)
                  setVisibleAdd(false)
                  }}
                >
                  <Text style={{color: "white"}}>Adicionar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setVisibleAdd(false)}>
                  <Text style={{color: "white"}}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </>
          </Popup>
        </View>
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            if (item.title != "") {
              return <View>
                <NoteCard {...item} activeOpacity={0.7} onLongPress={() => setVisibleDel(true)}/>
                  <Popup visible={visibleDel} onRequestClose={() => setVisibleDel(false)}>
                    <View style={{ flexDirection: "row", gap: 12 }}>
                      <TouchableOpacity onPress={() => {
                        handleDeleteNote(item.id)
                        setVisibleDel(false)
                        }}
                      >
                        <Text style={{color: "white"}}>Remover</Text>
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => setVisibleDel(false)}>
                        <Text style={{color: "white"}}>Cancelar</Text>
                      </TouchableOpacity>
                    </View>
                  </Popup>
                </View>
            }
          }
        }
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create(
  {
    actionsBar: {
      width: "100%",
      height: 32,
      justifyContent: "center",
      alignItems: "flex-end",
      paddingRight: 64 ,
      borderBottomWidth: 0.7,
      borderColor: "#4a4a4a"
    },
    filesContainer: {
      flex: 3,
      backgroundColor: "#212121",
    },
    titleInput: {
      width: "80%",
      backgroundColor: "#535353",
      borderWidth: 1,
      borderColor: "#1e1e1e",
      borderRadius: 8,
      padding: 12,
    }
  }
)
