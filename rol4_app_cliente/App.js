
import React, { useState, useRef } from 'react';
import { View, ScrollView, StyleSheet, Alert } from 'react-native';

import PilaEnlazada from './src/estructuras/PilaEnlazada';
import BandejaAvisos from './src/components/BandejaAvisos';
import { importarArchivo } from './src/utilidades/ImportarDatos';

import Inicio from './src/screens/Inicio';
import ElegirServicio from './src/screens/ElegirServicio';
import MiTurno from './src/screens/MiTurno';
import MiReceta from './src/screens/MiReceta';
import Historial from './src/screens/Historial';

export default function App() {
  const pila = useRef(null);

  if (pila.current === null) {
    pila.current = new PilaEnlazada();
    pila.current.push('Inicio');
  }

  const [pantallaActual, setPantallaActual] = useState('Inicio');

  // Datos importados de los archivos TXT
  const [servicios, setServicios] = useState([]);
  const [turnos, setTurnos] = useState([]);
  const [recetas, setRecetas] = useState([]);
  const [atendidos, setAtendidos] = useState([]);
  // Controla que archivos se han importado correctamente
const [archivosImportados, setArchivosImportados] = useState({
  'servicios.txt': false,
  'turnos.txt': false,
  'recetas.txt': false,
  'atendidos.txt': false,
});
  // Identifica los turnos que ya fueron atendidos
const idsAtendidos = new Set(
  atendidos.map(registro => registro.id)
);

// Obtiene unicamente los turnos pendientes
const turnosPendientes = turnos.filter(registro =>
  !idsAtendidos.has(registro.id)
);
  // Actualiza el paciente y restablece el servicio seleccionado
function cambiarPaciente(nombre) {
  setPaciente(nombre);
  setServicioSeleccionado(null);
}
  // Datos del paciente y servicio seleccionado
  const [paciente, setPaciente] = useState('');
  const [servicioSeleccionado, setServicioSeleccionado] = useState(null);

  // Importa los archivos y almacena sus registros
  async function cargarArchivo(nombre) {
    try {
      const datos = await importarArchivo(nombre);

      if (datos === null) {
        return;
      }

      switch (nombre) {
        case 'servicios.txt':
          setServicios(datos);
          break;

        case 'turnos.txt':
          setTurnos(datos);
          break;

        case 'recetas.txt':
          setRecetas(datos);
          break;

        case 'atendidos.txt':
          setAtendidos(datos);
          break;
      }
        // Marca el archivo como importado correctamente
setArchivosImportados(anteriores => ({
  ...anteriores,
  [nombre]: true,
}));
      Alert.alert(
        'Importación exitosa',
        `${nombre}: ${datos.length} registros importados.`
      );
    } catch (error) {
      Alert.alert('Error de importación', error.message);
    }
  }

  // Abre una nueva pantalla
  function navegar(pantalla) {
    pila.current.push(pantalla);
    setPantallaActual(pila.current.peek());
  }

  // Regresa a la pantalla anterior
  function atras() {
    if (pila.current.tamano() > 1) {
      pila.current.pop();
      setPantallaActual(pila.current.peek());
    }
  }

  // Determina la pantalla que se debe mostrar
  function renderizarPantalla() {
    switch (pantallaActual) {
      case 'Inicio':
  return (
    <Inicio
      navegar={navegar}
      cargarArchivo={cargarArchivo}
      paciente={paciente}
      setPaciente={cambiarPaciente}
      servicios={servicios}
      turnos={turnosPendientes}
      recetas={recetas}
      atendidos={atendidos}
      archivosImportados={archivosImportados}
      cantidadTurnosImportados={turnos.length}
    />
  );

      case 'ElegirServicio':
        return (
          <ElegirServicio
            navegar={navegar}
            atras={atras}
            servicios={servicios}
            setServicioSeleccionado={setServicioSeleccionado}
          />
        );

      case 'MiTurno':
  return (
    <MiTurno
      navegar={navegar}
      atras={atras}
      paciente={paciente}
      turnos={turnosPendientes}
      servicios={servicios}
      servicioSeleccionado={servicioSeleccionado}
    />
  );

      case 'MiReceta':
        return (
          <MiReceta
            navegar={navegar}
            atras={atras}
            paciente={paciente}
            recetas={recetas}
          />
        );

      case 'Historial':
        return (
          <Historial
            navegar={navegar}
            atras={atras}
            paciente={paciente}
            atendidos={atendidos}
          />
        );

      default:
        return <Inicio navegar={navegar} />;
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.pantalla}>
        {renderizarPantalla()}
      </View>

      <BandejaAvisos
  paciente={paciente}
  turnos={turnosPendientes}
  recetas={recetas}
  atendidos={atendidos}
  servicioSeleccionado={servicioSeleccionado}
/>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
    gap: 20,
  },
  pantalla: {
    width: '100%',
    minHeight: 150,
  },
});
