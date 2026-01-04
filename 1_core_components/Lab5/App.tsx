import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import UserName from './components/UserName';
import UserSurname from './components/UserSurnamne';

export default function App() {
  return (
    <View style={styles.container}>
      <UserName name="Andrzej" />
      <UserSurname surname="Wiśniewski" />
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
