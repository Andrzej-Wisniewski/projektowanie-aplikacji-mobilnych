import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import RandomNumberGenerator from './components/RandomNumberGenerator';

export default function App() {
  const [randomNumber, setRandomNumber] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.numberText}>Wylosowana liczba: {randomNumber}</Text>

      <RandomNumberGenerator onGenerate={setRandomNumber} />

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
  numberText: {
    fontSize: 24,
    marginBottom: 25,
    fontWeight: 'bold',
  },
});
