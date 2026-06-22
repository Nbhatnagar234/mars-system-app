import React, { useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const DiagnosticsScreen = () => {
  const dispatch = useDispatch();
  const systemHealth = useSelector((state) => state.diagnostics.systemHealth);

  useEffect(() => {
    const mockHealth = { powerSystem: 98, communications: 95, navigation: 99, sensors: 92, wheels: 88, thermalControl: 96 };
    dispatch({ type: 'FETCH_SYSTEM_HEALTH_SUCCESS', payload: mockHealth });
  }, [dispatch]);

  const HealthIndicator = ({ name, value }) => (
    <View style={styles.healthCard}>
      <Text style={styles.healthName}>{name}</Text>
      <View style={styles.healthProgressBar}>
        <View style={[styles.healthFill, { width: `${value}%` }]} />
      </View>
      <Text style={styles.healthValue}>{value}%</Text>
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>System Diagnostics</Text>
        <Text style={styles.subtitle}>Real-time System Health</Text>
      </View>
      <View style={styles.diagnosticsContainer}>
        {Object.entries(systemHealth).map(([key, value]) => (
          <HealthIndicator key={key} name={key.replace(/([A-Z])/g, ' $1').trim()} value={value} />
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0e27' },
  header: { padding: 20, backgroundColor: '#1a1f3a' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FF6B35', marginBottom: 5 },
  subtitle: { color: '#aaa', fontSize: 14 },
  diagnosticsContainer: { padding: 15 },
  healthCard: { backgroundColor: '#1a1f3a', borderRadius: 10, padding: 15, marginBottom: 15 },
  healthName: { color: '#fff', fontSize: 14, fontWeight: '600', marginBottom: 10 },
  healthProgressBar: { height: 10, backgroundColor: '#333', borderRadius: 5, overflow: 'hidden', marginBottom: 8 },
  healthFill: { height: '100%', backgroundColor: '#4CAF50' },
  healthValue: { color: '#4CAF50', fontSize: 12, fontWeight: 'bold' },
});

export default DiagnosticsScreen;