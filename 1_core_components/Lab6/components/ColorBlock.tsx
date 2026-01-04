import { StyleSheet, View } from 'react-native';

interface ColorBlockProps {
  color: string;
  size: number;
}
const ColorBlock = ({ color, size }: ColorBlockProps) => {
  return (
    <View
      style={[
        styles.block,
        { backgroundColor: color, width: size, height: size },
      ]}
    ></View>
  );
};

export default ColorBlock;

const styles = StyleSheet.create({
  block: {
    margin: 10,
  },
});
