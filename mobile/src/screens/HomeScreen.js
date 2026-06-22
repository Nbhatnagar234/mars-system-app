import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';

const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Mars Systems</Text>
        <Text style={styles.subtitle}>Exploring the Red Planet</Text>
      </View>

      <View style={styles.quickStats}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>3</Text>
          <Text style={styles.statLabel}>Active Missions</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>98%</Text>
          <Text style={styles.statLabel}>System Health</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>12</Text>
          <Text style={styles.statLabel}>Projects</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured</Text>
        <TouchableOpacity style={styles.card}>
          <Text style={styles.cardTitle}>Latest Mission Update</Text>
          <Text style={styles.cardDescription}>Rover Alpha reaches new terrain</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0e27' },
  header: { padding: 20, backgroundColor: '#1a1f3a', alignItems: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: '#FF6B35', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#aaa' },
  quickStats: { flexDirection: 'row', justifyContent: 'space-around', padding: 15, backgroundColor: '#1a1f3a' },
  statCard: { alignItems: 'center' },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#FF6B35' },
  statLabel: { fontSize: 12, color: '#aaa', marginTop: 5 },
  section: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 15 },
  card: { backgroundColor: '#1a1f3a', padding: 15, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: '#FF6B35' },
  cardTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  cardDescription: { fontSize: 12, color: '#aaa' },
});

export default HomeScreen;