import { View, Text } from 'react-native';

interface UserNameProps {
  name: string;
}

const UserName = ({ name }: UserNameProps) => {
  return (
    <View>
      <Text>Imię: {name}</Text>
    </View>
  );
};

export default UserName;
