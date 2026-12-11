
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import ColaEnlazada from '../estructuras/ColaEnlazada';
import { colores, estilos } from '../estilos/Tema';

export default function BandejaAvisos({
  paciente,
  turnos,
  recetas,
  atendidos,
  servicioSeleccionado,
}) {
  const cola = useRef(null);

  if (cola.current === null) {
    cola.current = new ColaEnlazada();
  }

  const [avisos, setAvisos] = useState([]);
  const [ultimoAviso, setUltimoAviso] = useState('');

  // Registra los avisos generados para evitar duplicados
  const avisosGenerados = useRef(new Set());
  const pacienteAnterior = useRef('');

  // Normaliza los textos para realizar comparaciones
  function normalizar(texto) {
    return texto.trim().toLowerCase();
  }

  // Genera avisos cuando cambian los datos importados
  useEffect(() => {
    const nombre = normalizar(paciente);

    // Limpia la bandeja cuando cambia el paciente
    if (pacienteAnterior.current !== nombre) {
      cola.current = new ColaEnlazada();
      avisosGenerados.current.clear();
      pacienteAnterior.current = nombre;

      setAvisos([]);
      setUltimoAviso('');
    }

    if (nombre === '') {
      return;
    }

    // Agrega un aviso automático sin repetirlo
    function generarAviso(clave, mensaje) {
      if (!avisosGenerados.current.has(clave)) {
        cola.current.enqueue(mensaje);
        avisosGenerados.current.add(clave);
      }
    }

    // Identifica los turnos que ya fueron atendidos
    const idsAtendidos = new Set(
      atendidos.map(registro => registro.id)
    );

    // Obtiene únicamente los turnos pendientes
    const pendientes = turnos.filter(registro =>
      !idsAtendidos.has(registro.id)
    );

    // Busca el turno pendiente del paciente
    const turno = pendientes.find(registro =>
      normalizar(registro.paciente) === nombre &&
      (
        !servicioSeleccionado ||
        normalizar(registro.servicio) ===
        normalizar(servicioSeleccionado.servicio)
      )
    );

    if (turno) {
      // Obtiene la fila del mismo tipo de servicio
      const filaServicio = pendientes.filter(registro =>
        normalizar(registro.servicio) ===
        normalizar(turno.servicio)
      );

      const pacientesDelante = filaServicio.findIndex(
        registro => registro.id === turno.id
      );

      if (pacientesDelante === 3) {
        generarAviso(
          `${turno.id}-faltan3`,
          'Faltan 3'
        );
      }

      if (pacientesDelante === 0) {
        generarAviso(
          `${turno.id}-turno`,
          'Es tu turno'
        );
      }
    }

    // Busca las recetas correspondientes al paciente
    const recetasPaciente = recetas.filter(registro =>
      normalizar(registro.paciente) === nombre
    );

    recetasPaciente.forEach(receta => {
      generarAviso(
        `${receta.id_receta}-receta`,
        'Tu receta está lista'
      );
    });

    // Actualiza la representación visual de la cola
    setAvisos(cola.current.mostrar());

  }, [
    paciente,
    turnos,
    recetas,
    atendidos,
    servicioSeleccionado,
  ]);

  // Retira el primer aviso de la cola
  function atenderAviso() {
    if (!cola.current.estaVacia()) {
      const aviso = cola.current.dequeue();

      setUltimoAviso(aviso);
      setAvisos(cola.current.mostrar());
    }
  }

  // Información visual de cada tipo de aviso
  const tiposAvisos = [
    {
      titulo: 'Faltan 3',
      descripcion: 'Tu turno se aproxima.',
      simbolo: '3',
    },
    {
      titulo: 'Es tu turno',
      descripcion: 'Puedes pasar a consulta.',
      simbolo: '!',
    },
    {
      titulo: 'Tu receta está lista',
      descripcion: 'Consulta tus indicaciones médicas.',
      simbolo: 'Rx',
    },
  ];

  return (
    <View style={local.contenedor}>

      <View style={local.encabezado}>
        <View style={local.simbolo}>
          <Text style={local.textoSimbolo}>!</Text>
        </View>

        <View style={local.contenido}>
          <Text style={local.titulo}>
            Bandeja de avisos
          </Text>

          <Text style={estilos.textoSecundario}>
            Notificaciones del paciente
          </Text>
        </View>

        <View style={local.contador}>
          <Text style={local.numero}>
            {avisos.length}
          </Text>
        </View>
      </View>

      <View style={local.separador} />

      <Text style={estilos.textoSecundario}>
        Avisos pendientes: {avisos.length}
      </Text>

      {avisos.length === 0 ? (
        <View style={local.vacio}>
          <Text style={estilos.texto}>
            No hay avisos pendientes
          </Text>

          <Text style={estilos.textoSecundario}>
            Las nuevas notificaciones aparecerán aquí.
          </Text>
        </View>
      ) : (
        avisos.map((aviso, index) => {
          const tipo = tiposAvisos.find(
            registro => registro.titulo === aviso
          );

          return (
            <View key={index} style={local.aviso}>

              <View style={local.simbolo}>
                <Text style={local.textoSimbolo}>
                  {tipo ? tipo.simbolo : '!'}
                </Text>
              </View>

              <View style={local.contenido}>
                <Text style={local.nombreAviso}>
                  {aviso}
                </Text>

                <Text style={estilos.textoSecundario}>
                  {tipo ? tipo.descripcion : ''}
                </Text>
              </View>

              <Text style={estilos.textoSecundario}>
                #{index + 1}
              </Text>

            </View>
          );
        })
      )}

      <TouchableOpacity
        style={[
          estilos.boton,
          avisos.length === 0 &&
            estilos.botonDeshabilitado,
        ]}
        onPress={atenderAviso}
        disabled={avisos.length === 0}
      >
        <Text style={estilos.textoBoton}>
          Atender primer aviso
        </Text>
      </TouchableOpacity>

      {ultimoAviso !== '' && (
        <View style={local.atendido}>
          <Text style={local.textoAtendido}>
            Último aviso atendido
          </Text>

          <Text style={estilos.texto}>
            {ultimoAviso}
          </Text>
        </View>
      )}

    </View>
  );
}

const local = StyleSheet.create({
  contenedor: {
    width: '92%',
    backgroundColor: colores.blanco,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: 12,
    padding: 16,
    gap: 12,
    marginBottom: 20,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.texto,
  },
  contenido: {
    flex: 1,
    gap: 4,
  },
  simbolo: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colores.turquesaClaro,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textoSimbolo: {
    fontSize: 19,
    fontWeight: 'bold',
    color: colores.turquesa,
  },
  contador: {
    minWidth: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colores.turquesaClaro,
    justifyContent: 'center',
    alignItems: 'center',
  },
  numero: {
    fontSize: 18,
    fontWeight: 'bold',
    color: colores.turquesa,
  },
  separador: {
    height: 1,
    backgroundColor: colores.borde,
    marginVertical: 4,
  },
  vacio: {
    backgroundColor: colores.fondo,
    padding: 14,
    borderRadius: 8,
    gap: 6,
  },
  aviso: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colores.fondo,
    padding: 12,
    borderRadius: 8,
    gap: 10,
  },
  nombreAviso: {
    fontSize: 14,
    fontWeight: 'bold',
    color: colores.texto,
  },
  atendido: {
    backgroundColor: colores.turquesaClaro,
    padding: 12,
    borderRadius: 8,
    gap: 5,
  },
  textoAtendido: {
    color: colores.turquesa,
    fontWeight: 'bold',
  },
});
