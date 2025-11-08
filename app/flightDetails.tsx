import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../context/BookingContext'; 

type Flight = {
  id: string;
  airline: string;
  flightNumber?: string;
  departureCity?: string; 
  departureAirport: string;
  departureTime: string;
  departureDate?: string; 
  arrivalCity?: string;
  arrivalAirport: string;
  arrivalTime: string;
  arrivalDate?: string;
  duration: string;
  stops: string;
  price: number;
  amenities?: any; 
};

const mockInboundFlight = {
  id: 'ECO2', airline: 'EcoWings', flightNumber: 'FD695', departureCity: 'New York city',
  departureAirport: 'JFK', departureTime: '10:00 PM', departureDate: 'Fri, Jul 17',
  arrivalCity: 'London', arrivalAirport: 'LCY', arrivalTime: '10:15 AM',
  arrivalDate: 'Sat, Jul 18', duration: '9h30m', stops: 'Direct', price: 806,
  amenities: {
    seatPitch: '29" seat pitch', meal: 'Full meal', wifi: 'Free Wifi',
    power: 'In-seat power outlet', entertainment: 'Seat-back entertaiment',
  }
};

const FlightDetailCard = ({ flight, isReturn = false }: {
  flight: Flight, isReturn?: boolean
}) => (
  <View style={styles.card}>
    <Text style={styles.cardTitle}>
      {isReturn ? `${flight.departureCity} - ${flight.arrivalCity}` : `${flight.departureCity} - ${flight.arrivalCity}`}
    </Text>
    <View style={styles.airlineRow}>
      <View style={styles.airlineLogo} />
      <Text style={styles.airlineName}>{flight.airline}</Text>
      <Text style={styles.flightNumber}>{flight.flightNumber || 'N/A'}</Text>
    </View>
    <View style={styles.timeRow}>
      <View style={styles.timeColumn}>
        <Text style={styles.time}>{flight.departureTime}</Text>
        <Text style={styles.date}>{flight.departureDate || 'N/A'}</Text>
        <Text style={styles.airport}>{flight.departureAirport}</Text>
      </View>
      <View style={styles.durationColumn}>
        <Text style={styles.duration}>{flight.duration}</Text>
        <View style={styles.line}><View style={styles.dot} /><View style={[styles.dot, { right: -3 }]} /></View>
        <Text style={styles.stops}>{flight.stops}</Text>
      </View>
      <View style={[styles.timeColumn, { alignItems: 'flex-end' }]}>
        <Text style={styles.time}>{flight.arrivalTime}</Text>
        <Text style={styles.date}>{flight.arrivalDate || 'N/A'}</Text>
        <Text style={styles.airport}>{flight.arrivalAirport}</Text>
      </View>
    </View>
  </View>
);

export default function FlightDetailsScreen() {
  const router = useRouter();
  const { state, updateTotalPrice } = useBooking();
  
  const { flightId } = useLocalSearchParams();
  
  const [outboundFlight, setOutboundFlight] = useState<Flight | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!flightId) return;
    const fetchFlightDetails = async () => {
      try {
        const response = await fetch(`http://localhost:4000/api/flights/${flightId}`);
        const data = await response.json();
        
        const detailedData = {
          ...data,
          id: data._id,
          departureCity: data.departureAirport === 'LCY' ? 'London' : 'New York',
          arrivalCity: data.arrivalAirport === 'JFK' ? 'New York' : 'London',
          departureDate: 'Tue, Jul 14',
          arrivalDate: 'Tue, Jul 14',
          flightNumber: 'FD695',
        };
        setOutboundFlight(detailedData);
        updateTotalPrice(data.price + mockInboundFlight.price);
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFlightDetails();
  }, [flightId]);

  const handleSelect = () => {
    router.push({
      pathname: '/(checkout)/passengerInfo',
      params: { price: state.totalPrice.toFixed(2), flightId: flightId as string },
    });
  };

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ flex: 1 }} />;
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Your trip to {state.to}</Text>
          <Text style={styles.headerSubtitle}>from {state.from}</Text>
          <View style={styles.tagsContainer}>
            <Text style={styles.tag}>{`${state.departureDate} - ${state.returnDate}`}</Text>
            <Text style={styles.tag}>{`${state.adults} traveller`}</Text>
            <Text style={styles.tag}>{state.cabinClass}</Text>
          </View>
        </View>
        
        {outboundFlight && <FlightDetailCard flight={outboundFlight} />}
        <FlightDetailCard flight={mockInboundFlight as any} isReturn={true} />
        
        <View style={styles.baggageSection}>
          <Text style={styles.sectionTitle}>Included baggage</Text>
          <View style={styles.baggageRow}>
            <View style={styles.baggageInfo}>
              <FontAwesome name="briefcase" size={18} color="#555" />
              <Text style={styles.baggageType}>1 personal item</Text>
            </View>
            <Text style={styles.baggageStatus}>Included</Text>
          </View>
        </View>
        <View style={styles.baggageSection}>
          <Text style={styles.sectionTitle}>Extra baggage</Text>
          <View style={styles.baggageRow}>
            <View style={styles.baggageInfo}>
              <FontAwesome name="suitcase" size={18} color="#555" />
              <Text style={styles.baggageType}>Carry-on</Text>
            </View>
            <Text style={styles.baggagePrice}>From $11.99</Text>
          </View>
        </View>

      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalPrice}>${state.totalPrice.toFixed(2)}</Text>
          <Text style={styles.priceLabel}>Total price</Text>
        </View>
        <TouchableOpacity style={styles.selectButton} onPress={handleSelect}>
          <Text style={styles.selectButtonText}>Select</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  scrollContainer: { flex: 1 },
  header: { backgroundColor: '#005298', padding: 20, paddingBottom: 30 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#FFFFFF' },
  headerSubtitle: { fontSize: 18, color: '#E0E0E0', marginTop: 4 },
  tagsContainer: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 15 },
  tag: { fontSize: 12, color: '#FFFFFF', backgroundColor: 'rgba(255, 255, 255, 0.2)', borderRadius: 12, paddingHorizontal: 10, paddingVertical: 4, marginRight: 8, marginBottom: 8, overflow: 'hidden' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 15, marginHorizontal: 15, marginTop: -10, marginBottom: 20, padding: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E', marginBottom: 10 },
  airlineRow: { flexDirection: 'row', alignItems: 'center', paddingBottom: 10, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  airlineLogo: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#E0E0E0', marginRight: 8 },
  airlineName: { fontSize: 14, color: '#666' },
  flightNumber: { fontSize: 14, color: '#888', marginLeft: 8 },
  timeRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20 },
  timeColumn: { flex: 1.2 },
  time: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  date: { fontSize: 13, color: '#666', marginTop: 2 },
  airport: { fontSize: 14, color: '#888', marginTop: 4 },
  durationColumn: { flex: 1, alignItems: 'center' },
  duration: { fontSize: 13, color: '#888' },
  line: { width: '100%', height: 1, backgroundColor: '#E0E0E0', marginVertical: 4, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dot: { width: 7, height: 7, borderRadius: 4, backgroundColor: '#888', position: 'absolute' },
  stops: { fontSize: 13, color: '#888', fontWeight: '600' },
  amenitiesContainer: { borderTopWidth: 1, borderTopColor: '#F0F0F0', paddingTop: 15, flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  amenityText: { fontSize: 12, color: '#666', backgroundColor: '#F3F4F6', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 5, overflow: 'hidden' },
  baggageSection: { backgroundColor: '#FFFFFF', marginHorizontal: 15, marginBottom: 20, padding: 15, borderRadius: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  baggageRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 10 },
  baggageInfo: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', flex: 1 },
  baggageType: { fontSize: 16, fontWeight: '600', color: '#333', marginLeft: 12 },
  baggageStatus: { fontSize: 14, fontWeight: 'bold', color: '#2E7D32' },
  baggagePrice: { fontSize: 14, fontWeight: '600', color: '#333' },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  priceLabel: { fontSize: 14, color: '#666' },
  selectButton: { backgroundColor: '#007AFF', paddingHorizontal: 40, paddingVertical: 15, borderRadius: 15 },
  selectButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});