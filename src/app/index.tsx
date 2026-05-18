import { useState } from 'react';
import { View, Text, TextInput, Pressable, Image, ScrollView, StyleSheet } from 'react-native';

export default function App() {
  const [name, setName] = useState('');
  const [count, setCount] = useState(0);

  const message =
    count > 5
      ? `Woah woah woah woah ${name}, slow down brother D': You've already pressed ${count} times!`
      : count < 0
      ? `${name}, gosh darn you're in the negative ${count}! Go back up!`
      : count > 0
      ? `WOWWIE! ${name}, you pressed ${count} times!`
      : "Tap the + button to start";

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* Profile Image */}
      <Image source={require('../../assets/images/pfp.jpg')} style={styles.image} />
      {/* Input */}
      <TextInput placeholder="Enter your name" onChangeText={setName} style={styles.input} />

      {/* Greeting */}
      <Text style={styles.text}>{name === '' ? "Please enter your name" : `Hello, ${name}!`}</Text>

      {/* Counter Message */}
      <Text style={styles.text}>{message}</Text>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={() => setCount(count + 1)}>
          <Text style={styles.buttonText}>+</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => setCount(count - 1)}>
          <Text style={styles.buttonText}>-</Text>
        </Pressable>
        <Pressable style={styles.button} onPress={() => setCount(0)}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    width: '50%',
    padding: 10,
    marginBottom: 10,
  },
  text: { fontSize: 16, marginVertical: 5 },
  buttonContainer: { 
    marginTop: 10, 
    width: '40%', 
    flexDirection: 'row',
    gap: 10,
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});