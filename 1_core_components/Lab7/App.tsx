import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import InvitationCard from './components/InvitationCard';

export interface InviteData {
  date: string;
  time: string;
  location: string;
  dressCode: string;
}

export default function App() {
  const inviteData: InviteData = {
    date: '16.11.2025',
    time: '16:00',
    location: 'Warszawa, ul. Lewartowskiego',
    dressCode: 'Brak',
  };

  return (
    <View style={styles.container}>
      <InvitationCard {...inviteData} />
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
