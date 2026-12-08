import { View, Text, ScrollView, StyleSheet, Pressable, Alert } from 'react-native';
import { useMemo, useState } from 'react';
import ListaEnlazada from '../structures/ListaEnlazada';
import { datosEjemplo } from '../structures/DatosEjemplo';

import * as DocumentPicker from 'expo-document-picker';
import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export default function InicioScreen() {

    const [medicos, setMedicos] = useState(datosEjemplo);

    const lista = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();

        medicos.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.obtenerDatos();
    }, [medicos]);

    const contarConsultoriosAbiertos = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();

        medicos.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.contarRecursivo();
    }, [medicos]);

    const agendaInversa = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();     

        medicos.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.horario);
        });

        return nuevaLista.mostrarAlReves();
    }, [medicos]);

    const importarArchivo = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: 'text/plain',
            });
            if (result.canceled){
                return;
            }
            const archivo = new File(result.assets[0].uri);
            const contenido = await archivo.text();

            const lineas = contenido.replace(/\r/g, '').split('\n');
            const nuevosMedicos = [];

            for (let i=1; i<lineas.length; i++) {
                if (lineas[i].trim() !== ''){
                    const campos = lineas[i].trim().split('|');
                    nuevosMedicos.push({
                        id: Number(campos[0]),
                        nombre: campos[1],
                        servicio: campos[2],
                        horario: campos[3],
                        consultorioAbierto: campos[4] === 'Abierto',
                    });
                }
            }

            setMedicos(nuevosMedicos);
            Alert.alert('Correcto', 'Archivo importado correctamente');
        } catch (error) {
            Alert.alert('Error', 'No se pudo importar el archivo');
        }
    };

    const exportarArchivo = async () => {
        try {
            let contenido = 'ID|Nombre|Servicio|Horario|Consultorio Abierto\n';

            medicos.forEach((medico) => {
                contenido += `${medico.id}|${medico.nombre}|${medico.servicio}|${medico.horario}|${medico.consultorioAbierto ? 'Abierto' : 'Cerrado'}\n`;
            });

            const archivo = new File(Paths.cache, 'servicios.txt');
            archivo.create({ overwrite: true });
            await archivo.write(contenido);

            await Sharing.shareAsync(archivo.uri);

        } catch (error) {
            Alert.alert('Error', 'No se pudo exportar el archivo');
        }
    };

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
                <Pressable style={styles.botonImportar} onPress={importarArchivo}>
                    <View style={styles.ContenidoBoton}>
                    <Text style={styles.textoBoton}>📁  Importar servicios</Text>
                    <Text style={styles.subtextoBoton}>Seleccionar archivo TXT</Text>
                </View>
                </Pressable>
                <Pressable style={styles.botonExportar} onPress={exportarArchivo}>
                    <View style={styles.ContenidoBoton}>
                    <Text style={styles.textoBoton}>📤  Exportar servicios</Text>
                    <Text style={styles.subtextoBoton}>Guardar y compartir archivo TXT</Text>
                </View>
                </Pressable>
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
    botonImportar: {
        backgroundColor: '#2563EB',
        padding: 15,
        borderRadius: 12,
        marginVertical: 6,
    },
    botonExportar: {
        backgroundColor: '#0F766E',
        padding: 15,
        borderRadius: 12,
        marginVertical: 6,
    },
    ContenidoBoton: {
        alignItems: 'center',
    },
    textoBoton: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
    subtextoBoton: {
        color: '#FFFFFF',
        fontSize: 12,
        marginTop: 4,
    },
});