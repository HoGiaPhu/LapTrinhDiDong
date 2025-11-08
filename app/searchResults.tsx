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
  departureTime: string;
  departureAirport: string;
  arrivalTime: string;
  arrivalAirport: string;
  duration: string;
  stops: string;
  price: number;
};

const FlightCard = ({ flight, onPress }: { flight: Flight, onPress: () => void }) => {
  const isReturnFlight = flight.departureAirport !== 'LCY'; 

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardHeader}>
        <View style={styles.airlineInfo}>
          <View style={styles.airlineLogo}></View>
          <Text style={styles.airlineName}>{flight.airline}</Text>
        </View>
        <Text style={styles.flightPrice}>${flight.price}</Text>
      </View>
      <View style={styles.flightDetails}>
        <View style={styles.flightColumn}>
          <Text style={styles.flightTime}>{flight.departureTime}</Text>
          <Text style={styles.flightAirport}>{flight.departureAirport}</Text>
        </View>
        <View style={styles.flightCenterColumn}>
          <Text style={styles.flightDuration}>{flight.duration}</Text>
          <View style={styles.line}><View style={styles.dot}></View></View>
          <Text style={styles.flightStops}>{flight.stops}</Text>
        </View>
        <View style={[styles.flightColumn, { alignItems: 'flex-end' }]}>
          <Text style={styles.flightTime}>{flight.arrivalTime}</Text>
          <Text style={styles.flightAirport}>{flight.arrivalAirport}</Text>
        </View>
      </View>
      {isReturnFlight && (
        <View style={styles.returnTag}><Text style={styles.returnTagText}>Return flight</Text></View>
      )}
    </TouchableOpacity>
  );
};

export default function SearchResultsScreen() {
  const router = useRouter();
  const { state, setSearchDetails } = useBooking(); 
  
  const params = useLocalSearchParams();
  const { from = state.from, to = state.to, departureDate = state.departureDate, returnDate = state.returnDate } = params;

  const [flights, setFlights] = useState<Flight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchFlights = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`http://localhost:4000/api/flights/search?from=${from}&to=${to}`);
        
        if (!response.ok) throw new Error('Không thể tải dữ liệu chuyến bay');
        
        const data = await response.json();
        
        const mappedData = data.map((item: any) => ({
          ...item,
          id: item._id,
        }));
        setFlights(mappedData);
        
      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchFlights();
  }, [from, to]); 

  const handleSelectFlight = (flight: Flight) => {
    
    setSearchDetails({ selectedOutboundFlight: flight.id });
    
    router.push({
      pathname: '/flightDetails',
      params: { flightId: flight.id },
    });
  };

  const renderContent = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />;
    }
    if (error) {
      return <Text style={styles.errorText}>Lỗi: {error}</Text>;
    }
    if (flights.length === 0) {
      return <Text style={styles.errorText}>Không tìm thấy chuyến bay nào.</Text>;
    }
    
    const departureFlights = flights.filter(f => f.departureAirport === from);
    const returnFlights = flights.filter(f => f.departureAirport === to);

    return (
      <>
        <Text style={styles.listSectionTitle}>Departure - {departureDate}</Text>
        {departureFlights.map(flight => (
            <FlightCard key={flight.id} flight={flight} onPress={() => handleSelectFlight(flight)} />
        ))}
        <Text style={styles.listSectionTitle}>Return - {returnDate}</Text>
        {returnFlights.map(flight => (
            <FlightCard key={flight.id} flight={flight} onPress={() => handleSelectFlight(flight)} />
        ))}
      </>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.searchHeader}>
        <Text style={styles.headerTitle}>{`${from} - ${to}`}</Text>
        <Text style={styles.headerSubtitle}>{`${departureDate} - ${returnDate}, ${state.adults + state.children + state.infants} traveller`}</Text>
      </View>
      
      <View style={styles.filterBar}>
        <TouchableOpacity style={styles.filterChip} onPress={() => router.push('/filterModal')}>
          <FontAwesome name="sliders" size={16} color="#007AFF" />
          <Text style={styles.filterChipText}>Sort & Filters</Text>
        </TouchableOpacity>
        {/* ... các chip khác ... */}
      </View>
      
      <ScrollView style={styles.resultsList}>
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

// === Stylesheet (Không thay đổi) ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  searchHeader: { backgroundColor: '#FFFFFF', padding: 20, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 22, fontWeight: 'bold', color: '#1E1E1E' },
  headerSubtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  filterBar: { flexDirection: 'row', paddingHorizontal: 15, paddingVertical: 10, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  filterChip: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8, marginRight: 10, gap: 6 },
  activeFilterChip: { backgroundColor: '#E6F2FF' },
  filterChipText: { fontSize: 14, fontWeight: '600', color: '#333' },
  activeFilterChipText: { color: '#007AFF' },
  resultsList: { flex: 1 },
  listSectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 10 },
  errorText: { textAlign: 'center', marginTop: 40, fontSize: 16, color: '#666' },
  card: { backgroundColor: '#FFFFFF', borderRadius: 15, marginHorizontal: 15, marginBottom: 15, padding: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 3 },
  cardHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#F0F0F0', paddingBottom: 10 },
  airlineInfo: { flexDirection: 'row', alignItems: 'center' },
  airlineLogo: { width: 24, height: 24, borderRadius: 12, backgroundColor: '#E0E0E0', marginRight: 8 },
  airlineName: { fontSize: 14, color: '#666' },
  flightPrice: { fontSize: 20, fontWeight: 'bold', color: '#007AFF' },
  flightDetails: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 15 },
  flightColumn: { flex: 1 },
  flightTime: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  flightAirport: { fontSize: 14, color: '#666', marginTop: 4 },
  flightCenterColumn: { flex: 1, alignItems: 'center' },
  flightDuration: { fontSize: 13, color: '#888' },
  line: { width: '80%', height: 1, backgroundColor: '#E0E0E0', marginVertical: 4, alignItems: 'center', justifyContent: 'center' },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#888', position: 'absolute' },
  flightStops: { fontSize: 13, color: '#888', fontWeight: '600' },
  returnTag: { alignSelf: 'flex-start', backgroundColor: '#FFF8E1', borderRadius: 5, paddingHorizontal: 8, paddingVertical: 4, marginTop: 10 },
  returnTagText: { color: '#F57C00', fontSize: 12, fontWeight: 'bold' },
});