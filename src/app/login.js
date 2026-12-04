import { useState } from "react"
import { Text, StyleSheet, View, Alert } from "react-native"
import { useRouter } from "expo-router"
import Input from "../components/input.js"
import Button from "../components/button.js"
import ScreenContainer from "../components/screenContainer.js"
import { cores } from "../const/colors.js"

export default function LoginScreen() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    function handleLogin() {
        //se algum dos dados não forem preenchidos, aciona o alert
        if (!email.trim() || !senha.trim()) {
            Alert.alert('Atenção', 'Preencha o e-mail e a senha')
            return
        }
        Alert.alert('Bem-vindo!', `Login feito com ${email}`)
    }

    function handleForgotPassword() {
        //alert decorativo de recuperação de senha
        Alert.alert('Recuperação de senha', 'Enviaremos um link para o seu e-mail.')
    }

    return (
        <ScreenContainer centered>
            <View style={estilos.cabecalho}>
                <Text style={estilos.titulo}>Que bom ter você{'\n'}de volta.</Text>
                <Text style={estilos.subtitulo}>Entre na sua conta e continue de onde parou</Text>
            </View>

            <View style={estilos.formulario}>
                <Input
                    label="E-mail"
                    placeholder="Seu e-mail"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address" //só recebe email com @
                    autoCapitalize="none"
                />

                <Input
                    label="Senha"
                    placeholder="Sua senha"
                    ehSenha={true}
                    value={senha}
                    onChangeText={setSenha}
                />

                <Button
                    title="Esqueci minha senha"
                    variante="linkDireita"
                    onPress={handleForgotPassword}
                />

                <Button
                    title="Entrar"
                    mostrarSeta={true}
                    onPress={handleLogin}
                />
            </View>

            <View style={estilos.rodape}>
                <Text style={estilos.textoRodape}>Ainda não tem uma conta?</Text>
                <Button
                    title="Criar conta"
                    variante="link"
                    onPress={() => router.replace('/cadastro')}
                />
            </View>
        </ScreenContainer>
    )
}

const estilos = StyleSheet.create({
    cabecalho: {
        alignItems: 'center',
        marginBottom: 28,
    },
    titulo: {
        color: cores.titulo,
        fontSize: 32,
        fontFamily: 'serif',
        textAlign: 'center',
        lineHeight: 38,
        fontWeight: "bold",
    },
    subtitulo: {
        color: cores.textoSecundario,
        fontSize: 13,
        fontFamily: 'serif',
        textAlign: 'center',
        marginTop: 10,
    },
    formulario: {
        width: '100%',
        marginBottom: 32,
    },
    rodape: {
        alignItems: 'center',
    },
    textoRodape: {
        color: cores.textoSecundario,
        fontSize: 14,
        fontFamily: 'serif',
        marginBottom: 4,
    },
})
