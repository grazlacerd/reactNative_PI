import { useState } from "react"
import { Text, StyleSheet, View, Alert } from "react-native"
import Input from "../components/input.js"
import Button from "../components/button.js"
import { cores } from "../const/colors.js"

export default function LoginScreen({ onGoToCadastro }) {
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    function handleLogin() {
        if (!email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha o e-mail e a senha')
            return
        }
        Alert.alert('Bem-vindo!', `Login feito com ${email}`)
    }

    function handleForgotPassword() {
        Alert.alert('Recuperação de senha', 'Enviaremos um link para o seu e-mail.')
    }

    return (
        <View style={estilos.container}>
            <View style={estilos.cabecalho}>
                <Text style={estilos.titulo}>Que bom ter você{'\n'}de volta.</Text>
                <Text style={estilos.subtitulo}>Entre na sua conta e continue de onde parou</Text>
            </View>

            <View style={estilos.formulario}>
                <Input
                    legenda="E-mail"
                    placeholder="Seu e-mail"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                <Input
                    legenda="Senha"
                    placeholder="Sua senha"
                    ehSenha={true}
                    value={senha}
                    onChangeText={setSenha}
                />

                <Button
                    texto="Esqueci minha senha"
                    variante="linkDireita"
                    onPress={handleForgotPassword}
                />

                <Button
                    texto="Entrar"
                    mostrarSeta={true}
                    onPress={handleLogin}
                />
            </View>

            <View style={estilos.rodape}>
                <Text style={estilos.textoRodape}>Ainda não tem uma conta?</Text>
                <Button
                    texto="Criar conta"
                    variante="link"
                    onPress={onGoToCadastro}
                />
            </View>
        </View>
    )
}

const estilos = StyleSheet.create({
    container: {
        width: '100%',
        justifyContent: 'space-between',
        marginTop: 150,
    },
    cabecalho: {
        alignItems: 'center',
    },
    titulo: {
        color: cores.titulo,
        fontSize: 34,
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: 40,
    },
    subtitulo: {
        color: cores.textoSecundario,
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
    },
    formulario: {
        width: '100%',
        marginVertical: 24,
    },
    rodape: {
        alignItems: 'center',
        paddingBottom: 8,
    },
    textoRodape: {
        color: cores.textoSecundario,
        fontSize: 15,
        marginBottom: 4,
    },
})