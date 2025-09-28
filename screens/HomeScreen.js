import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, TextInput } from 'react-native';

export const HomeScreen = () => {
  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>🏀 InnoEsport</Text>
        <View style={styles.menu}>
          <Text style={styles.menuItem}>Home</Text>
          <Text style={styles.menuItem}>Cursos e Aulas Livres</Text>
          <Text style={styles.menuItem}>Comunidade</Text>
        </View>
        <View style={styles.perfil}>
          <Text style={styles.perfilNome}>Seu Perfil</Text>
          <Text style={styles.perfilItem}>Sua playlist</Text>
          <Text style={styles.perfilItem}>Sua agenda</Text>
          <Text style={styles.perfilItem}>Desempenho e Desafios</Text>
          <Text style={styles.perfilItem}>Notificações</Text>
        </View>
      </View>

      {/* Pesquisa */}
      <TextInput
        style={styles.search}
        placeholder="Pesquisar..."
      />

      {/* Boas-vindas */}
      <Text style={styles.welcome}>Olá, Amanda!</Text>

      {/* Destaques */}
      <Text style={styles.sectionTitle}>Destaques da Semana</Text>
      <View style={styles.highlight}>
        <Text style={styles.highlightTitle}>
          Inscrições da turma para Festival de Dança de São Paulo
        </Text>
        <Text style={styles.highlightSubtitle}>Não perca essa oportunidade!</Text>
      </View>

      {/* Novas Aulas */}
      <Text style={styles.sectionTitle}>Novas Aulas para Você</Text>
      <View style={styles.grid}>
        <Card text="Vôlei" />
        <Card text="Basquete" />
        <Card text="Balé" />
      </View>

      {/* Novos Esportes */}
      <Text style={styles.sectionTitle}>Quer experimentar novos esportes?</Text>
      <View style={styles.grid}>
        <Card text="Judô" />
        <Card text="Ginástica" />
        <Card text="Handebol" />
      </View>

      {/* Desafios Semanais */}
      <Text style={styles.sectionTitle}>Desafios Semanais</Text>
      <View style={styles.grid}>
        <Card text="Maior número de cestas" color="#fb923c" />
        <Card text="Corrida de aquecimento" color="#fb923c" />
        <Card text="Maior número de gols" color="#fb923c" />
      </View>

      {/* Agenda */}
      <Text style={styles.sectionTitle}>Agenda</Text>
      <View style={styles.agenda}>
        <Text style={styles.agendaItem}>17 de maio - Finais do Interescolar de Vôlei</Text>
        <Text style={styles.agendaItem}>30 de maio - Semifinais de Basquete</Text>
        <Text style={styles.agendaItem}>26 de junho - Festival de Dança de São Paulo</Text>
      </View>
    </ScrollView>
  );
};

const Card = ({ text, color = "#f97316" }) => (
  <TouchableOpacity style={[styles.card, { backgroundColor: color }]}>
    <Text style={styles.cardText}>{text}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 16,
  },
  header: {
    backgroundColor: "#16a34a",
    padding: 16,
    borderRadius: 8,
    marginBottom: 20,
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 10,
  },
  menu: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 12,
  },
  menuItem: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
  perfil: {
    backgroundColor: "#fde047",
    padding: 8,
    borderRadius: 8,
  },
  perfilNome: {
    fontWeight: "bold",
    color: "#000",
    marginBottom: 4,
  },
  perfilItem: {
    color: "#000",
    fontSize: 12,
  },
  search: {
    backgroundColor: "#f3f3f3",
    borderRadius: 8,
    padding: 10,
    marginBottom: 16,
  },
  welcome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  highlight: {
    backgroundColor: "#fde047",
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  highlightSubtitle: {
    fontSize: 14,
    color: "#333",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginVertical: 12,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 20,
  },
  card: {
    flexBasis: "30%",
    padding: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  cardText: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: "center",
  },
  agenda: {
    backgroundColor: "#fde047",
    padding: 16,
    borderRadius: 12,
    marginBottom: 30,
  },
  agendaItem: {
    fontSize: 14,
    marginBottom: 6,
  },
});
