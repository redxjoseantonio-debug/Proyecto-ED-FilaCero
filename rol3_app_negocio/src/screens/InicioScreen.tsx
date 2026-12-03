import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { datosEjemplo } from '../structures/DatosEjemplo';

export default function InicioScreen() {
    return (
        <ScrollView  style={{flex: 1}} contentContainerStyle={styles.container}>
            <Text style={styles.title}>FilaCero - Clinica</Text>
            <Text style={styles.subtitle}>Medicos y servicios disponibles</Text>

            {datosEjemplo.map((dato) => (
                <View key={dato.id} style={styles.card}>
                    <Text style={styles.nombre}>{dato.nombre}</Text>
                    <Text>Servicio: {dato.servicio}</Text>
                </View>
            ))}
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#fff',
        padding: 20,
        paddingTop: 50,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    subtitle: {
        fontSize: 16,
        marginBottom: 20,
    },
    card: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
    },
    nombre: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 5,
    },
});