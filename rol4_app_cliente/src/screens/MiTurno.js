
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores, estilos } from '../estilos/Tema';

export default function MiTurno({
  navegar,
  atras,
  paciente,
  turnos,
  servicios,
  servicioSeleccionado,
}) {

  // Normaliza los textos para realizar comparaciones
  function normalizar(texto) {
    return texto.trim().toLowerCase();
  }

  // Busca el turno correspondiente al paciente
  const turno = turnos.find(registro =>
    normalizar(registro.paciente) === normalizar(paciente) &&
    (
      servicioSeleccionado === null ||
      normalizar(registro.servicio) ===
      normalizar(servicioSeleccionado.servicio)
    )
  );
  const servicioActual = turno
  ? (
      servicioSeleccionado ||
      servicios.find(registro =>
        normalizar(registro.servicio) ===
        normalizar(turno.servicio) &&
        normalizar(registro.estado) === 'abierto'
      )
    )
  : null;
  let pacientesDelante = 0;
  let esperaEstimada = null;

  if (turno) {

    // Obtiene los turnos del mismo tipo de servicio
    const filaServicio = turnos.filter(registro =>
      normalizar(registro.servicio) ===
      normalizar(turno.servicio)
    );

    // Calcula la cantidad de pacientes anteriores
    pacientesDelante = filaServicio.findIndex(
      registro => registro.id === turno.id
    );

    // Calcula el tiempo estimado de espera
    if (servicioActual) {
  const minutos = Number(
    servicioActual.minutos_promedio
  );

      if (Number.isFinite(minutos) && minutos > 0) {
        esperaEstimada = pacientesDelante * minutos;
      }
    }
  }

  return (
    <View style={estilos.pantalla}>

      <View style={estilos.encabezado}>
        <Text style={estilos.marca}>FILA CERO</Text>

        <Text style={estilos.titulo}>Mi turno</Text>

        <Text style={estilos.subtitulo}>
          Consulta el estado de tu atención.
        </Text>
      </View>

      {!turno ? (
        <View style={estilos.tarjeta}>
          <Text style={local.nombre}>
            No se encontró un turno
          </Text>

          <Text style={estilos.texto}>
            Paciente: {paciente}
          </Text>

          <Text style={estilos.textoSecundario}>
            Verifica que hayas importado turnos.txt
            y seleccionado el servicio correspondiente.
          </Text>
        </View>
      ) : (
        <>
          <View style={estilos.tarjeta}>
            <Text style={local.centrado}>
              Tu número de turno
            </Text>

            <Text style={local.numeroTurno}>
              {turno.id}
            </Text>

            <Text style={local.nombreCentrado}>
              {turno.paciente}
            </Text>

            <View style={local.estado}>
              <Text style={local.textoEstado}>
                {pacientesDelante === 0
                  ? 'Es tu turno'
                  : 'En espera'}
              </Text>
            </View>
          </View>

          <View style={local.fila}>

            <View style={[estilos.tarjeta, local.resumen]}>
              <Text style={local.valor}>
                {pacientesDelante}
              </Text>

              <Text style={estilos.textoSecundario}>
                Pacientes delante
              </Text>
            </View>

            <View style={[estilos.tarjeta, local.resumen]}>
              <Text style={local.valor}>
                {esperaEstimada === null
                  ? 'N/D'
                  : `${esperaEstimada} min`}
              </Text>

              <Text style={estilos.textoSecundario}>
                Espera estimada
              </Text>
            </View>

          </View>

          <Text style={estilos.seccion}>
            Información del turno
          </Text>

          <View style={estilos.tarjeta}>
            <Text style={estilos.texto}>
              Servicio: {turno.servicio}
            </Text>

            <Text style={estilos.texto}>
              Hora de llegada: {turno.hora_llegada}
            </Text>

            <Text style={estilos.texto}>
              Posición en la fila: {pacientesDelante + 1}
            </Text>

            {servicioActual && (
  <Text style={estilos.texto}>
    Atención promedio: {
      servicioActual.minutos_promedio
    } minutos
  </Text>
)}

            {esperaEstimada === null && (
              <Text style={estilos.textoSecundario}>
                Selecciona un servicio para calcular
                el tiempo estimado de espera.
              </Text>
            )}
          </View>
        </>
      )}

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navegar('ElegirServicio')}
      >
        <Text style={estilos.textoBoton}>
          Elegir servicio
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navegar('MiReceta')}
      >
        <Text style={estilos.textoBoton}>
          Mi receta
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.boton}
        onPress={() => navegar('Historial')}
      >
        <Text style={estilos.textoBoton}>
          Historial
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={estilos.botonSecundario}
        onPress={atras}
      >
        <Text style={estilos.textoBoton}>
          Atrás
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const local = StyleSheet.create({
  centrado: {
    textAlign: 'center',
    color: colores.textoSecundario,
    fontSize: 14,
  },
  numeroTurno: {
    fontSize: 42,
    fontWeight: 'bold',
    color: colores.primario,
    textAlign: 'center',
  },
  nombre: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
  },
  nombreCentrado: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
    textAlign: 'center',
  },
  estado: {
    backgroundColor: colores.turquesaClaro,
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  textoEstado: {
    color: colores.turquesa,
    fontWeight: 'bold',
  },
  fila: {
    flexDirection: 'row',
    gap: 10,
  },
  resumen: {
    flex: 1,
  },
  valor: {
    fontSize: 28,
    fontWeight: 'bold',
    color: colores.primario,
  },
});
