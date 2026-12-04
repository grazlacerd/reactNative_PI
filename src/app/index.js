import { colors } from "../constants/colors"
import Button from "../components/button.js"
import { View, Text, StyleSheet, Image } from "react-native"
import { useRouter } from "expo-router"
import ScreenContainer from "../components/screenContainer.js"

//tela de boas vindas
// rota '/'
export default function WelcomeScreen(){
    const router = useRouter()

    return(
        <ScreenContainer centered>
        <View style={styles.hero}>
            <Image
            source={require('../../assets/images/house-solid.png')}
            style={styles.logo}
            accessibilityLabel="Logo do app"
            />
            <Text style={styles.title}>Bem-vindo(a)!</Text>
            <Text style={styles.subtitle}>Crie sua conta ou entre para acessar o app</Text>

            {/* encaminhando o user para a tela de cadastro */}
            <Button
            title="Começar"
            onPress={() => router.push('/cadastro')}
            />
            {/* encaminhando o user para a tela de login */}
            <Button
            title="Já tem uma conta? Entrar"
            variant="link"
            onPress={() => router.push('/login')}
            />
        </View>
        </ScreenContainer>
    )
}

const styles = StyleSheet.create({
  hero: {
    alignItems:'center',

  },
  title: {
    color: colors.text,
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 32,
  },
  logo: {
    width: 160,
    height: 160,
    marginBottom: 28
  }
})
 