import { useLocalSearchParams } from "expo-router";
import { Text } from "react-native";

export default function NotePage() {
  const {id} = useLocalSearchParams();
  return <Text>Página {id} </Text>
}