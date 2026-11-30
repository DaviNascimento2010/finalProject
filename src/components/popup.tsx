import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { Modal, ModalProps } from "react-native"

type PopupProps = Pick<ModalProps, "onRequestClose"| "visible" >

export function Popup({ onRequestClose, visible, children}: ModalProps) {
  if (!visible) {
    return null
  }
  return (
    <Modal
      animationType="fade"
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
          {children}
        </View>
      </View>
    </Modal>
  )
}