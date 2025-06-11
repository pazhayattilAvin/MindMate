import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';

const PinLockScreen = ({ navigation }) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  const correctPin = '1234';

  const handleUnlock = () => {
    if (pin === correctPin) {
      navigation.replace('MoodTracker');
    } else {
      setError('Incorrect PIN');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter Your PIN</Text>
      <TextInput
        style={styles.input}
        value={pin}
        onChangeText={setPin}
        keyboardType="numeric"
        secureTextEntry
        placeholder="4-digit PIN"
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title="Unlock" onPress={handleUnlock} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  input: { width: '60%', padding: 10, borderWidth: 1, borderRadius: 10, textAlign: 'center', marginBottom: 10 },
  error: { color: 'red', marginBottom: 10 },
});

export default PinLockScreen;
