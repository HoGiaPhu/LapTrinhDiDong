import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../context/BookingContext'; 

type SeatStatus = 'available' | 'unavailable' | 'selected';
type Seat = { id: string; status: SeatStatus; price: number };

const generateSeatMap = (): Seat[][] => {
  const rows = 7; const cols = ['A', 'B', 'C', 'D', 'E', 'F']; const map: Seat[][] = [];
  for (let r = 1; r <= rows; r++) {
    const row: Seat[] = [];
    for (const c of cols) {
      const id = `${r}${c}`; let status: SeatStatus = 'available';
      const unavailableSeats = [
        '1B', '1D', '1E', '2B', '2C', '2E', '3A', '3B', '3C', '3E',
        '4B', '4C', '4D', '4E', '5B', '5E', '5F', '6B', '6C', '6E', '7B', '7C', '7D', '7E'
      ];
      if (unavailableSeats.includes(id)) status = 'unavailable';
      row.push({ id, status, price: 5.00 + (r * 0.1) + (cols.indexOf(c) * 0.1) });
    }
    map.push(row);
  }
  return map;
};

export default function SeatMapModal() {
  const router = useRouter();
  const { state, selectSeat } = useBooking();
  
  const { flightId, flightType } = useLocalSearchParams() as { flightId: string, flightType: 'outbound' | 'inbound' };

  const initialSeat = flightType === 'outbound' ? state.outboundSeat : state.inboundSeat;
  
  const [seatMap, setSeatMap] = useState(generateSeatMap());
  const [selectedSeat, setSelectedSeat] = useState<Seat | null>(
    initialSeat ? { id: initialSeat.seatNumber, price: initialSeat.price, status: 'selected' } : null
  );

  const handleSelectSeat = (seat: Seat) => {
    if (seat.status === 'unavailable') return;
    if (selectedSeat && selectedSeat.id === seat.id) setSelectedSeat(null);
    else setSelectedSeat(seat);
  };

  const handleDone = () => {
    if (selectedSeat) {
      selectSeat(flightType, { seatNumber: selectedSeat.id, price: selectedSeat.price });
    } else {
      selectSeat(flightType, null);
    }
    router.back();
  };

  const Legend = () => (
    <View style={styles.legendContainer}>
      <View style={styles.legendItem}><View style={[styles.seatBase, styles.seatAvailable]} /><Text style={styles.legendText}>Available ($5-$10)</Text></View>
      <View style={styles.legendItem}><View style={[styles.seatBase, styles.seatUnavailable]}><FontAwesome name="times" size={16} color="#777" /></View><Text style={styles.legendText}>Unavailable</Text></View>
      <View style={styles.legendItem}><View style={[styles.seatBase, styles.seatSelected]}><FontAwesome name="check" size={16} color="#FFFFFF" /></View><Text style={styles.legendText}>Selected</Text></View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <FontAwesome name="close" size={24} color="#555" />
        </TouchableOpacity>
        <Text style={styles.title}>{flightType === 'outbound' ? 'LCY - JFK' : 'JFK - LCY'}</Text>
      </View>

      <ScrollView style={styles.scrollContainer}>
        <Legend />
        <ScrollView horizontal={true} showsHorizontalScrollIndicator={false}>
          <View style={styles.seatMapContainer}>
            <View style={styles.seatColumn}>
              {['', ...Array.from({length: 7}, (_, i) => i + 1)].map((r) => (
                <View key={`row-${r}`} style={styles.rowLabel}><Text style={styles.seatLabelText}>{r}</Text></View>
              ))}
            </View>
            {['A', 'B', 'C', '', 'D', 'E', 'F'].map((col, cIndex) => {
              if (col === '') return <View key="aisle" style={styles.aisle} />;
              return (
                <View key={col} style={styles.seatColumn}>
                  <View style={styles.rowLabel}><Text style={styles.seatLabelText}>{col}</Text></View>
                  {seatMap.map((row, rIndex) => {
                    const seat = row.find(s => s.id === `${rIndex + 1}${col}`);
                    if (!seat) return null;
                    const isSelected = selectedSeat?.id === seat.id;
                    return (
                      <TouchableOpacity 
                        key={seat.id}
                        style={[
                          styles.seatBase,
                          seat.status === 'available' && styles.seatAvailable,
                          seat.status === 'unavailable' && styles.seatUnavailable,
                          isSelected && styles.seatSelected,
                        ]}
                        onPress={() => handleSelectSeat(seat)}
                        disabled={seat.status === 'unavailable'}
                      >
                        {seat.status === 'unavailable' && <FontAwesome name="times" size={16} color="#777" />}
                        {isSelected && <FontAwesome name="check" size={16} color="#FFFFFF" />}
                      </TouchableOpacity>
                    );
                  })}
                </View>
              );
            })}
          </View>
        </ScrollView>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.footerInfo}>
          <Text style={styles.footerText}>Select seat 1 of 1</Text>
          <Text style={styles.footerPrice}>
            {selectedSeat ? `Seat ${selectedSeat.id} $${selectedSeat.price.toFixed(2)}` : 'No seat selected'}
          </Text>
        </View>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Select</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', position: 'relative' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  closeButton: { position: 'absolute', left: 15, padding: 5 },
  scrollContainer: { flex: 1 },
  legendContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  legendText: { fontSize: 12, color: '#666' },
  seatMapContainer: { flexDirection: 'row', padding: 20 },
  aisle: { width: 20 },
  seatColumn: { alignItems: 'center', marginHorizontal: 5 },
  rowLabel: { width: 32, height: 32, margin: 4, alignItems: 'center', justifyContent: 'center' },
  seatLabelText: { fontSize: 14, fontWeight: 'bold', color: '#888' },
  seatBase: { width: 32, height: 32, borderRadius: 8, margin: 4, alignItems: 'center', justifyContent: 'center' },
  seatAvailable: { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: '#C2C2C2' },
  seatUnavailable: { backgroundColor: '#EBEBEB', borderColor: '#EBEBEB' },
  seatSelected: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  footerInfo: { flex: 1 },
  footerText: { fontSize: 14, color: '#666' },
  footerPrice: { fontSize: 16, fontWeight: 'bold', color: '#1E1E1E', marginTop: 2 },
  doneButton: { backgroundColor: '#007AFF', paddingHorizontal: 50, paddingVertical: 15, borderRadius: 15 },
  doneButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});