import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import DataTimer from './components/DataTimer';

export interface InitialDateTimeProps {
  currentTime: string;
}

export default function App() {
  const initialDate = new Date().toLocaleDateString();
  const initialTime = new Date().toLocaleTimeString();
  const initialDateTime = `Data: ${initialDate}, godzina: ${initialTime}`;

  return (
    <View style={styles.container}>
      <DataTimer currentTime={initialDateTime} />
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
