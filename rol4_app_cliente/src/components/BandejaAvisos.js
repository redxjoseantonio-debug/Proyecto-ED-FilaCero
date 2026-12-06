import React, { useState, useRef } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import ColaEnlazada from '../estructuras/ColaEnlazada';

export default function BandejaAvisos() {
  const cola = useRef(null);

  if (cola.current === null) {
    cola.current = new ColaEnlazada();
  }

  const [avisos, setAvisos] = useState([]);
  const [ultimoAviso, setUltimoAviso] = useState('');

  // Agrega un aviso al final de la cola
  function agregarAviso(aviso) {
    cola.current.enqueue(aviso);
    setAvisos(cola.current.mostrar());
  }

  // Retira el primer aviso de la cola
  function atenderAviso() {
    if (!cola.current.estaVacia()) {
      const aviso = cola.current.dequeue();
      setUltimoAviso(aviso);
      setAvisos(cola.current.mostrar());
    }
  }

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Bandeja de avisos</Text>

      <Text>Avisos pendientes: {avisos.length}</Text>

      {avisos.length === 0 ? (
        <Text>No hay avisos pendientes</Text>
      ) : (
        avisos.map((aviso, index) => (
          <Text key={index} style={styles.aviso}>
            {index + 1}. {aviso}
          </Text>
        ))
      )}

      <Button
        title="Atender primer aviso"
        onPress={atenderAviso}
        disabled={avisos.length === 0}
      />

      {ultimoAviso !== '' && (
        <Text>Ultimo aviso atendido: {ultimoAviso}</Text>
      )}

      <Text style={styles.subtitulo}>Simular avisos</Text>

      <Button
        title="Faltan 3"
        onPress={() => agregarAviso('Faltan 3')}
      />

      <Button
        title="Es tu turno"
        onPress={() => agregarAviso('Es tu turno')}
      />

      <Button
        title="Tu receta está lista"
        onPress={() => agregarAviso('Tu receta esta lista')}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    width: '90%',
    padding: 15,
    gap: 10,
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 8,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  aviso: {
    backgroundColor: '#eeeeee',
    padding: 10,
    borderRadius: 5,
  },
});