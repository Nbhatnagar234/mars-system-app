import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const VisualizationScreen = () => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>3D Mars Visualization</Text>
      </View>
      <View style={styles.placeholder}>
        <Text style={styles.placeholderText}>3D Visualization Component</Text>
        <Text style={styles.placeholderSubtext}>Using Three.js for interactive 3D rendering</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0e27' },
  header: { padding: 20, backgroundColor: '#1a1f3a' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FF6B35' },
  placeholder: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  placeholderText: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  placeholderSubtext: { color: '#aaa', fontSize: 14, textAlign: 'center' },
});

export default VisualizationScreen;