
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores, estilos } from '../estilos/Tema';

export default function Historial({
  atras,
  paciente,
  atendidos,
}) {

  // Normaliza los nombres para realizar comparaciones
  function normalizar(texto) {
    return texto.trim().toLowerCase();
  }

  // Busca las atenciones correspondientes al paciente
  const historialPaciente = atendidos.filter(registro =>
    normalizar(registro.paciente) === normalizar(paciente)
  );

  // Convierte una hora en minutos
  function convertirMinutos(hora) {
    if (!/^\d{2}:\d{2}$/.test(hora)) {
      return null;
    }

    const [horas, minutos] = hora.split(':').map(Number);

    if (horas > 23 || minutos > 59) {
      return null;
    }

    return horas * 60 + minutos;
  }

  // Calcula el tiempo de espera de una atención
  function calcularEspera(llegada, atencion) {
    const inicio = convertirMinutos(llegada);
    const fin = convertirMinutos(atencion);

    if (inicio === null || fin === null || fin < inicio) {
      return 'N/D';
    }

    return `${fin - inicio} min`;
  }

  return (
    <View style={estilos.pantalla}>

      <View style={estilos.encabezado}>
        <Text style={estilos.marca}>FILA CERO</Text>

        <Text style={estilos.titulo}>Historial</Text>

        <Text style={estilos.subtitulo}>
          Consulta tus atenciones anteriores.
        </Text>
      </View>

      <Text style={estilos.seccion}>
        Resumen general
      </Text>

      <View style={local.fila}>

        <View style={[estilos.tarjeta, local.resumen]}>
          <Text style={local.valor}>
            {historialPaciente.length}
          </Text>

          <Text style={estilos.textoSecundario}>
            Atenciones registradas
          </Text>
        </View>

        <View style={[estilos.tarjeta, local.resumen]}>
          <Text style={local.nombre}>
            {paciente}
          </Text>

          <Text style={estilos.textoSecundario}>
            Paciente
          </Text>
        </View>

      </View>

      <Text style={estilos.seccion}>
        Historial de atenciones
      </Text>

      {historialPaciente.length === 0 ? (
        <View style={estilos.tarjeta}>
          <Text style={local.nombre}>
            No hay atenciones registradas
          </Text>

          <Text style={estilos.textoSecundario}>
            Verifica que hayas importado atendidos.txt
            y que el nombre del paciente sea correcto.
          </Text>
        </View>
      ) : (
        historialPaciente.map((registro, index) => (
          <View
            key={`${registro.id}-${index}`}
            style={estilos.tarjeta}
          >

            <View style={local.fila}>
              <Text style={local.nombre}>
                {registro.servicio}
              </Text>

              <Text style={local.estado}>
                Atendido
              </Text>
            </View>

            <Text style={estilos.textoSecundario}>
              Turno: {registro.id}
            </Text>

            <View style={local.separador} />

            <Text style={estilos.texto}>
              Paciente: {registro.paciente}
            </Text>

            <Text style={estilos.texto}>
              Hora de llegada: {registro.hora_llegada}
            </Text>

            <Text style={estilos.texto}>
              Hora de atención: {registro.hora_atencion}
            </Text>

            <View style={local.espera}>
              <Text style={estilos.textoSecundario}>
                Tiempo de espera
              </Text>

              <Text style={local.valorEspera}>
                {calcularEspera(
                  registro.hora_llegada,
                  registro.hora_atencion
                )}
              </Text>
            </View>

          </View>
        ))
      )}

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
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  resumen: {
    flex: 1,
    alignSelf: 'stretch',
    justifyContent: 'center',
  },
  valor: {
    fontSize: 30,
    fontWeight: 'bold',
    color: colores.primario,
  },
  nombre: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colores.texto,
  },
  estado: {
    color: colores.turquesa,
    backgroundColor: colores.turquesaClaro,
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 6,
  },
  separador: {
    height: 1,
    backgroundColor: colores.borde,
    marginVertical: 5,
  },
  espera: {
    backgroundColor: colores.turquesaClaro,
    padding: 14,
    borderRadius: 8,
    gap: 5,
    marginTop: 8,
  },
  valorEspera: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colores.turquesa,
  },
});
