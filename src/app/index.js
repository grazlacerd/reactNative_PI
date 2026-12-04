//funciona como o app, aqui roda a tela de login e cadastro

import { View, Text, StyleSheet, Pressable, StatusBar } from "react-native"
import { useRouter } from "expo-router"
import { cores } from "../const/colors.js"

export default function WelcomeScreen() {
    const router = useRouter()

    return (
        <View style={estilos.tela}>
            <StatusBar barStyle="light-content" backgroundColor={cores.lilasFundo} />

            <View style={estilos.topoLilas} />

            <View style={estilos.areaBranca}>
                <View style={estilos.cabecalhoMarca}>
                    <Text style={estilos.nomeMarca}>D’lirios</Text>
                    <Text style={estilos.subtituloMarca}>Acervo de livros para vestibulares.</Text>
                </View>

                <Text style={estilos.saudacao}>Bem-vindo(a)</Text>

                <View style={estilos.grupoBotoes}>
                    <Pressable
                        onPress={() => router.push('/login')}
                        style={({ pressed }) => [estilos.botao, pressed && { opacity: 0.7 }]}
                    >
                        <Text style={estilos.textoBotao}>Entrar</Text>
                    </Pressable>

                    <Pressable
                        onPress={() => router.push('/cadastro')}
                        style={({ pressed }) => [estilos.botao, pressed && { opacity: 0.7 }]}
                    >
                        <Text style={estilos.textoBotao}>Cadastrar</Text>
                    </Pressable>
                </View>
            </View>
        </View>
    )
}

const estilos = StyleSheet.create({
    tela: {
        flex: 1,
        backgroundColor: cores.lilasFundo,
    },
    topoLilas: {
        height: '26%',
    },
    areaBranca: {
        flex: 1,
        backgroundColor: cores.fundoCartao,
        borderTopLeftRadius: 110,
        paddingHorizontal: 28,
        paddingTop: 56,
        paddingBottom: 60,
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    cabecalhoMarca: {
        alignItems: 'center',
    },
    nomeMarca: {
        color: cores.marca,
        fontSize: 27,
        fontFamily: 'serif',
    },
    subtituloMarca: {
        color: cores.subtituloMarca,
        fontSize: 11,
        fontFamily: 'serif',
        marginTop: 4,
    },
    saudacao: {
        color: cores.titulo,
        fontSize: 45,
        fontFamily: 'serif',
        textAlign: 'center',
    },
    grupoBotoes: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
        gap: 16,
    },
    botao: {
        flex: 1,
        backgroundColor: cores.primaria,
        borderRadius: 16,
        paddingVertical: 16,
        alignItems: 'center',
    },
    textoBotao: {
        color: cores.textoClaro,
        fontSize: 16,
        fontFamily: 'serif',
    },
})
