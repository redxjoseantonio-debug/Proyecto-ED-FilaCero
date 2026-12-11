import React, { useState } from 'react';
import { View, Text, Button, ScrollView } from 'react-native';
import { importarArchivo } from '../utilidades/ImportarDatos';

export default function PruebaImportacion() {
  const [registros, setRegistros] = useState([]);
  const [mensaje, setMensaje] = useState('');

  async function probarImportacion() {
    try {
      const datos = await importarArchivo('turnos.txt');

      if (datos === null) {
        setMensaje('Importación cancelada');
        return;
      }

      setRegistros(datos);
      setMensaje('Archivo importado correctamente');

      console.log('REGISTROS IMPORTADOS:', datos.length);
      console.log(datos);
    } catch (error) {
      setMensaje(error.message);
      console.log('ERROR:', error.message);
    }
  }

  return (
    <ScrollView contentContainerStyle={{ padding: 30, paddingTop: 60 }}>
      <Text>Prueba de importación de archivos</Text>

      <Button
        title="Importar turnos.txt"
        onPress={probarImportacion}
      />

      <Text>{mensaje}</Text>
      <Text>Registros importados: {registros.length}</Text>

      {registros.map((turno, index) => (
        <View key={index} style={{ padding: 10 }}>
          <Text>ID: {turno.id}</Text>
          <Text>Paciente: {turno.paciente}</Text>
          <Text>Servicio: {turno.servicio}</Text>
          <Text>Hora: {turno.hora_llegada}</Text>
        </View>
      ))}
    </ScrollView>
  );
}