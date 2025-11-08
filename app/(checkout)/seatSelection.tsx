import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../../context/BookingContext';

const OUTBOUND_SEAT_PRICE = 5.00;
const INBOUND_SEAT_PRICE = 4.59;

export default function SeatSelectionScreen() {
  const router = useRouter();
  const { state, updateTotalPrice } = useBooking(); 
  
  const { price, flightId } = useLocalSearchParams();
  const basePrice = parseFloat(price as string); 

  const { outboundSeat, inboundSeat } = state;

  const totalPrice = useMemo(() => {
    let total = basePrice;
    if (outboundSeat) total += outboundSeat.price;
    if (inboundSeat) total += inboundSeat.price;
    return total.toFixed(2);
  }, [basePrice, outboundSeat, inboundSeat]);

  const handleNext = () => {
    updateTotalPrice(parseFloat(totalPrice));
    
    router.push({
      pathname: '/(checkout)/payment',
      params: { price: totalPrice, flightId },
    });
  };

  const openSeatMap = (flightType: 'outbound' | 'inbound') => {
    router.push({ pathname: '/seatMapModal', params: { flightId, flightType } });
  };

  const SeatCard = ({ title, flightInfo, selectedSeat, defaultPrice, onPress }: {
    title: string, flightInfo: string, selectedSeat: { seatNumber: string; price: number } | null, defaultPrice: number, onPress: () => void
  }) => (
    <View style={styles.card}>
      <View style={styles.cardInfo}>
        <Text style={styles.cardTitle}>{title}</Text>
        <Text style={styles.cardSubtitle}>{flightInfo}</Text>
      </View>
      <TouchableOpacity style={styles.selectButton} onPress={onPress}>
        {selectedSeat ? (
          <>
            <Text style={styles.selectButtonText}>{selectedSeat.seatNumber}</Text>
            <Text style={styles.selectButtonPrice}>${selectedSeat.price.toFixed(2)}</Text>
          </>
        ) : (
          <>
            <Text style={styles.selectButtonText}>Select</Text>
            <Text style={styles.selectButtonPrice}>Seats from ${defaultPrice.toFixed(2)}</Text>
          </>
        )}
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Seat</Text>
        <Text style={styles.headerSubtitle}>Chọn chỗ ngồi cho chuyến bay của bạn</Text>
      </View>
      <ScrollView style={styles.scrollContainer}>
        <SeatCard 
          title="Flight to New York"
          flightInfo="LCY - JFK"
          selectedSeat={outboundSeat} 
          defaultPrice={OUTBOUND_SEAT_PRICE}
          onPress={() => openSeatMap('outbound')}
        />
        <SeatCard 
          title="Flight to London"
          flightInfo="JFK - LCY"
          selectedSeat={inboundSeat}
          defaultPrice={INBOUND_SEAT_PRICE}
          onPress={() => openSeatMap('inbound')}
        />
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalPrice}>${totalPrice}</Text>
          <Text style={styles.priceLabel}>1 adult</Text>
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { backgroundColor: '#FFFFFF', padding: 20, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  headerSubtitle: { fontSize: 16, color: '#666', marginTop: 4 },
  scrollContainer: { flex: 1, padding: 15 },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', borderRadius: 10, padding: 15, marginBottom: 20, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  cardInfo: { flex: 1 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  cardSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  selectButton: { paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, backgroundColor: '#E6F2FF', alignItems: 'center' },
  selectButtonText: { fontSize: 16, fontWeight: 'bold', color: '#007AFF' },
  selectButtonPrice: { fontSize: 13, color: '#005298', marginTop: 2 },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  priceLabel: { fontSize: 14, color: '#666' },
  nextButton: { backgroundColor: '#007AFF', paddingHorizontal: 50, paddingVertical: 15, borderRadius: 15 },
  nextButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});