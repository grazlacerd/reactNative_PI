import { View, StyleSheet, Text, Alert } from "react-native";
import Button from "../components/button";
import Input from "../components/input";
import { colors } from "../constants/colors";
import { useState } from "react";
import ScreenContainer from "../components/screenContainer.js"
import {useRouter} from "expo-router"

export default function CadastroScreen({}) {
    const router = useRouter()
    const [nome, setNome] = useState('')
    const [email, setEmail] = useState('')
    const [senha, setSenha] = useState('')
    const [confirmarSenha, setConfirmarSenha] = useState('')

    function handleCadastro() {
        //todos os campos são obrigatorios
        if (!nome.trim() || !email.trim || !senha.trim || !confirmarSenha.trim) {
            Alert.alert("Atenção", "Preencha todos os campos")
            return
        }

        //senha =+ 6 caracteres
        if (senha.length < 6) {
            Alert.alert("Atenção", "A senha precisa ter no minimo 6 caracteres")
            return
        }

        //as duas senhas são iguais
        if (senha !== confirmarSenha) {
            Alert.alert("Atenção", "As senhas não são iguais")
            return
        }

        Alert.alert("Conta criada!", `Bem vindo(a), ${nome}!`, { text: "OK", onPress: () => router.replace('/login') },)
    }

    return (
        <ScreenContainer>
            <Text style={styles.title}>Criar conta</Text>
            <Text style={styles.subtitle}>Preencha seus dados para se cadastrar</Text>

            <View style={styles.card}>
                <Input
                    label="Nome completo"
                    value={nome}
                    onChangeText={setNome}
                    placeholder="Seu nome"
                    autoComplete="name"
                />
                <Input
                    label="E-mail"
                    value={email}
                    onChangeText={setEmail}
                    placeholder="seuemail@gmail.com"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoComplete="email"
                />
                <Input
                    label="Senha"
                    value={senha}
                    onChangeText={setSenha}
                    placeholder="Mínimo de 6 caracteres"
                    secureTextEntry
                />
                <Input
                    label="Confirmar senha"
                    value={confirmarSenha}
                    onChangeText={setConfirmarSenha}
                    placeholder="Digite a senha novamente"
                    secureTextEntry
                />

                <Button title="Cadastrar" onPress={handleCadastro}/>
            </View>

            <Button
                title="Já tem uma conta? Entrar"
                variant="link"
                onPress={() => router.replace('/login')}
            />
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({
    title: {
        color: colors.text,
        fontSize: 30,
        fontWeight: 'bold',
    },
    subtitle: {
        color: colors.textSecondary,
        fontSize: 15,
        marginTop: 4,
        marginBottom: 24,
    },
    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 12,
        padding: 16,
    },
});