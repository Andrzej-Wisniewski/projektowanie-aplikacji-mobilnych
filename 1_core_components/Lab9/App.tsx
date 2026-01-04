import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import DataTimer from './components/DataTimer';
import { useEffect, useState } from 'react';

export interface InitialDateTimeProps {
  currentTime: string;
}

const getCurrentDateTime = () => {
  const date = new Date().toLocaleDateString();
  const time = new Date().toLocaleTimeString();
  return `Data: ${date}, godzina: ${time}`;
};

export default function App() {
  const [currentTime, setCurrentTime] = useState<string>(getCurrentDateTime());

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(getCurrentDateTime);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={styles.container}>
      <DataTimer currentTime={currentTime} />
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
