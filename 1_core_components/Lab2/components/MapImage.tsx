import { Image, View, StyleSheet } from 'react-native';

const MapImage = () => {
  return (
    <Image
      style={styles.image}
      source={{
        uri: 'https://cdn.pixabay.com/photo/2016/10/21/19/05/poland-1758843_1280.png',
      }}
      resizeMode="contain"
    />
  );
};

export default MapImage;

const styles = StyleSheet.create({
  image: {
    justifyContent: 'center',
    alignItems: 'center',
    width: 300,
    height: 200,
  },
});
