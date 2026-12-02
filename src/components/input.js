import { useState } from "react"
import { View, Text, TextInput, StyleSheet, Pressable } from "react-native"
import { cores } from "../const/colors.js"

export default function Input({ legenda, ehSenha = false, ...outrasProps }) {
    const [mostrarSenha, setMostrarSenha] = useState(false)

    return (
        <View style={estilos.container}>
            <Text style={estilos.legenda}>{legenda}</Text>
            
            <View style={estilos.caixaCampo}>
                <TextInput
                    style={estilos.campo}
                    placeholderTextColor={cores.textoSecundario}
                    accessibilityLabel={legenda}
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
        marginBottom: 20,
    },
    legenda: {
        color: cores.legenda,
        fontSize: 15,
        fontWeight: '600',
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
        fontSize: 16,
        paddingVertical: 15,
    },
    botaoDireita: {
        paddingLeft: 10,
        paddingVertical: 8,
    },
    textoAlternar: {
        color: cores.titulo,
        fontSize: 13,
        fontWeight: '600',
    },
})