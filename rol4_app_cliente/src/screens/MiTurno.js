import React from 'react';
import { View, Text, Button } from 'react-native';

export default function MiTurno({ atras }) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Mi turno</Text>

      <Button
        title="Atrás"
        onPress={atras}
      />
    </View>
  );
}