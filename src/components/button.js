import { Pressable, Text, StyleSheet } from "react-native"
import { cores } from "../const/colors.js"

export default function Button({ title, onPress, variante = "primario", mostrarSeta = false }) {
    const ehLink = variante === "link"
    const ehLinkDireita = variante === "linkDireita"

    return (
        <Pressable
            onPress={onPress}
            accessibilityRole="button"
            accessibilityLabel={title}
            style={({ pressed }) => [
                ehLink ? estilos.link : ehLinkDireita ? estilos.linkDireita : estilos.primario,
                pressed && { opacity: 0.7 }
            ]}
        >
            <Text style={(ehLink || ehLinkDireita) ? estilos.textoLink : estilos.textoPrimario}>
                
                {mostrarSeta ? `${title}  →` : title}
            </Text>
        </Pressable>
    )
}

const estilos = StyleSheet.create({
    primario: {
        backgroundColor: cores.primaria,
        borderRadius: 18,
        paddingVertical: 16,
        alignItems: 'center',
        marginTop: 12,
    },
    textoPrimario: {
        color: cores.textoClaro,
        fontSize: 16,
        fontFamily: 'serif',
    },
    link: {
        paddingVertical: 6,
        alignItems: 'center',
    },
    linkDireita: {
        alignSelf: 'flex-end',
        marginTop: -6,
        marginBottom: 12,
        paddingVertical: 4,
    },
    textoLink: {
        color: cores.titulo,
        fontSize: 13,
        fontFamily: 'serif',
    },
})
