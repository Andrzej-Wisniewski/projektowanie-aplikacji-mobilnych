import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.blue}></View>
      <View style={styles.red}></View>
      <View style={styles.yellowContainer}>
        <View style={styles.yellow}></View>
        <View style={styles.yellow}></View>
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  blue: {
    flex: 1,
    backgroundColor: 'blue',
  },
  red: {
    flex: 2,
    backgroundColor: 'red',
  },
  yellowContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  yellow: {
    flex: 1,
    backgroundColor: 'yellow',
    borderWidth: 2,
    borderColor: 'black',
  },
});
