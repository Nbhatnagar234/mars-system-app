import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const MissionsScreen = () => {
  const dispatch = useDispatch();
  const missions = useSelector((state) => state.missions.missions);

  useEffect(() => {
    const mockMissions = [
      { id: 1, name: 'Rover Alpha', status: 'Active', launchDate: '2023-01-15', progress: 65 },
      { id: 2, name: 'Lander Beta', status: 'Active', launchDate: '2023-06-20', progress: 45 },
      { id: 3, name: 'Orbiter Gamma', status: 'Completed', launchDate: '2022-11-10', progress: 100 },
    ];
    dispatch({ type: 'FETCH_MISSIONS_SUCCESS', payload: mockMissions });
  }, [dispatch]);

  const MissionCard = ({ mission }) => (
    <View style={styles.missionCard}>
      <View style={styles.missionHeader}>
        <Text style={styles.missionName}>{mission.name}</Text>
        <View style={[styles.statusBadge, mission.status === 'Active' ? styles.statusActive : styles.statusCompleted]}>
          <Text style={styles.statusText}>{mission.status}</Text>
        </View>
      </View>
      <Text style={styles.launchDate}>Launched: {mission.launchDate}</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${mission.progress}%` }]} />
      </View>
      <Text style={styles.progressText}>{mission.progress}% Complete</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList data={missions} renderItem={({ item }) => <MissionCard mission={item} />} keyExtractor={(item) => item.id.toString()} contentContainerStyle={styles.listContent} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0e27' },
  listContent: { padding: 15 },
  missionCard: { backgroundColor: '#1a1f3a', borderRadius: 10, padding: 15, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FF6B35' },
  missionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  missionName: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  statusBadge: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 5 },
  statusActive: { backgroundColor: '#4CAF50' },
  statusCompleted: { backgroundColor: '#2196F3' },
  statusText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  launchDate: { color: '#aaa', fontSize: 12, marginBottom: 10 },
  progressBar: { height: 8, backgroundColor: '#333', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: '#FF6B35' },
  progressText: { color: '#FF6B35', fontSize: 12, fontWeight: '600' },
});

export default MissionsScreen;