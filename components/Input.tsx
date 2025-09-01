import { Text, TextInput, View } from "react-native"
import { styles } from "./Input.style"

export const Input = ({ defaultValue, onChange }: { defaultValue: number, onChange: (num: number) => void}) => (
    <View style={styles.root}>
      <TextInput 
        style={styles.input} 
        placeholder="Type your temperature" 
        maxLength={3} 
        defaultValue={defaultValue.toString()} 
        onChangeText={(text) => {
          onChange(Number(text))
        }} 
      />
      <Text style={styles.unit}>°C</Text>
    </View>
  )