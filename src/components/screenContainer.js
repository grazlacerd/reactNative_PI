// screencontainer é um componente de moldura para a tela não quebrar

import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from "react-native"
import { cores } from "../const/colors.js"

export default function ScreenContainer({ children, centered = false }) {
    return (

        //infos que estavam no app.js
        <KeyboardAvoidingView
            style={estilos.tela}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
            <ScrollView
                contentContainerStyle={[estilos.conteudo, centered && estilos.centralizado]}
                keyboardShouldPersistTaps="handled"
            >
                {children}
            </ScrollView>
        </KeyboardAvoidingView>
    )
}

const estilos = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: cores.fundo,
    },
    conteudo: {
        flexGrow: 1,
        padding: 20,
        paddingTop: 56,
        paddingBottom: 40,
    },
    centralizado: {
        justifyContent: 'center',
    },
})
