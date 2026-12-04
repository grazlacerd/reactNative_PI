//_ significa que é um molde onde contem todas as rotas

import { Stack } from "expo-router"
import { StatusBar } from "react-native"
import { colors } from "../constants/colors"

//molde de navegação
export default function RootLayout(){
    return(
        <>
        <StatusBar style='light'/>
        <Stack
        screenOptions={{
            headerShown: false,
            contentStyle: {backgroundColor: colors.background}
        }}
        />
        </>
    )
}