import { Text, View } from 'react-native';

const DateDisplay = () => {
  const date = new Date().toLocaleDateString();
  return (
    <View>
      <Text>Dzisiejsza data:</Text>
      <Text>{date}</Text>;
    </View>
  );
};

export default DateDisplay;
