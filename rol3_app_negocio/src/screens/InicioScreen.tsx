import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useMemo, useState } from 'react';
import ListaEnlazada from '../structures/ListaEnlazada';
import { datosEjemplo } from '../structures/DatosEjemplo';

export default function InicioScreen() {
    const lista = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();

        datosEjemplo.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.obtenerDatos();
    }, []);

    const contarConsultoriosAbiertos = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();

        datosEjemplo.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.contarRecursivo();
    }, []);

    const agendaInversa = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();     

        datosEjemplo.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.mostrarAlReves();
    }, []);

    const [mostrarNodos, setMostrarNodos] = useState(true);

    const resultadosPruebas = useMemo(() => {
        const pruebas: {nombre: string, esperado: string, obtenido: string}[] = [];

        const listaVacia = new ListaEnlazada<typeof datosEjemplo[0]>();
        pruebas.push({ nombre: 'lista vacía', esperado: 'true', obtenido: String(listaVacia.estaVacia()) });

        const ListaUnNodo = new ListaEnlazada<typeof datosEjemplo[0]>();
        ListaUnNodo.agregarFinal(datosEjemplo[0]);
        pruebas.push({ nombre: 'lista con un nodo', esperado: '1', obtenido: String(ListaUnNodo.tamano()) });

        const encontrado = ListaUnNodo.buscarPorNombre(datosEjemplo[0].nombre);
        pruebas.push({ nombre: 'Buscar médico existente', esperado: 'true', obtenido: String(encontrado !== null) });

        const noEncontrado = ListaUnNodo.buscarPorNombre('Medico Inexistente');
        pruebas.push({ nombre: 'Buscar médico inexistente', esperado: 'true', obtenido: String(noEncontrado === null) });

        const eliminado = ListaUnNodo.eliminar(datosEjemplo[0]);
        pruebas.push({ nombre: 'Eliminar médico existente', esperado: 'true', obtenido: String(eliminado === true && ListaUnNodo.estaVacia()) });

        const noEliminado = ListaUnNodo.eliminar(datosEjemplo[0]);
        pruebas.push({ nombre: 'Eliminar médico inexistente', esperado: 'false', obtenido: String(noEliminado) });

    const listaInsercion = new ListaEnlazada<typeof datosEjemplo[0]>();
        listaInsercion.agregarFinal(datosEjemplo[0]);
        listaInsercion.agregarFinal(datosEjemplo[1]);

    const insertado = listaInsercion.insertarDespuesDe(
        datosEjemplo[0],
        datosEjemplo[2]
    );

    pruebas.push({ nombre: 'Insertar después de un médico', esperado: 'true', obtenido: String(insertado && listaInsercion.tamano() === 3) });

    const noInsertado = listaInsercion.insertarDespuesDe(
        datosEjemplo[7],
        datosEjemplo[3]
    );

    pruebas.push({ nombre: 'Insertar después de un médico inexistente', esperado: 'true', obtenido: String(!noInsertado && listaInsercion.tamano() === 3) });
    
        return pruebas;
    }, []);

    return (
        <ScrollView  style={{flex: 1}} contentContainerStyle={styles.container}>
            <Text style={styles.title}>FilaCero - Clinica</Text>
            <Text style={styles.subtitle}>Medicos y servicios disponibles</Text>
            <Text style={styles.subtitle}>Consultorios abiertos: {contarConsultoriosAbiertos}</Text>

<Text style={styles.sectionTitle}>Representación de la Lista Enlazada</Text>

<ScrollView
                horizontal
                showsHorizontalScrollIndicator={true}
                style={styles.diagrama}
            >
                <View>
                    <Text style={styles.cabeza}>Cabeza ↓</Text>

                    <View style={styles.filaNodos}>
                        {lista.map((dato, index) => (
                            <View key={dato.id} style={styles.elementoNodo}>
                                <View style={styles.nodo}>
                                    <Text style={styles.numeroNodo}>
                                        Nodo {index + 1}
                                    </Text>

                                    <View style={styles.separador} />

                                    <Text style={styles.nombreNodo}>
                                        {dato.nombre}
                                    </Text>

                                    <Text style={styles.textoNodo}>
                                        {dato.servicio}
                                    </Text>

                                    <Text style={styles.textoNodo}>
                                        {dato.horario}
                                    </Text>

                                    <Text style={styles.textoNodo}>
                                        Consultorio: {dato.consultorioAbierto ? 'Abierto' : 'Cerrado'}
                                    </Text>
                                </View>

                                <Text style={styles.flecha}>→</Text>
                            </View>
                        ))}

                        <View style={styles.finLista}>
                            <Text style={styles.null}>NULL</Text>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <Text style={styles.sectionTitle}>Pila de llamadas: mostrarAlReves()</Text>

            {lista.map((dato, index) => (
                <View key={dato.id} style={styles.card}>
                    <Text style={styles.nombre}>{index + 1}.mostrarDesde({dato.nombre})</Text>
                    <Text>Llamada pendiente</Text>
                </View>
            ))}

            <View style={styles.card}>
                <Text style={styles.nombre}>0.mostrarDesde(null)</Text>
                <Text>Caso base: termina la recursividad</Text>
            </View>

            <Text style={styles.subtitle}>Regreso de las llamadas: </Text>

            {[...lista].reverse().map((dato, index) => (
                <View key={dato.id} style={styles.card}>
                    <Text style={styles.nombre}>{dato.nombre}</Text>
                    <Text>Se agrega al arreglo al regresar</Text>
                </View>
            ))}

            <Text style={styles.sectionTitle}>Pruebas de casos limite</Text>

            {resultadosPruebas.map((prueba, index) => (
                <View key={index} style={styles.tarjetaPrueba}>
                    <Text style={styles.textoPrueba}>{prueba.nombre}</Text>
                    <Text>Esperado: {prueba.esperado}</Text>
                    <Text>Obtenido: {prueba.obtenido}</Text>
                    <Text style={{color: prueba.esperado === prueba.obtenido ? 'green' : 'red', fontWeight: 'bold'}}>
                        {prueba.esperado === prueba.obtenido ? 'Correcto' : 'Error'}
                    </Text>
                </View>
            ))}

            <Text style={styles.subtitle}>
                Agenda en orden de cierre "inversa"
            </Text>

            {agendaInversa.map((dato) => (
                <View key={dato.id} style={styles.card}>
                    <Text style={styles.nombre}>{dato.nombre}</Text>
                    <Text>Servicio: {dato.servicio}</Text>
                    <Text>Horario: {dato.horario}</Text>
                    <Text>
                        Consultorio: {dato.consultorioAbierto ? 'Abierto' : 'Cerrado'}
                    </Text>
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
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        marginTop: 15,
        marginBottom: 15,
    },
    diagrama: {
        marginBottom: 25,
    },
    cabeza: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    filaNodos: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    elementoNodo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    nodo: {
        backgroundColor: '#e0f0fe',
        padding: 10,
        borderRadius: 8,
        borderWidth: 2,
        borderColor: '#4285f4',
        width: 175,
        minHeight: 145,
    },
    numeroNodo: {
        fontWeight: 'bold',
        marginBottom: 5,
        textAlign: 'center',
    },
    separador: {
        height: 1,
        backgroundColor: '#4285f4',
        marginBottom: 8,
    },
    nombreNodo: {
        fontWeight: 'bold',
        marginBottom: 5,
    },
    textoNodo: {
        fontSize: 12,
        marginBottom: 3,
    },
    flecha: {
        fontSize: 24,
        marginHorizontal: 8,
        fontWeight: 'bold',
    },
    finLista: {
        justifyContent: 'center',
        padding: 5,
    },
    null: {
        fontWeight: 'bold',
        fontSize: 16,
    },
    tarjetaPrueba: {
        backgroundColor: '#f0f0f0',
        padding: 15,
        marginBottom: 10,
        borderRadius: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#4285f4',
    },
    textoPrueba: {
        fontSize: 17,
        fontWeight: 'bold',
        marginBottom: 8,
    },
});