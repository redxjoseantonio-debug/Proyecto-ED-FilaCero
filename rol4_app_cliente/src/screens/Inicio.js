import React from 'react';
import { View, Text, Button } from 'react-native';

export default function Inicio({ navegar }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>FilaCero - Inicio</Text>

      <Button
        title="Elegir servicio"
        onPress={() => navegar('ElegirServicio')}
      />
    </View>
  );
}