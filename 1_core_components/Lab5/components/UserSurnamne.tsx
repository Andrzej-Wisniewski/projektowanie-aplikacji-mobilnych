import { Component } from 'react';
import { View, Text } from 'react-native';

interface UserSurnameProps {
  surname: string;
}

class UserSurname extends Component<UserSurnameProps> {
  render() {
    return (
      <View>
        <Text>Nazwisko: {this.props.surname}</Text>
      </View>
    );
  }
}

export default UserSurname;
