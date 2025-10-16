import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

export default function ProfileScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Perfil</Text>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={28} color="#007BFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.profileSection}>
        <Icon name="account-circle" size={100} color="#4CAF50" />
        <Text style={styles.name}>Amanda</Text>
        <Text style={styles.subtitle}>Estudante de Educação Física</Text>
      </View>

      <View style={styles.stats}>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>12</Text>
          <Text style={styles.statLabel}>Aulas</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>8</Text>
          <Text style={styles.statLabel}>Torneios</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statValue}>5</Text>
          <Text style={styles.statLabel}>Medalhas</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Conquistas</Text>
      <View style={styles.achievements}>
        <Icon name="medal" size={40} color="#FFD700" />
        <Icon name="medal-outline" size={40} color="#C0C0C0" />
        <Icon name="trophy" size={40} color="#CD7F32" />
      </View>

      <Text style={styles.sectionTitle}>Agenda</Text>
      <View style={styles.schedule}>
        <Text style={styles.scheduleItem}>📅 17 de Maio - Torneio de Vôlei</Text>
        <Text style={styles.scheduleItem}>📅 30 de Maio - Festival de Dança</Text>
        <Text style={styles.scheduleItem}>📅 26 de Junho - Corrida Intercolegial</Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Acessar Diário</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#007BFF' },
  profileSection: { alignItems: 'center', marginBottom: 20 },
  name: { fontSize: 22, fontWeight: 'bold', marginTop: 10 },
  subtitle: { fontSize: 14, color: '#555' },
  stats: { flexDirection: 'row', justifyContent: 'space-around', marginVertical: 20 },
  statBox: { alignItems: 'center' },
  statValue: { fontSize: 20, fontWeight: 'bold', color: '#4CAF50' },
  statLabel: { color: '#333' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  achievements: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 20 },
  schedule: { backgroundColor: '#f9f9f9', borderRadius: 8, padding: 15, marginBottom: 20 },
  scheduleItem: { fontSize: 14, marginBottom: 8 },
  button: { backgroundColor: '#007BFF', padding: 15, borderRadius: 8, alignItems: 'center', marginBottom: 30 },
  buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 }
});
