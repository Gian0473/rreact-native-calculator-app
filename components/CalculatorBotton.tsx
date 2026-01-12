import { Colors } from "@/constants/theme";
import { globalStyles } from "@/styles/global-styles";
import { Pressable, Text } from "react-native";

// Importar Haptics para la retroalimentación táctil
import * as Haptics from 'expo-haptics';

interface Props {
 label: string;
 color?: string;
 blackText?: boolean;
 onPress?: () => void;
 doubleSize?: boolean;
}

const calculatorBotton = ({ label, color = Colors.darkGray, blackText = false, onPress, doubleSize = false }: Props) => {

 return (
  <Pressable style={({ pressed }) => ({
   ...globalStyles.button,
   backgroundColor: color,
   opacity: pressed ? 0.8 : 1,
   width: doubleSize ? 180 : 80,
  })}
   onPress={() => {
    // Proporcionar retroalimentación táctil al presionar el botón
    Haptics.selectionAsync();
    onPress?.();
   }}

  >
   <Text style={{
    ...globalStyles.buttonText,
    color: blackText ? 'black' : 'white'
   }}

   >{label}</Text>
  </Pressable >
 )
}

export default calculatorBotton;