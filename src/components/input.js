import { View, Text, TextInput, StyleSheet } from "react-native";

export default function Input({ label, ...rest }) {
    return (
        <View>
            <Text>{label}</Text>
            <TextInput
                accessibilityLabel={label}
                {...rest}
            />
        </View>
    )
}
