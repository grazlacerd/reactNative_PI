import Input from "../components/input.js";
import Button from "../components/button.js";
import { colors } from "../constants/colors.js";
import { useState } from "react";
import { Text, StyleSheet, View, Alert } from "react-native";
import {useRouter} from "expo-router"
import ScreenContainer from "../components/screenContainer.js"

export default function LoginScreen() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')

    function handleLogin() {
        if (!email.trim() || !senha) {

            Alert.alert('Atenção', 'Preencha o email e a senha')
            return
        }
        Alert.alert('Bem vindo!', `Login feito com ${email}`, { text: "OK", onPress: onGoToLogin })
    }

    return (
        <ScreenContainer>
            <Text style={styles.title}>Entrar</Text>
            <View style={styles.card}>
                <Input
                    label='E-mail'
                    value={email}
                    onChangeText={setEmail}
                    keyboardType='email-address' //só recebe email com @
                    autoCapitalize='none' //sempre inicia com minuscula
                />
                <Input
                    label='Senha'
                    value={senha}
                    onChangeText={setSenha}
                    secureTextEntry
                />
                <Button
                    title='Entrar'
                    onPress={handleLogin}
                />
            </View>
            <Button
                title="Não tem conta? Cadastra-se"
                variant="link"
                onPress={() => router.replace('/cadastro')}
            />
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({
    title: { color: colors.text, fontSize: 30, fontWeight: 'bold', marginBottom: 24 },
    card: { backgroundColor: colors.cardBackground, borderRadius: 12, padding: 16 },
})