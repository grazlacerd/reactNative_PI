//gereciador de navegação 
import { Stack } from "expo-router"
import { cores } from "../const/colors.js"

export default function RootLayout() {
    return (
        //permite que você saia da tela inicial (index.js), vá para o login.js ou cadastro.js usando router.push() e consiga voltar para a tela anterior
        <Stack
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: cores.fundo }
            }}
        />
    )
}

//headerShown: false serve para tirar a barra branca com o nome do arquivo
