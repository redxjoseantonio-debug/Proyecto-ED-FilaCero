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
            nuevaLista.agregarOrdenado(dato, (medico) => medico.hora_inicio);
        });

        return nuevaLista.obtenerDatos();
    }, [medicos]);

    const contarConsultoriosAbiertos = useMemo(() => {

        return medicos.filter(
            (medico) => medico.estado === 'Abierto'
        ).length;
    }, [medicos]);

    const agendaInversa = useMemo(() => {
        const nuevaLista = new ListaEnlazada<typeof datosEjemplo[0]>();     

        medicos.forEach((dato) => {
            nuevaLista.agregarOrdenado(dato, (medico) => medico.hora_inicio);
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
                        id_servicio: campos[0],
                        servicio: campos[1],
                        medico: campos[2],
                        consultorio: campos[3],
                        hora_inicio: campos[4],
                        hora_fin: campos[5],
                        minutos_promedio: Number(campos[6]),
                        estado: campos[7],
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
            let contenido = '# id_servicio|servicio|medico|consultorio|hora_inicio|hora_fin|minutos_promedio|estado\n';

            medicos.forEach((medico) => {
                contenido += `${medico.id_servicio}|${medico.servicio}|${medico.medico}|${medico.consultorio}|${medico.hora_inicio}|${medico.hora_fin}|${medico.minutos_promedio}|${medico.estado}\n`;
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
        pruebas.push({ nombre: 'Comprobar lista vacía', esperado: 'true', obtenido: String(listaVacia.estaVacia()) });

        const ListaUnNodo = new ListaEnlazada<typeof datosEjemplo[0]>();
        ListaUnNodo.agregarFinal(datosEjemplo[0]);
        pruebas.push({ nombre: 'Comprobar lista con un nodo', esperado: '1', obtenido: String(ListaUnNodo.tamano()) });

        const encontrado = ListaUnNodo.buscarPorNombre(datosEjemplo[0].medico);
        pruebas.push({ nombre: 'Buscar médico registrado', esperado: 'true', obtenido: String(encontrado !== null) });

        const noEncontrado = ListaUnNodo.buscarPorNombre('Medico Inexistente');
        pruebas.push({ nombre: 'Buscar médico no registrado', esperado: 'true', obtenido: String(noEncontrado === null) });

        const eliminado = ListaUnNodo.eliminar(datosEjemplo[0]);
        pruebas.push({ nombre: 'Intentar eliminar médico registrado', esperado: 'true', obtenido: String(eliminado === true && ListaUnNodo.estaVacia()) });

        const noEliminado = ListaUnNodo.eliminar(datosEjemplo[0]);
        pruebas.push({ nombre: 'Intentar eliminar médico no registrado', esperado: 'false', obtenido: String(noEliminado) });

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

    pruebas.push({ nombre: 'Rechazar inserción después de un médico no registrado', esperado: 'true', obtenido: String(!noInsertado && listaInsercion.tamano() === 3) });
    
        return pruebas;
    }, []);

    return (
        <ScrollView  style={styles.pantalla} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
                <View style={styles.headerSuperior}>
                    <View>
            <Text style={styles.marca}>FILA CERO</Text>
            </View>
            <View style={styles.iconoHeader}>
                <Text style={styles.iconoHeaderTexto}>🏥</Text>
                </View>
            </View>
            <Text style={styles.saludo}>Panel de administración</Text>
            <Text style={styles.descripcionHeader}>Gestiona médicos, servicios y horarios de atención desde un solo lugar.</Text>
            <View style={styles.estadoHeader}>
                <View style={styles.puntoVerde} />
                <Text style={styles.estadoHeaderTexto}>Sistema disponible</Text>
            </View>
            </View>

            <View style={styles.seccionResumen}>
                <Text style={styles.tituloSeccion}>Resumen general</Text>
                <View style={styles.filaResumen}>
                    <View style={styles.tarjetaResumen}>
                        <Text style={styles.iconoResumen}>📋</Text>
                        <Text style={styles.numeroResumen}>{medicos.length}</Text>
                        <Text style={styles.textoResumen}>Servicios registrados</Text>
                    </View>
                    <View style={styles.tarjetaResumen}>
                        <Text style={styles.iconoResumen}>🏥</Text>
                        <Text style={styles.numeroResumen}>{contarConsultoriosAbiertos}</Text>
                        <Text style={styles.textoResumen}>Servicios disponibles</Text>
                    </View>
                </View>
            </View>

            <View style={styles.seccion}>
            <Text style={styles.tituloSeccion}>Gestión de datos</Text>
            <Text style={styles.descripcionSeccion}>Importa y exporta servicios, médicos, consultorios, horarios y tiempos promedio de atención mediante archivos TXT.</Text>
                <Pressable style={styles.botonImportar} onPress={importarArchivo}>
                    <View style={styles.ContenidoBoton}>
                    <Text style={styles.textoBoton}>📂  Importar archivo TXT</Text>
                    <Text style={styles.subtextoBoton}>Cargar servicios desde un archivo</Text>
                </View>
                </Pressable>
                <Pressable style={styles.botonExportar} onPress={exportarArchivo}>
                    <View style={styles.ContenidoBoton}>
                    <Text style={styles.textoBoton}>📤  Exportar información</Text>
                    <Text style={styles.subtextoBoton}>Generar y compartir archivo TXT</Text>
                </View>
                </Pressable>
                </View>
                <View style={styles.seccion}>
            <Text style={styles.tituloSeccion}>Estructura de datos</Text>
            <Text style={styles.descripcionSeccion}>Representación gráfica de la lista enlazada y sus nodos</Text>
            <View style={styles.tarjetaDiagrama}>
                <View style={styles.encabezadoTarjeta}>
                    <Text style={styles.tituloTarjeta}>Lista enlazada</Text>
                    <Text style={styles.etiquetaCantidad}>{lista.length} nodos</Text>
                </View>
                <ScrollView
                horizontal
                showsHorizontalScrollIndicator={true}
                style={styles.diagrama}>
                <View>
                    <Text style={styles.cabeza}>🔵 HEAD · Inicio de la lista</Text>
                    <View style={styles.filaNodos}>
                        {lista.map((dato, index) => (
                            <View key={dato.id_servicio} style={styles.elementoNodo}>
                                <View style={styles.nodo}>
                                    <Text style={styles.numeroNodo}>
                                        Nodo {index + 1}
                                    </Text>
                                    <View style={styles.separador} />
                                    <Text style={styles.nombreNodo}>{dato.medico}</Text>
                                    <Text style={styles.textoNodo}>{dato.servicio}</Text>
                                    <Text style={styles.textoNodo}>Consultorio: {dato.consultorio}</Text>
                                    <Text style={styles.textoNodo}>{dato.hora_inicio} - {dato.hora_fin}</Text>
                                    <Text style={styles.textoNodo}>⏱ {dato.minutos_promedio} min promedio</Text>
                                    <View style={[styles.estadoConsultorio,
                                        {backgroundColor: dato.estado === 'Abierto' ? '#DCFCE7': '#FEE2E2', },
                                    ]}>
                                        <Text style={[styles.estadoConsultorioTexto, {
                                            color: dato.estado === 'Abierto' ? '#15803D' : '#B91C1C'},
                                        ]}>
                                            {dato.estado === 'Abierto' ? '● Abierto' : '● Cerrado'}
                                            </Text>
                    </View>
                </View>
                    <Text style={styles.flecha}>→</Text>
                </View>
                        ))}
                        <View style={styles.finLista}>
                            <Text style={styles.null}>FIN · NULL</Text>
                            </View>
                        </View>
                    </View>
            </ScrollView>
        </View>
    </View>

    <View style={styles.seccion}>
        <Text style={styles.tituloSeccion}>📤 Recorrido recursivo</Text>
        <Text style={styles.descripcionSeccion}>Ejecución de la recursividad para mostrar los servicios en orden inverso.</Text>
        <View style={styles.tarjetaDiagrama}>
            <Text style={styles.subtituloTarjeta}>📥 Pila de llamadas</Text>

            {lista.map((dato, index) => (
                <View key={dato.id_servicio} style={styles.tarjetaRecursion}>
                    <Text style={styles.numeroRecursionTexto}>{index + 1}</Text>
                <View style={styles.contenidoRecursion}>
                    <Text style={styles.nombre}>{dato.medico}</Text>
                    <Text style={styles.textoSecundario}>Llamada pendiente de resolución</Text>
                </View>
            </View>
            ))}

            <View style={styles.tarjetaBase}>
                <Text style={styles.nombre}>Caso base alcanzado (null)</Text>
                <Text style={styles.textoSecundario}>Se alcanzó el final de la lista. A partir de aquí comienza el retorno de las llamadas</Text>
            </View>

            <View style={styles.separadorSeccion}/>

            <Text style={styles.subtituloTarjeta}>📤 Regreso de las llamadas</Text>

            {agendaInversa.map((dato, index) => (
                <View key={dato.id_servicio} style={styles.tarjetaRecursion}>
                    <View style={styles.numeroRegreso}>
                        <Text style={styles.numeroRecursionTexto}>{index + 1}</Text>
                    </View>
                    <View style={styles.contenidoRecursion}>
                        <Text style={styles.nombre}>{dato.medico}</Text>
                        <Text style={styles.textoSecundario}>Servicio incorporado al recorrido inverso</Text>
                    </View>
                </View>
            ))}
            </View>
        </View>

        <View style={styles.seccion}>
            <Text style={styles.tituloSeccion}>Verificación de operaciones</Text>
            <Text style={styles.descripcionSeccion}>Pruebas de funcionamiento y casos límite de las operaciones de la lista enlazada</Text>
        <View style={styles.tarjetaDiagrama}>
            <View style={styles.encabezadoTarjeta}>
                <Text style={styles.tituloTarjeta}>Resultados de las pruebas</Text>
                <Text style={styles.etiquetaCantidad}>
                    {resultadosPruebas.filter(
                        (prueba) => prueba.esperado === prueba.obtenido
                    ).length}/{resultadosPruebas.length} correctas
                </Text>
            </View>
            {resultadosPruebas.map((prueba, index) => (
                <View key={index} style={styles.tarjetaPrueba}>
                    <Text style={styles.textoPrueba}>{prueba.nombre}</Text>
                    <Text>Esperado: {prueba.esperado}</Text>
        <Text>Obtenido: {prueba.obtenido}</Text>

        <Text style={{
            color: prueba.esperado === prueba.obtenido ? '#15803D' : '#B91C1C',
            fontWeight: 'bold',
        }}>
            {prueba.esperado === prueba.obtenido ? '✓ Prueba superada' : '✕ Prueba fallida'}
        </Text>
    </View>
))}
        </View>
        </View>

        <View style={styles.seccion}>
            <Text style={styles.tituloSeccion}>🔄 Agenda de atención</Text>
            <Text style={styles.descripcionSeccion}>Servicios organizados desde el horario más tardío hasta el más temprano</Text>
            <View style={styles.etiquetaCantidad}>
                <Text>ORDEN DESCENDENTE</Text>
            </View>
            {agendaInversa.map((dato, index) => (
                <View key={dato.id_servicio} style={styles.tarjetaMedico}>
                    <View style={styles.numeroMedico}>
                    <Text style={styles.numeroMedicoTexto}>{index + 1}</Text>
                    </View>
                    <View style={styles.contenidoMedico}>
                        <Text style={styles.nombre}>{dato.medico}</Text>
                        <Text style={styles.textoSecundario}>{dato.servicio}</Text>
                        <Text style={styles.textoSecundario}>Horario: {dato.hora_inicio} - {dato.hora_fin}</Text>
                        <Text style={styles.textoSecundario}>Tiempo promedio: {dato.minutos_promedio} min</Text>
                        <Text style={[styles.estadoMedico, {color:dato.estado === 'Abierto' ? '#15803D' : '#B91C1C',},
                        ]}>
                            {dato.estado === 'Abierto' ? '● Consultorio abierto' : '● Consultorio cerrado'}
                        </Text>
                    </View>
                </View>
            ))}
            </View>

            <View style={styles.footer}>
                <Text style={styles.footerTitulo}>FILA CERO</Text>
                <Text style={styles.footerTexto}>Sistema de gestión de turnos y servicios</Text>
            </View>
       
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    pantalla:{
        flex: 1,
        backgroundColor: '#F3F6FA',
    },
    container: {
    backgroundColor: '#fff',
    paddingBottom: 45,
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
    header: {
        backgroundColor: '#102A43',
        paddingHorizontal: 22,
        paddingTop: 55,
        paddingBottom: 28,
        borderBottomLeftRadius: 26,
        borderBottomRightRadius: 26,
    },
    headerSuperior:{    
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    marca:{
        color: '#FFFFFF',
        fontSize: 25,
        fontWeight: '900',
        letterSpacing: 2,
    },
    headerSubtitulo:{
        color: '#9FB3C8',
        fontSize: 10,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginTop: 3,
    },
    iconoHeader:{
        width: 46,
        height: 46,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconoHeaderTexto:{
        color: '#FFFFFF',
        fontSize: 34,
        fontWeight: '300',
        lineHeight: 38,
    },
    saludo: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: 'bold',
        marginTop: 30,
    },
    descripcionHeader:{
        color: '#CBD5E1',
        fontSize: 13,
        lineHeight: 20,
        marginTop: 8,
        maxWidth: 300,
    },
    estadoHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        alignSelf: 'flex-start',
        backgroundColor: '#1E4058',
        paddingHorizontal: 12,
        paddingVertical: 7,
        borderRadius: 20,
        marginTop: 18,
    },
    puntoVerde:{
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#4ADE80',
        marginRight: 8,
    },
    estadoHeaderTexto: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '600',
    },
    seccion: {
        paddingHorizontal: 18,
        marginTop: 28,
    },
    seccionResumen: {
        paddingHorizontal: 18,
        marginTop: 24,
    },
    tituloSeccion: {
        color: '#102A43',
        fontSize: 20,
        fontWeight: '800',
        marginBottom: 7,
    },
    descripcionSeccion: {
        color: '#64748B',
        fontSize: 13,
        lineHeight: 20,
        marginBottom: 16,
    },
    filaResumen: {
        flexDirection: 'row',
        gap: 12,
    },
    tarjetaResumen: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 17,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2,
    },
    iconoResumen: {
        fontSize: 23,
        marginBottom: 10,
    },
    numeroResumen: {
        color: '#102A43',
        fontSize: 28,
        fontWeight: '800',
    },
    textoResumen: {
        color: '#64748B',
        fontSize: 12,
        marginTop: 5,
        lineHeight: 17,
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
        marginBottom: 5,
    },
    cabeza: {
        color: '#0369A1',
        fontSize: 14,
        fontWeight: '800',
        marginBottom: 12,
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
        backgroundColor: '#F0F9FF',
        padding: 12,
        borderRadius: 13,
        borderWidth: 1.5,
        borderColor: '#38BDF8',
        width: 175,
        minHeight: 145,
    },
    numeroNodo: {
        color: '#0369A1',
        fontWeight: '800',
        marginBottom: 7,
        textAlign: 'center',
        fontSize: 13,
    },
    separador: {
        height: 1,
        backgroundColor: '#BAE6FD',
        marginBottom: 9,
    },
    nombreNodo: {
        fontWeight: '800',
        marginBottom: 6,
    },
    textoNodo: {
        fontSize: 12,
        marginBottom: 4,
    },
    flecha: {
        color: '#0F766E',
        fontSize: 25,
        marginHorizontal: 8,
        fontWeight: 'bold',
    },
    finLista: {
        justifyContent: 'center',
        padding: 5,
    },
    null: {
        color: '#64748B',
        fontWeight: '800',
        fontSize: 14,
    },
    tarjetaPrueba: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        marginBottom: 11,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderLeftWidth: 4,
        borderLeftColor: '#16A6A1',
    },
    textoPrueba: {
        color: '#102A43',
        fontSize: 15,
        fontWeight: '700',
        marginBottom: 9,
    },
    botonImportar: {
        backgroundColor: '#2563EB',
        padding: 16,
        borderRadius: 14,
        marginVertical: 7,
        elevation: 2,
    },
    botonExportar: {
        backgroundColor: '#0F766E',
        padding: 16,
        borderRadius: 14,
        marginVertical: 7,
        elevation: 2,
    },
    ContenidoBoton: {
        alignItems: 'center',
    },
    textoBoton: {
        color: '#FFFFFF',
        fontWeight: '700',
        fontSize: 15,
    },
    subtextoBoton: {
        color: '#E0F2FE',
        fontSize: 12,
        marginTop: 5,
    },
    flechaBoton: {
        color: '#94a3B8',
        fontSize: 28,
    marginLeft: 5,
    },
    tarjetaDiagrama: {
        backgroundColor: '#FFFFFF',
        borderRadius: 18,
        padding: 17,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 2,
    },
    encabezadoTarjeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 17,
    },
    tituloTarjeta: {
        color: '#102A43',
        fontSize: 16,
        fontWeight: '800',
    },
    etiquetaCantidad: {
        backgroundColor: '#E0F2FE',
        color: '#0369A1',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 15,
        overflow: 'hidden',
        fontSize: 10,
        fontWeight: 'bold',
    },
    estadoConsultorio: {
        alignSelf: 'flex-start',
        paddingVertical: 5,
        paddingHorizontal: 8,
        borderRadius: 10,
        marginTop: 5,
    },
    subtituloTarjeta: {
        color: '#102A43',
        fontSize: 14,
        fontWeight: 'bold',
        marginBottom: 14,
    },
    tarjetaRecursion: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        padding: 12,
        borderRadius: 12,
        marginBottom: 9,
    },
    numeroRecursionTexto: {
        color: '#0F766E',
        fontSize: 12,
        fontWeight: 'bold',
    },
    contenidoRecursion: {
        flex: 1,
        marginLeft: 12,
    },
    textoSecundario: {
        color: '#64748B',
        fontSize: 11,
        lineHeight: 17,
    },
    tarjetaBase: {
        backgroundColor: '#FFF7ED',
        borderWidth: 1,
        borderColor: '#FED7AA',
        padding: 13,
        borderRadius: 12,
    },
    separadorSeccion: {
        height: 1,
        backgroundColor: '#E2E8F0',
        marginVertical: 18,
    },
    numeroRegreso: {
        width: 30,
        height: 30,
        backgroundColor: '#CCFBF1',
        borderRadius: 9,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tarjetaMedico: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 10,
        elevation: 1,
    },
    numeroMedico: {
        width: 37,
        height: 37,
        backgroundColor: '#E0F2FE',
        borderRadius: 11,
        justifyContent: 'center',
        alignItems: 'center',
    },
    numeroMedicoTexto: {
        color: '#0369A1',
        fontWeight: 'bold',
        fontSize: 14,
    },
    contenidoMedico: {
        flex: 1,
        marginLeft: 13,
    },
    estadoMedico: {
        fontSize: 11,
        fontWeight: 'bold',
        marginTop: 7,
    },
    estadoConsultorioTexto: {
        alignSelf: 'flex-start',
        paddingHorizontal: 8,
        paddingVertical: 5,
        borderRadius: 10,
        marginTop: 5,
    },
    footer: {
        marginTop: 30,
        paddingVertical: 25,
        paddingHorizontal: 20,
        backgroundColor: '#102A43',
        alignItems: 'center',
    },
    footerTitulo: {
        color: '#FFFFFF',
        fontSize: 17,
        fontWeight: '900',
        letterSpacing: 2,
    },
    footerTexto: {
        color: '#9FB3C8',
        fontSize: 11,
        marginTop: 6,
        textAlign: 'center',
    },
});