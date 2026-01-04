import { StyleSheet, Text, View } from 'react-native';
import { InitialDateTimeProps } from '../App';

const DataTimer = ({ currentTime }: InitialDateTimeProps) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>{currentTime}</Text>
    </View>
  );
};

export default DataTimer;

const styles = StyleSheet.create({
  container: {
    borderWidth: 2,
    borderColor: 'green',
    borderRadius: 10,
    padding: 20,
    backgroundColor: 'blue',
    alignItems: 'center',
    gap: 10,
  },
  text: {
    fontWeight: 'bold',
    fontSize: 16,
    color: 'orange',
  },
});
