
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colores, estilos } from '../estilos/Tema';

export default function MiReceta({
  atras,
  paciente,
  recetas,
}) {

  // Normaliza los textos para realizar comparaciones
  function normalizar(texto) {
    return texto.trim().toLowerCase();
  }

  // Busca todas las recetas correspondientes al paciente
  const recetasPaciente = recetas.filter(registro =>
    normalizar(registro.paciente) === normalizar(paciente)
  );

  return (
    <View style={estilos.pantalla}>

      <View style={estilos.encabezado}>
        <Text style={estilos.marca}>FILA CERO</Text>

        <Text style={estilos.titulo}>Mi receta</Text>

        <Text style={estilos.subtitulo}>
          Consulta tus indicaciones médicas.
        </Text>
      </View>

      <Text style={estilos.seccion}>
        Información del paciente
      </Text>

      <View style={estilos.tarjeta}>
        <Text style={local.nombre}>{paciente}</Text>

        <Text style={estilos.textoSecundario}>
          Recetas disponibles: {recetasPaciente.length}
        </Text>
      </View>

      {recetasPaciente.length === 0 ? (
        <View style={estilos.tarjeta}>
          <Text style={local.nombre}>
            No hay recetas disponibles
          </Text>

          <Text style={estilos.textoSecundario}>
            Verifica que hayas importado recetas.txt
            y que el nombre del paciente sea correcto.
          </Text>
        </View>
      ) : (
        <>
          <View style={local.disponible}>
            <Text style={local.textoDisponible}>
              Receta disponible
            </Text>
          </View>

          <Text style={estilos.seccion}>
            Información de la receta
          </Text>

          {recetasPaciente.map(receta => (
            <View
              key={receta.id_receta}
              style={estilos.tarjeta}
            >

              <View style={local.fila}>
                <Text style={local.nombre}>
                  Receta {receta.id_receta}
                </Text>

                <Text style={estilos.textoSecundario}>
                  {receta.id_turno}
                </Text>
              </View>

              <Text style={estilos.textoSecundario}>
                Fecha: {receta.fecha}
              </Text>

              <View style={local.separador} />

              <Text style={local.etiqueta}>
                Diagnóstico
              </Text>

              <Text style={local.nombre}>
                {receta.diagnostico}
              </Text>

              <View style={local.separador} />

              <Text style={local.etiqueta}>
                Medicamento
              </Text>

              <Text style={local.nombre}>
                {receta.medicamento}
              </Text>

              <Text style={local.etiqueta}>
                Dosis
              </Text>

              <Text style={estilos.texto}>
                {receta.dosis}
              </Text>

              <View style={local.indicaciones}>
                <Text style={local.textoDisponible}>
                  Indicaciones médicas
                </Text>

                <Text style={estilos.texto}>
                  {receta.indicaciones}
                </Text>
              </View>

            </View>
          ))}
        </>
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
  nombre: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colores.texto,
  },
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  disponible: {
    backgroundColor: colores.turquesaClaro,
    padding: 14,
    borderRadius: 10,
  },
  textoDisponible: {
    color: colores.turquesa,
    fontWeight: 'bold',
    fontSize: 14,
  },
  etiqueta: {
    color: colores.textoSecundario,
    fontSize: 13,
    marginTop: 5,
  },
  separador: {
    height: 1,
    backgroundColor: colores.borde,
    marginVertical: 6,
  },
  indicaciones: {
    backgroundColor: colores.turquesaClaro,
    padding: 14,
    borderRadius: 8,
    gap: 8,
    marginTop: 8,
  },
});
