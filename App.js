import { useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, StatusBar, StyleSheet } from 'react-native'
import LoginScreen from './src/screens/loginScreen.js'
import CadastroScreen from './src/screens/cadastroScreen.js'
import { cores } from './src/const/colors.js'

export default function App() {
  const [tela, setTela] = useState("login")

  return (
    <KeyboardAvoidingView
      style={estilos.tela}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="dark-content" backgroundColor={cores.fundo} />
      <ScrollView contentContainerStyle={estilos.conteudo} keyboardShouldPersistTaps="handled">
        {tela === "login" ? (
          <LoginScreen onGoToCadastro={() => setTela('cadastro')} />
        ) : (
          <CadastroScreen onGoToLogin={() => setTela('login')} />
        )}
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
    paddingHorizontal: 20,
    paddingTop: 56,
    paddingBottom: 36,
  },
})