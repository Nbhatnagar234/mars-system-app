import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, ActivityIndicator } from 'react-native';
import axios from 'axios';

const JokeGeneratorScreen = () => {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [jokeHistory, setJokeHistory] = useState([]);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://api.adviceslip.com/advice');
      const newJoke = {
        id: Date.now(),
        text: response.data.slip.advice,
        timestamp: new Date().toLocaleTimeString(),
      };
      setJoke(newJoke);
      setJokeHistory([newJoke, ...jokeHistory.slice(0, 9)]);
    } catch (err) {
      setError('Failed to fetch joke. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchSpaceJoke = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get('https://official-joke-api.appspot.com/random_joke');
      const newJoke = {
        id: Date.now(),
        text: `${response.data.setup} ${response.data.punchline}`,
        timestamp: new Date().toLocaleTimeString(),
        type: response.data.type,
      };
      setJoke(newJoke);
      setJokeHistory([newJoke, ...jokeHistory.slice(0, 9)]);
    } catch (err) {
      setError('Failed to fetch joke. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const JokeCard = ({ jokeData }) => (
    <View style={styles.jokeCard}>
      <Text style={styles.jokeText}>{jokeData.text}</Text>
      <Text style={styles.timestamp}>{jokeData.timestamp}</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🚀 Joke Generator</Text>
        <Text style={styles.subtitle}>Laugh while exploring Mars!</Text>
      </View>

      <View style={styles.mainJokeSection}>
        {loading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#FF6B35" />
            <Text style={styles.loadingText}>Fetching a hilarious joke...</Text>
          </View>
        ) : joke ? (
          <JokeCard jokeData={joke} />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateText}>No joke yet. Tap a button to get started!</Text>
          </View>
        )}

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.adviceButton]}
          onPress={fetchJoke}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Advice 💡</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.button, styles.jokeButton]}
          onPress={fetchSpaceJoke}
          disabled={loading}
        >
          <Text style={styles.buttonText}>Get Joke 😂</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>History</Text>
        {jokeHistory.length === 0 ? (
          <Text style={styles.noHistoryText}>No jokes yet</Text>
        ) : (
          jokeHistory.map((item) => (
            <View key={item.id} style={styles.historyItem}>
              <Text style={styles.historyText} numberOfLines={2}>
                {item.text}
              </Text>
              <Text style={styles.historyTime}>{item.timestamp}</Text>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0a0e27',
  },
  header: {
    padding: 20,
    backgroundColor: '#1a1f3a',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#FF6B35',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FF6B35',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    color: '#aaa',
  },
  mainJokeSection: {
    padding: 20,
    minHeight: 200,
    justifyContent: 'center',
  },
  jokeCard: {
    backgroundColor: '#1a1f3a',
    padding: 20,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#FF6B35',
  },
  jokeText: {
    fontSize: 18,
    color: '#fff',
    fontWeight: '500',
    lineHeight: 28,
    marginBottom: 10,
  },
  timestamp: {
    fontSize: 12,
    color: '#888',
    textAlign: 'right',
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    color: '#aaa',
    marginTop: 15,
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyStateText: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
  },
  errorContainer: {
    backgroundColor: '#d32f2f',
    padding: 15,
    borderRadius: 8,
    marginTop: 15,
  },
  errorText: {
    color: '#fff',
    fontSize: 14,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adviceButton: {
    backgroundColor: '#2196F3',
  },
  jokeButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
  },
  historySection: {
    padding: 20,
    paddingTop: 0,
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
    marginTop: 10,
  },
  noHistoryText: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
    paddingVertical: 20,
  },
  historyItem: {
    backgroundColor: '#1a1f3a',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#FF6B35',
  },
  historyText: {
    color: '#ccc',
    fontSize: 13,
    marginBottom: 5,
  },
  historyTime: {
    color: '#888',
    fontSize: 11,
    textAlign: 'right',
  },
});

export default JokeGeneratorScreen;
