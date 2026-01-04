import { StyleSheet, Text, View } from 'react-native';
import { InviteData } from '../App';

const InvitationCard = ({ date, time, location, dressCode }: InviteData) => {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>Zaproszenie</Text>
      <Text>Data: {date}</Text>
      <Text>Godzina: {time}</Text>
      <Text>Miejsce: {location}</Text>
      <Text>Dress code: {dressCode}</Text>
    </View>
  );
};

export default InvitationCard;

const styles = StyleSheet.create({
  card: {
    borderWidth: 2,
    borderColor: 'green',
    borderRadius: 10,
    padding: 20,
    backgroundColor: 'blue',
    alignItems: 'center',
    gap: 5,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 18,
  },
});
