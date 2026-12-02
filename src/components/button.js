import { Pressable, Text } from "react-native";
import { colors } from "../constants/colors.js";
import { StyleSheet } from "react-native";

export default function Button() {
    
    return (
        //pressable = botão
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={title}
            >
            <Text >{title}</Text>
        </Pressable>
    )
}
