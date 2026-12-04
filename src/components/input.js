import { useState } from "react"
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native"
import { cores } from "../const/colors.js"

export default function Input({ label, ehSenha = false, tamanhoPlaceholder = 15, ...outrasProps }) {
    const [mostrarSenha, setMostrarSenha] = useState(false)

    return (
        <View style={estilos.container}>
            <Text style={estilos.label}>{label}</Text>
            
            <View style={estilos.caixaCampo}>
                <TextInput
                    style={[estilos.campo, { fontSize: tamanhoPlaceholder }]}
                    placeholderTextColor={cores.textoSecundario}
                    accessibilityLabel={label}
                    secureTextEntry={ehSenha && !mostrarSenha}
                    {...outrasProps}
                />

                {ehSenha && (
                    <Pressable 
                        onPress={() => setMostrarSenha(!mostrarSenha)} 
                        style={estilos.botaoDireita}
                    >
                        <Text style={estilos.textoAlternar}>
                            {mostrarSenha ? "Ocultar" : "Mostrar"}
                        </Text>
                    </Pressable>
                )}
            </View>
        </View>
    )
}

const estilos = StyleSheet.create({
    container: {
        marginBottom: 18,
    },
    legenda: {
        color: cores.legenda,
        fontSize: 13,
        fontFamily: 'serif',
        marginBottom: 8,
    },
    caixaCampo: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: cores.fundoCampo,
        borderWidth: 1,
        borderColor: cores.borda,
        borderRadius: 16,
        paddingHorizontal: 16,
    },
    campo: {
        flex: 1,
        color: cores.textoEscuro,
        fontFamily: 'serif',
        paddingVertical: 14,
    },
    botaoDireita: {
        paddingLeft: 10,
        paddingVertical: 8,
    },
    textoAlternar: {
        color: cores.titulo,
        fontSize: 13,
        fontFamily: 'serif',
    },
})
