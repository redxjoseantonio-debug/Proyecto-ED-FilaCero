
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores, estilos } from '../estilos/Tema';

export default function ElegirServicio({
  navegar,
  atras,
  servicios,
  setServicioSeleccionado,
}) {

  // Guarda el servicio seleccionado y abre Mi turno
  function seleccionarServicio(servicio) {
    setServicioSeleccionado(servicio);
    navegar('MiTurno');
  }

  return (
    <View style={estilos.pantalla}>

      <View style={estilos.encabezado}>
        <Text style={estilos.marca}>FILA CERO</Text>
        <Text style={estilos.titulo}>Elegir servicio</Text>
        <Text style={estilos.subtitulo}>
          Consulta los servicios del consultorio.
        </Text>
      </View>

      <Text style={estilos.seccion}>
        Servicios del consultorio
      </Text>

      <Text style={estilos.textoSecundario}>
        Servicios registrados: {servicios.length}
      </Text>

      {servicios.length === 0 ? (
        <View style={estilos.tarjeta}>
          <Text style={estilos.texto}>
            No hay servicios cargados.
          </Text>

          <Text style={estilos.textoSecundario}>
            Regresa al inicio e importa servicios.txt.
          </Text>
        </View>
      ) : (
        servicios.map(servicio => {
          const disponible =
            servicio.estado.trim().toLowerCase() === 'abierto';

          return (
            <View
              key={servicio.id_servicio}
              style={estilos.tarjeta}
            >
              <View style={local.fila}>
                <Text style={local.nombre}>
                  {servicio.servicio}
                </Text>

                <Text
                  style={[
                    local.estado,
                    {
                      color: disponible
                        ? colores.exito
                        : colores.error,
                      backgroundColor: disponible
                        ? colores.turquesaClaro
                        : '#FDECEC',
                    },
                  ]}
                >
                  {servicio.estado}
                </Text>
              </View>

              <Text style={estilos.textoSecundario}>
                {servicio.id_servicio}
              </Text>

              <View style={local.separador} />

              <Text style={estilos.texto}>
                Médico: {servicio.medico}
              </Text>

              <Text style={estilos.texto}>
                Consultorio: {servicio.consultorio}
              </Text>

              <Text style={estilos.texto}>
                Horario: {servicio.hora_inicio} - {servicio.hora_fin}
              </Text>

              <Text style={estilos.texto}>
                Atención promedio: {servicio.minutos_promedio} minutos
              </Text>

              <TouchableOpacity
                style={[
                  estilos.boton,
                  !disponible && estilos.botonDeshabilitado,
                ]}
                disabled={!disponible}
                onPress={() => seleccionarServicio(servicio)}
              >
                <Text style={estilos.textoBoton}>
                  {disponible
                    ? 'Seleccionar servicio'
                    : 'Servicio no disponible'}
                </Text>
              </TouchableOpacity>
            </View>
          );
        })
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
    gap: 8,
  },
  nombre: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
  },
  estado: {
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  separador: {
    height: 1,
    backgroundColor: colores.borde,
    marginVertical: 5,
  },
});
