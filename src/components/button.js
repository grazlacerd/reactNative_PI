import { Pressable, Text, StyleSheet } from "react-native"
import { cores } from "../const/colors.js"

export default function Button({ texto, onPress, variante = "primario", mostrarSeta = false }) {
    const ehLink = variante === "link"
    const ehLinkDireita = variante === "linkDireita"

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={texto}
            style={({ pressed }) => [
                ehLink ? estilos.link : ehLinkDireita ? estilos.linkDireita : estilos.primario,
                pressed && { opacity: 0.7 }
            ]}
        >
            <Text style={(ehLink || ehLinkDireita) ? estilos.textoLink : estilos.textoPrimario}>
                {mostrarSeta ? `${texto}  →` : texto}
            </Text>
        </Pressable>
    )
}

const estilos = StyleSheet.create({
    primario: {
        backgroundColor: cores.primaria,
        borderRadius: 16,
        paddingVertical: 17,
        alignItems: 'center',
        marginTop: 16,
    },
    textoPrimario: {
        color: cores.textoClaro,
        fontSize: 17,
        fontWeight: '600',
    },
    link: {
        paddingVertical: 8,
        alignItems: 'center',
    },
    linkDireita: {
        alignSelf: 'flex-end',
        marginTop: -8,
        marginBottom: 12,
        paddingVertical: 4,
    },
    textoLink: {
        color: cores.titulo,
        fontSize: 15,
        fontWeight: '600',
    },
})