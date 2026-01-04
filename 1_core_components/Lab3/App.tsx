import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        <Text style={[styles.bold, styles.italic]}>Pizza </Text>
        to bardzo smaczne włoskie danie. Wykonuje się ją z ciasta drożdżowego.
        Na ciasto wylewa się sos pomidorowy. Na wierzch kładzie się składniki:
        kiełbasę, ser żółty, oliwki, paprykę. Istnieje wiele rodzajów
        <Text style={[styles.bold, styles.italic]}> pizzy</Text>, może być
        mięsna, bezmięsna, rybna lub słodka z
        <Text style={styles.yellow}> ananasem</Text>.
      </Text>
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
    padding: 20,
  },
  text: {
    fontSize: 16,
  },
  bold: {
    fontWeight: 'bold',
  },
  italic: {
    fontStyle: 'italic',
  },
  yellow: {
    color: 'yellow',
    fontWeight: 'bold',
  },
});
