import React from 'react';
import { View, Text, Button } from 'react-native';

export default function ElegirServicio({ navegar, atras }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Elegir servicio</Text>

      <Button
        title="Solicitar turno"
        onPress={() => navegar('MiTurno')}
      />

      <Button
        title="Atrás"
        onPress={atras}
      />
    </View>
  );
}