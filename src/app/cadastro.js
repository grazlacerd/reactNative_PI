import { useState } from "react"
import { View, StyleSheet, Text, Alert, Pressable } from "react-native"
import { useRouter } from "expo-router"
import Button from "../components/button.js"
import Input from "../components/input.js"
import ScreenContainer from "../components/screenContainer.js"
import { cores } from "../const/colors.js"

export default function CadastroScreen() {
    const router = useRouter()

    //começa com a etapa de infos pessoais do user
    const [etapa, setEtapa] = useState(1)

    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [cep, setCep] = useState('')

    const [universidade, setUniversidade] = useState('')
    const [curso, setCurso] = useState('')
    const [aceitouTermos, setAceitouTermos] = useState(false)

    function handleNextStep() {

        //se algum dos dados não forem preenchidos, aciona o alert
        if (!nome.trim() || !cpf.trim() || !cep.trim()) {
            Alert.alert("Atenção", "Preencha Nome, CPF e CEP para continuar.")
            return
        }

        //se forem preenchidos, vai pra etapa 2
        setEtapa(2)
    }

    function handleRegister() {
        if (!universidade.trim() || !curso.trim()) {
            Alert.alert("Atenção", "Preencha sua universidade e curso favoritos.")
            return
        }

        if (!aceitouTermos) {
            Alert.alert("Atenção", "Você precisa aceitar os Termos de Uso e a Política de Privacidade.")
            return
        }

        //text: ok = é o texto que aparece no botão do alert
        //router.replace = direciona para o login com o router
        Alert.alert("Conta criada!", `Bem-vindo(a), ${nome}!`, [
            { text: "OK", onPress: () => router.replace('/login') }
        ])
    }

    return (
        //ternario para trocar as etapas do cadastro
        <ScreenContainer centered>
            {etapa === 1 ? (
                <>
                    <View style={estilos.cabecalho}>
                        <Text style={estilos.titulo}>Você está indo muito{'\n'}bem.</Text>
                        <Text style={estilos.subtitulo}>Seus dados estão seguros conosco.</Text>
                    </View>

                    <View style={estilos.formulario}>
                        <Input
                            label="Nome"
                            placeholder="Como podemos te chamar?"
                            tamanhoPlaceholder={14}
                            value={nome}
                            onChangeText={setNome}
                            autoComplete="name"
                        />
                        <Input
                            label="CPF"
                            placeholder="ex: 123.456.789-10"
                            value={cpf}
                            onChangeText={setCpf}
                            keyboardType="numeric"
                            maxLength={14}
                        />
                        <Input
                            label="CEP"
                            placeholder="12345-678"
                            value={cep}
                            onChangeText={setCep}
                            keyboardType="numeric"
                            maxLength={9}
                        />

                        <Button
                            title="Próximo passo"
                            mostrarSeta={true}
                            onPress={handleNextStep}
                        />
                    </View>

                    <View style={estilos.rodape}>
                        <Text style={estilos.textoRodape}>Já tem uma conta?</Text>
                        <Button
                            title="Entrar"
                            variante="link"
                            onPress={() => router.replace('/login')}
                        />
                    </View>
                </>
            ) : (

                //etapa 2
                //\n = quebra de linha obrigatoria
                <>
                    <View style={estilos.cabecalho}>
                        <Text style={estilos.titulo}>Só precisamos de{'\n'}mais alguns detalhes.</Text>
                        <Text style={estilos.subtitulo}>Detalhes da sua instituição.</Text>
                    </View>

                    <View style={estilos.formulario}>
                        <Input
                            label="Universidade Favorita"
                            placeholder="Qual é o seu lugar?"
                            value={universidade}
                            onChangeText={setUniversidade}
                        />
                        <Input
                            label="Curso Favorito"
                            placeholder="O que você quer ser?"
                            tamanhoPlaceholder={13}
                            value={curso}
                            onChangeText={setCurso}
                        />

                        <Pressable
                            style={estilos.caixaTermos}
                            onPress={() => setAceitouTermos(!aceitouTermos)}
                        >
                            <View style={[estilos.caixinha, aceitouTermos && estilos.caixinhaMarcada]}>
                                {aceitouTermos && <Text style={estilos.marcaVisto}>✓</Text>}
                            </View>
                            <Text style={estilos.textoTermos}>
                                Li e aceito os <Text style={estilos.linkTermos}>Termos de Uso</Text> e a{' '}
                                <Text style={estilos.linkTermos}>Política de Privacidade</Text>.
                            </Text>
                        </Pressable>

                        <Button
                            title="Criar conta"
                            mostrarSeta={true}
                            onPress={handleRegister}
                        />
                    </View>

                    <View style={estilos.rodape}>
                        <Button
                            title="Voltar para etapa anterior"
                            variante="link"
                            onPress={() => setEtapa(1)}
                        />
                    </View>
                </>
            )}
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
        fontSize: 29,
        fontFamily: 'serif',
        textAlign: 'center',
        lineHeight: 35,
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
    caixaTermos: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginTop: 4,
        marginBottom: 16,
    },
    caixinha: {
        width: 20,
        height: 20,
        borderRadius: 4,
        borderWidth: 1.5,
        borderColor: cores.titulo,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        marginTop: 2,
    },
    caixinhaMarcada: {
        backgroundColor: cores.titulo,
    },
    marcaVisto: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: 'bold',
    },
    textoTermos: {
        flex: 1,
        color: cores.textoSecundario,
        fontSize: 13,
        fontFamily: 'serif',
        lineHeight: 18,
    },
    linkTermos: {
        color: cores.titulo,
        textDecorationLine: 'underline',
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
