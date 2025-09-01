import { ImageBackground, Text, View } from 'react-native';
import { styles } from './App.style';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import hotBackground from './assets/hot.png'
import { Input } from './components/Input';
import { useState } from 'react';

export default function App() {
  const [inputValue, setInputValue] = useState<number>(0)
  return (
    <ImageBackground style={styles.backgroundImage} source={hotBackground} resizeMode='cover'>
      <SafeAreaProvider>
        <SafeAreaView style={styles.root}>
          <View style={styles.workspace}>
            <Text>Temperature {inputValue}</Text>
            <Input onChange={setInputValue} defaultValue={0} />
            <Text>Button</Text>
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    </ImageBackground>
  );
}


