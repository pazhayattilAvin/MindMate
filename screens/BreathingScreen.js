import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import LottieView from 'lottie-react-native';

export default function BreathingScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.instruction}>Breathe in and out slowly</Text>
      <LottieView
        source={require('../assets/breathing-circle.json')}
        autoPlay
        loop
        style={{ width: 300, height: 300 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  instruction: { fontSize: 20, marginBottom: 20, fontWeight: '600' },
});
