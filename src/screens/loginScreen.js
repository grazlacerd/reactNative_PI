import { Text, StyleSheet, View, Alert } from "react-native";
import Input from "../components/input";
import Button from "../components/button";

export default function LoginScreen(){
    return (
        <View>

            <View>
            <Text>Que bom ter você de volta.</Text>
            <Text>Entre na sua conta e continue de onde parou</Text>
            </View>

            <View>
                <Input
                label="Seu e-mail"
                value={}
                onChangeText={}
                keyboardType="email-address"
                autoCapitalize="none"
                />

                <Input
                    label='sua senha'
                    value={}
                    onChangeText={}
                    secureTextEntry
                />
                <Text>Esqueci minha senha</Text>
            </View>
            <Button
                    title='Entrar'
                    onPress={}
                />
                <Button
                title="Não tem conta? Criar conta"
                onPress={onGoToCadastro}
            />
        </View>
    )
}