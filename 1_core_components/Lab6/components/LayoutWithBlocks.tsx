import { StyleSheet, View } from 'react-native';
import ColorBlock from './ColorBlock';

const LayoutWithBlocks = () => {
  return (
    <View style={styles.row}>
      <ColorBlock color="red" size={100} />
      <ColorBlock color="green" size={100} />
      <ColorBlock color="blue" size={100} />
    </View>
  );
};

export default LayoutWithBlocks;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
});
