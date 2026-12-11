
import React from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { colores, estilos } from '../estilos/Tema';

export default function Inicio({
  navegar,
  cargarArchivo,
  paciente,
  setPaciente,
  servicios,
  turnos,
  recetas,
  atendidos,
  archivosImportados,
  cantidadTurnosImportados,
}) {

  function normalizar(texto) {
    return texto.trim().toLowerCase();
  }

  const identificado = paciente.trim() !== '';

  // Busca el turno pendiente del paciente
  const turnoPaciente = identificado
    ? turnos.find(registro =>
        normalizar(registro.paciente) === normalizar(paciente)
      )
    : null;

  // Cuenta las recetas del paciente
  const recetasPaciente = identificado
    ? recetas.filter(registro =>
        normalizar(registro.paciente) === normalizar(paciente)
      )
    : [];

  // Opciones del menú principal
  const opciones = [
    {
      titulo: 'Elegir servicio',
      descripcion: 'Consulta los servicios disponibles',
      pantalla: 'ElegirServicio',
      simbolo: '+',
    },
    {
      titulo: 'Mi turno',
      descripcion: 'Revisa tu posición en la fila',
      pantalla: 'MiTurno',
      simbolo: '#',
    },
    {
      titulo: 'Mi receta',
      descripcion: 'Consulta tus indicaciones médicas',
      pantalla: 'MiReceta',
      simbolo: 'Rx',
    },
    {
      titulo: 'Historial',
      descripcion: 'Revisa tus atenciones anteriores',
      pantalla: 'Historial',
      simbolo: 'H',
    },
  ];

  // Archivos disponibles para importar
  const archivos = [
    {
      nombre: 'servicios.txt',
      cantidad: servicios.length,
      importado: archivosImportados['servicios.txt'],
    },
    {
      nombre: 'turnos.txt',
      cantidad: cantidadTurnosImportados,
      importado: archivosImportados['turnos.txt'],
    },
    {
      nombre: 'recetas.txt',
      cantidad: recetas.length,
      importado: archivosImportados['recetas.txt'],
    },
    {
      nombre: 'atendidos.txt',
      cantidad: atendidos.length,
      importado: archivosImportados['atendidos.txt'],
    },
  ];

  return (
    <View style={estilos.pantalla}>

      <View style={estilos.encabezado}>
        <Text style={estilos.marca}>FILA CERO</Text>

        <Text style={estilos.titulo}>
          Portal del paciente
        </Text>

        <Text style={estilos.subtitulo}>
          Tu atención médica, sin filas innecesarias.
        </Text>

        <View style={local.bienvenida}>
          <Text style={local.textoBienvenida}>
            {identificado
              ? `Bienvenido, ${paciente}`
              : 'Bienvenido a FilaCero'}
          </Text>
        </View>
      </View>

      <Text style={estilos.seccion}>
        Resumen general
      </Text>

      <View style={local.fila}>
        <View style={[estilos.tarjeta, local.resumen]}>
          <Text style={local.valor}>
            {turnoPaciente ? turnoPaciente.id : 'N/D'}
          </Text>

          <Text style={estilos.textoSecundario}>
            Mi turno
          </Text>
        </View>

        <View style={[estilos.tarjeta, local.resumen]}>
          <Text style={local.valor}>
            {recetasPaciente.length}
          </Text>

          <Text style={estilos.textoSecundario}>
            Recetas disponibles
          </Text>
        </View>
      </View>

      <Text style={estilos.seccion}>
        Identificación del paciente
      </Text>

      <View style={estilos.tarjeta}>
        <Text style={estilos.texto}>
          Nombre completo
        </Text>

        <TextInput
          style={estilos.entrada}
          placeholder="Ingrese su nombre completo"
          placeholderTextColor={colores.textoSecundario}
          value={paciente}
          onChangeText={setPaciente}
          autoCapitalize="words"
        />

        <Text style={estilos.textoSecundario}>
          Ingresa tu nombre para consultar tus registros.
        </Text>
      </View>

      <Text style={estilos.seccion}>
        Menú del paciente
      </Text>

      {!identificado && (
        <Text style={estilos.textoSecundario}>
          Ingresa tu nombre para habilitar las opciones.
        </Text>
      )}

      {opciones.map(opcion => (
        <TouchableOpacity
          key={opcion.pantalla}
          style={[
            estilos.tarjeta,
            local.opcion,
            !identificado && local.opcionDeshabilitada,
          ]}
          disabled={!identificado}
          onPress={() => navegar(opcion.pantalla)}
        >

          <View style={local.simbolo}>
            <Text style={local.textoSimbolo}>
              {opcion.simbolo}
            </Text>
          </View>

          <View style={local.contenidoOpcion}>
            <Text style={local.nombreOpcion}>
              {opcion.titulo}
            </Text>

            <Text style={estilos.textoSecundario}>
              {opcion.descripcion}
            </Text>
          </View>

          <Text style={local.flecha}>›</Text>

        </TouchableOpacity>
      ))}

      <Text style={estilos.seccion}>
        Gestión de datos
      </Text>

      <Text style={estilos.textoSecundario}>
        Importa los archivos del consultorio para
        actualizar la información.
      </Text>

      {archivos.map(archivo => (
        <View
          key={archivo.nombre}
          style={estilos.tarjeta}
        >

          <View style={local.fila}>
            <Text style={local.nombreOpcion}>
              {archivo.nombre}
            </Text>

            <Text
              style={[
                local.estadoArchivo,
                {
                  color: archivo.importado
                    ? colores.exito
                    : colores.textoSecundario,
                },
              ]}
            >
              {archivo.importado
                ? 'Importado'
                : 'Sin importar'}
            </Text>
          </View>

          <Text style={estilos.textoSecundario}>
            Registros importados: {archivo.cantidad}
          </Text>

          {archivo.nombre === 'turnos.txt' &&
            archivo.importado && (
              <Text style={estilos.textoSecundario}>
                Turnos pendientes: {turnos.length}
              </Text>
            )}

          <TouchableOpacity
            style={
              archivo.importado
                ? estilos.botonSecundario
                : estilos.boton
            }
            onPress={() => cargarArchivo(archivo.nombre)}
          >
            <Text style={estilos.textoBoton}>
              {archivo.importado
                ? 'Actualizar archivo'
                : 'Importar archivo'}
            </Text>
          </TouchableOpacity>

        </View>
      ))}

    </View>
  );
}

const local = StyleSheet.create({
  bienvenida: {
    backgroundColor: 'rgba(255,255,255,0.10)',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
  },
  textoBienvenida: {
    color: colores.blanco,
    fontSize: 14,
    fontWeight: 'bold',
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  resumen: {
    flex: 1,
    alignSelf: 'stretch',
  },
  valor: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colores.primario,
  },
  opcion: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  opcionDeshabilitada: {
    opacity: 0.45,
  },
  simbolo: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: colores.turquesaClaro,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSimbolo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colores.turquesa,
  },
  contenidoOpcion: {
    flex: 1,
    gap: 4,
  },
  nombreOpcion: {
    fontSize: 15,
    fontWeight: 'bold',
    color: colores.texto,
  },
  flecha: {
    fontSize: 28,
    color: colores.textoSecundario,
  },
  estadoArchivo: {
    fontSize: 12,
    fontWeight: 'bold',
  },
});
