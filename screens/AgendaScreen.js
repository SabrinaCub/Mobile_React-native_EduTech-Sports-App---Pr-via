
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Calendar } from 'react-native-calendars';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const sampleEvents = {
  '2025-05-17': [{ id: '1', title: 'Finais do Interescolar de Vôlei', time: '09:00' }],
  '2025-05-30': [{ id: '2', title: 'Semifinais de Basquete', time: '10:30' }],
  '2025-06-26': [{ id: '3', title: 'Festival de Dança de São Paulo', time: '14:00' }],
};

export default function AgendaScreen({ navigation }) {
  const [selected, setSelected] = useState('2025-05-17');
  const [events, setEvents] = useState(sampleEvents);

  const marked = Object.keys(events).reduce((acc, d) => {
    acc[d] = { marked: true, dotColor: '#f97316' };
    return acc;
  }, { [selected]: { selected: true, selectedColor: '#f97316' } });

  const dayEvents = events[selected] || [];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Icon name="arrow-left" size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Sua Agenda</Text>
        <View style={{width:24}} />
      </View>

      <Calendar
        onDayPress={day => setSelected(day.dateString)}
        markedDates={marked}
        style={{borderRadius:8, overflow:'hidden'}}
      />

      <Text style={styles.sectionTitle}>Eventos Programados</Text>
      <FlatList
        data={dayEvents}
        keyExtractor={item => item.id}
        renderItem={({item}) => (
          <View style={styles.eventItem}>
            <Text style={styles.eventTitle}>{item.title}</Text>
            <Text style={styles.eventTime}>{item.time}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={{color:'#666'}}>Nenhum evento neste dia.</Text>}
      />

      <TouchableOpacity style={styles.addButton}>
        <Icon name="plus" size={20} color="#fff" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{flex:1, backgroundColor:'#fff', padding:16},
  header:{flexDirection:'row', alignItems:'center', justifyContent:'space-between', marginBottom:12},
  title:{fontSize:18, fontWeight:'bold'},
  sectionTitle:{fontSize:16, fontWeight:'bold', marginTop:12, marginBottom:8},
  eventItem:{backgroundColor:'#FEEBC8', padding:12, borderRadius:8, marginBottom:8},
  eventTitle:{fontWeight:'bold'},
  eventTime:{color:'#555', marginTop:6},
  addButton:{position:'absolute', right:18, bottom:18, backgroundColor:'#f97316', width:52, height:52, borderRadius:26, alignItems:'center', justifyContent:'center'}
});
