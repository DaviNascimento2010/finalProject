import { Note } from "@/components/notes"
import { useSQLiteContext } from "expo-sqlite"
import { useInsertionEffect, useState } from "react";
import { Alert, FlatList, Modal, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native"

export default function Index() {
    // Gets the database
    const db = useSQLiteContext();

    // Query for the notes's titles
    type Note = {
      id: number
      title: string
    }
    const [notes, setNotes] = useState<Note[]>([])

    useInsertionEffect(() => {
      getNotes()
    }, [])

    async function getNotes() {
      const result = await db.getAllAsync<Note>("SELECT id, title FROM notes");
      setNotes(result)
    }
    
    // Gets the added note's name
    const [visibleAdd, setVisibleAdd] = useState(false);
    const [title, setTitle] = useState("");

    // Adds the notes
    async function addNote(title: string) {
      await db.runAsync(
        "INSERT INTO notes (title) VALUES (?)", title
      )

      await getNotes()
    }

    // Remove notes
    const [visibleDel, setVisibleDel] = useState(false);
    const deleteNote = async (id: number) => {
      console.log(await db.getFirstAsync("SELECT * FROM notes WHERE id = ?", id))
      await db.runAsync("DELETE FROM notes WHERE id = ?", id)
      console.log(await db.getFirstAsync("SELECT * FROM notes WHERE id = ?", id))
      await getNotes()
    }
    

    return (
    <View style={styles.container}>
      <View style={{flex: 2}}>

      </View>
      <View style={styles.filesContainer}>
        <View style={styles.actionsBar}>
          <TouchableOpacity onPress={() => setVisibleAdd(true)} >
            <Text style={{ color: "#afafaf", fontSize: 24 }}>+</Text>
          </TouchableOpacity>
          <Modal
            animationType="fade"
            visible={visibleAdd}
            onRequestClose={() => setVisibleAdd(false)}
            transparent={true}
          >
            <View style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "#0000006c"
              }}
            >
              <View style={{
                width: "85%",
                backgroundColor: "#181818",
                padding: 24,
                borderRadius: 16,
                gap: 16}}>
                <TextInput style={styles.titleInput} placeholder="Título da nota" onChangeText={setTitle} />
                <TouchableOpacity onPress={() => {
                  addNote(title)
                  setVisibleAdd(false)
                }}>
                  <Text style={{color: "white"}}>Adicionar</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setVisibleAdd(false)}>
                  <Text style={{color: "white"}}>Cancelar</Text>
                </TouchableOpacity>
              </View>
            </View>
          </Modal>
        </View>
        <FlatList
          data={notes}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => {
            if (item.title != "") {
              return <View>
                <Note title={item.title} id={item.id} onLongPress={() => setVisibleDel(true)}/>
                  <Modal
                  animationType="fade"
                  visible={visibleDel}
                  onRequestClose={() => setVisibleDel(false)}
                  transparent={true}
                  >
                    <View style={{
                      flex: 1,
                      justifyContent: "center",
                      alignItems: "center",
                      backgroundColor: "#00000008"
                      }}
                    >
                      <View style={{
                        width: "85%",
                        backgroundColor: "#181818",
                        padding: 24,
                        borderRadius: 16,
                        gap: 16}}>
                        <TouchableOpacity onPress={() => {
                          deleteNote(item.id)
                          setVisibleDel(false)
                        }}
                        >
                          <Text style={{color: "white"}}>Remover</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  </Modal>
              </View>
            }
          
          }
        }
        />
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#181818",
  },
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
  }
})
