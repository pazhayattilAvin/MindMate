import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const JournalScreen = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    const loadEntries = async () => {
      const jsonValue = await AsyncStorage.getItem('moodData');
      if (jsonValue != null) {
        setEntries(JSON.parse(jsonValue));
      }
    };
    loadEntries();
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Journal Entries</Text>
      {entries.length === 0 ? (
        <Text>No entries found.</Text>
      ) : (
        entries
          .slice()
          .reverse()
          .map((entry, index) => (
            <View key={index} style={styles.entry}>
              <Text style={styles.date}>📅 {entry.date}</Text>
              <Text style={styles.mood}>Mood: {entry.mood}/10</Text>
              <Text style={styles.text}>{entry.journal}</Text>
            </View>
          ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  entry: {
    backgroundColor: '#f0f4f8',
    padding: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
  date: { fontWeight: 'bold', marginBottom: 5 },
  mood: { fontSize: 16, marginBottom: 5 },
  text: { fontSize: 15 },
});

export default JournalScreen;
