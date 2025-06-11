import React, { useState, useEffect } from 'react';
import { View, Text, Button, StyleSheet, TextInput, Alert, ScrollView, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LineChart } from 'react-native-chart-kit';
import getMoodAdvice from '../utils/getMoodAdvice';

const screenWidth = Dimensions.get('window').width;

const MoodTrackerScreen = ({ navigation }) => {
  const [mood, setMood] = useState('');
  const [journal, setJournal] = useState('');
  const [data, setData] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const jsonValue = await AsyncStorage.getItem('moodData');
    if (jsonValue != null) {
      setData(JSON.parse(jsonValue));
    }
  };

  const saveData = async (newData) => {
    await AsyncStorage.setItem('moodData', JSON.stringify(newData));
  };

  const handleSubmit = () => {
    if (!mood || isNaN(mood) || mood < 1 || mood > 10) {
      Alert.alert('Invalid mood', 'Please enter a mood from 1 to 10');
      return;
    }

    const newEntry = {
      mood: parseInt(mood),
      journal: journal,
      date: new Date().toLocaleDateString(),
    };

    const updatedData = [...data, newEntry];
    setData(updatedData);
    saveData(updatedData);
    setMood('');
    setJournal('');
    Alert.alert('Saved!', getMoodAdvice(newEntry.mood));
  };

  const chartData = {
    labels: data.map(entry => entry.date),
    datasets: [{ data: data.map(entry => entry.mood) }],
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>How are you feeling today? (1-10)</Text>
      <TextInput
        style={styles.input}
        value={mood}
        onChangeText={setMood}
        keyboardType="numeric"
        placeholder="Mood (1-10)"
      />
      <TextInput
        style={styles.textArea}
        value={journal}
        onChangeText={setJournal}
        placeholder="Write your thoughts..."
        multiline
        numberOfLines={4}
      />
      <Button title="Save Entry" onPress={handleSubmit} />
      <Text style={styles.subtitle}>Mood Chart</Text>
      {data.length > 0 ? (
        <LineChart
          data={chartData}
          width={screenWidth - 20}
          height={220}
          chartConfig={{
            backgroundColor: '#fff',
            backgroundGradientFrom: '#f0f0f0',
            backgroundGradientTo: '#e0e0e0',
            decimalPlaces: 0,
            color: (opacity = 1) => `rgba(0, 122, 255, ${opacity})`,
          }}
          style={styles.chart}
        />
      ) : (
        <Text style={{ marginTop: 10 }}>No data yet.</Text>
      )}
      <View style={{ marginVertical: 10 }}>
        <Button title="Breathing Exercise" onPress={() => navigation.navigate('Breathing')} />
        <View style={{ marginTop: 10 }} />
        <Button title="Journal" onPress={() => navigation.navigate('Journal')} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, paddingBottom: 40, backgroundColor: '#fff' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, borderRadius: 10, marginBottom: 10 },
  textArea: { borderWidth: 1, padding: 10, borderRadius: 10, height: 100, marginBottom: 10 },
  subtitle: { fontSize: 18, marginTop: 20, marginBottom: 10 },
  chart: { borderRadius: 10 },
});

export default MoodTrackerScreen;
