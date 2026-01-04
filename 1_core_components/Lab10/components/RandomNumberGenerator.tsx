import { Button, View } from 'react-native';

interface RandomNumberGeneratorProps {
  onGenerate: (num: number) => void;
}

const RandomNumberGenerator = ({ onGenerate }: RandomNumberGeneratorProps) => {
  const handlePress = () => {
    const random = Math.floor(Math.random() * (10 - 1 + 1) + 1);
    onGenerate(random);
  };

  return (
    <View>
      <Button title="Generuj liczbę" onPress={handlePress} />
    </View>
  );
};

export default RandomNumberGenerator;
