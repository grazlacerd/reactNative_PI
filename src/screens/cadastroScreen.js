import { useState } from "react"
import { View, StyleSheet, Text, Alert, Pressable } from "react-native"
import Button from "../components/button.js"
import Input from "../components/input.js"
import { cores } from "../const/colors.js"

export default function CadastroScreen({ onGoToLogin }) {
    const [etapa, setEtapa] = useState(1)

    const [nome, setNome] = useState('')
    const [cpf, setCpf] = useState('')
    const [cep, setCep] = useState('')

    const [universidade, setUniversidade] = useState('')
    const [curso, setCurso] = useState('')
    const [aceitouTermos, setAceitouTermos] = useState(false)

    function handleNextStep() {
        if (!nome.trim() || !cpf.trim() || !cep.trim()) {
            Alert.alert("Atenção", "Preencha Nome, CPF e CEP para continuar.")
            return
        }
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

        Alert.alert("Conta criada!", `Bem-vindo(a), ${nome}!`, [
            { text: "OK", onPress: onGoToLogin }
        ])
    }

    return (
        <View style={estilos.cartao}>
            {etapa === 1 ? (
                <>
                    <View style={estilos.cabecalho}>
                        <Text style={estilos.titulo}>Você está indo muito{'\n'}bem.</Text>
                        <Text style={estilos.subtitulo}>Seus dados estão seguros conosco.</Text>
                    </View>

                    <View style={estilos.formulario}>
                        <Input
                            legenda="Nome"
                            placeholder="Como podemos te chamar?"
                            value={nome}
                            onChangeText={setNome}
                            autoComplete="name"
                        />
                        <Input
                            legenda="CPF"
                            placeholder="ex: 123.456.789-10"
                            value={cpf}
                            onChangeText={setCpf}
                            keyboardType="numeric"
                            maxLength={14}
                        />
                        <Input
                            legenda="CEP"
                            placeholder="12345-678"
                            value={cep}
                            onChangeText={setCep}
                            keyboardType="numeric"
                            maxLength={9}
                        />

                        <Button
                            texto="Próximo passo"
                            mostrarSeta={true}
                            onPress={handleNextStep}
                        />
                    </View>

                    <View style={estilos.rodape}>
                        <Text style={estilos.textoRodape}>Já tem uma conta?</Text>
                        <Button
                            texto="Entrar"
                            variante="link"
                            onPress={onGoToLogin}
                        />
                    </View>
                </>
            ) : (
                <>
                    <View style={estilos.cabecalho}>
                        <Text style={estilos.titulo}>Só precisamos de{'\n'}mais alguns detalhes.</Text>
                        <Text style={estilos.subtitulo}>Detalhes da sua instituição.</Text>
                    </View>

                    <View style={estilos.formulario}>
                        <Input
                            legenda="Universidade Favorita"
                            placeholder="Qual é o seu lugar?"
                            value={universidade}
                            onChangeText={setUniversidade}
                        />
                        <Input
                            legenda="Curso Favorito"
                            placeholder="O que você quer ser?"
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
                            texto="Criar conta"
                            mostrarSeta={true}
                            onPress={handleRegister}
                        />
                    </View>

                    <View style={estilos.rodape}>
                        <Button
                            texto="Voltar para etapa anterior"
                            variante="link"
                            onPress={() => setEtapa(1)}
                        />
                    </View>
                </>
            )}
        </View>
    )
}

const estilos = StyleSheet.create({
    cartao: {
        backgroundColor: cores.fundoCartao,
        borderRadius: 24,
        paddingVertical: 36,
        paddingHorizontal: 24,
        marginTop: 100,
    },
    cabecalho: {
        alignItems: 'center',
    },
    titulo: {
        color: cores.titulo,
        fontSize: 32,
        fontWeight: 'bold',
        textAlign: 'center',
        lineHeight: 38,
    },
    subtitulo: {
        color: cores.textoSecundario,
        fontSize: 14,
        textAlign: 'center',
        marginTop: 10,
        marginBottom: 24,
    },
    formulario: {
        width: '100%',
        marginVertical: 16,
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
        color: cores.textoClaro,
        fontSize: 12,
        fontWeight: 'bold',
    },
    textoTermos: {
        flex: 1,
        color: cores.textoSecundario,
        fontSize: 13,
        lineHeight: 18,
    },
    linkTermos: {
        color: cores.titulo,
        textDecorationLine: 'underline',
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