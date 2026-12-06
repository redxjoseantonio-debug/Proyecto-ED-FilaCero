import React, { useState, useRef } from 'react';
import { View, ScrollView, StyleSheet } from 'react-native';

import PilaEnlazada from './src/estructuras/PilaEnlazada';
import BandejaAvisos from './src/components/BandejaAvisos';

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
        return <Inicio navegar={navegar} />;

      case 'ElegirServicio':
        return <ElegirServicio navegar={navegar} atras={atras} />;

      case 'MiTurno':
        return <MiTurno navegar={navegar} atras={atras} />;

      case 'MiReceta':
        return <MiReceta navegar={navegar} atras={atras} />;

      case 'Historial':
        return <Historial navegar={navegar} atras={atras} />;

      default:
        return <Inicio navegar={navegar} />;
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.contenedor}>
      <View style={styles.pantalla}>
        {renderizarPantalla()}
      </View>

      <BandejaAvisos />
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