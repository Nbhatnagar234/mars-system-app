import React, { useEffect } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const ProjectsScreen = () => {
  const dispatch = useDispatch();
  const projects = useSelector((state) => state.projects.projects);

  useEffect(() => {
    const mockProjects = [
      { id: 1, name: 'Deep Drilling Mechanism', status: 'In Progress', progress: 75, team: 8 },
      { id: 2, name: 'Communication Array Upgrade', status: 'Planning', progress: 25, team: 5 },
      { id: 3, name: 'Autonomous Navigation System', status: 'In Progress', progress: 60, team: 12 },
    ];
    dispatch({ type: 'FETCH_PROJECTS_SUCCESS', payload: mockProjects });
  }, [dispatch]);

  const ProjectCard = ({ project }) => (
    <View style={styles.projectCard}>
      <View style={styles.projectHeader}>
        <Text style={styles.projectName}>{project.name}</Text>
        <Text style={styles.projectStatus}>{project.status}</Text>
      </View>
      <Text style={styles.infoText}>Team: {project.team} members</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${project.progress}%` }]} />
      </View>
      <Text style={styles.progressText}>{project.progress}% Complete</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Projects</Text>
      </View>
      <FlatList data={projects} renderItem={({ item }) => <ProjectCard project={item} />} keyExtractor={(item) => item.id.toString()} contentContainerStyle={styles.listContent} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0a0e27' },
  header: { padding: 20, backgroundColor: '#1a1f3a' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#FF6B35' },
  listContent: { padding: 15 },
  projectCard: { backgroundColor: '#1a1f3a', borderRadius: 10, padding: 15, marginBottom: 15, borderLeftWidth: 4, borderLeftColor: '#FF6B35' },
  projectHeader: { marginBottom: 10 },
  projectName: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  projectStatus: { color: '#FF6B35', fontSize: 12, fontWeight: '600' },
  infoText: { color: '#aaa', fontSize: 12, marginBottom: 10 },
  progressBar: { height: 8, backgroundColor: '#333', borderRadius: 4, overflow: 'hidden', marginBottom: 8 },
  progressFill: { height: '100%', backgroundColor: '#FF6B35' },
  progressText: { color: '#FF6B35', fontSize: 12, fontWeight: '600' },
});

export default ProjectsScreen;