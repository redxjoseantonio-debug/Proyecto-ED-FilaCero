import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import InicioScreen from './src/screens/InicioScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <InicioScreen />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
