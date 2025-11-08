import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../context/BookingContext';

type MultiCityFlight = {
  id: number;
  from: string;
  to: string;
  date: string;
};

export default function FlightSearchScreen() {
  const router = useRouter();
  const { state } = useBooking();

  const [activeTab, setActiveTab] = useState<'Round-trip' | 'One-way' | 'Multi-city'>('Round-trip');
  const [multiCityFlights, setMultiCityFlights] = useState<MultiCityFlight[]>([
    { id: 1, from: 'From', to: 'To', date: 'Fri, Jul 14' },
    { id: 2, from: 'From', to: 'To', date: 'Fri, Jul 14' },
  ]);

  const { from, to, departureDate, returnDate, adults, children, infants, cabinClass } = state;
  const travellersText = `${adults + children + infants} traveller${(adults + children + infants > 1) ? 's' : ''}`;
  
  const handleSearch = () => {
    let params: any = { type: activeTab };
    if (activeTab === 'Round-trip') {
      params = { ...params, from, to, departureDate, returnDate };
    } else if (activeTab === 'One-way') {
      params = { ...params, from, to, departureDate };
    } else {
      params = { ...params, flights: JSON.stringify(multiCityFlights) };
    }
    router.push({ pathname: '/searchResults', params: params });
  };

  const openLocationModal = (field: 'from' | 'to', index: number = -1) => {
    router.push({ pathname: '/locationSearchModal', params: { field, index } });
  };

  const openDateModal = (index: number = -1) => {
    router.push({ pathname: '/datePickerModal', params: { mode: activeTab === 'Round-trip' ? 'range' : 'single', index }});
  };

  const openTravellerModal = () => {
    router.push('/travellerModal');
  };
  const TabSelector = () => (
    <View style={styles.tabContainer}>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'Round-trip' && styles.activeTab]}
        onPress={() => setActiveTab('Round-trip')}
      >
        <Text style={[styles.tabText, activeTab === 'Round-trip' && styles.activeTabText]}>
          Round-trip
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'One-way' && styles.activeTab]}
        onPress={() => setActiveTab('One-way')}
      >
        <Text style={[styles.tabText, activeTab === 'One-way' && styles.activeTabText]}>
          One-way
        </Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={[styles.tab, activeTab === 'Multi-city' && styles.activeTab]}
        onPress={() => setActiveTab('Multi-city')}
      >
        <Text style={[styles.tabText, activeTab === 'Multi-city' && styles.activeTabText]}>
          Multi-city
        </Text>
      </TouchableOpacity>
    </View>
  );

  const RoundTripForm = () => (
    <View>
      <View style={styles.locationContainer}>
        <TouchableOpacity style={styles.locationField} onPress={() => openLocationModal('from')}>
          <Text style={styles.fieldLabel}>From</Text>
          <Text style={styles.fieldValue}>{from}</Text>
        </TouchableOpacity>
        <FontAwesome name="exchange" size={20} color="#007AFF" style={styles.exchangeIcon} />
        <TouchableOpacity style={styles.locationField} onPress={() => openLocationModal('to')}>
          <Text style={styles.fieldLabel}>To</Text>
          <Text style={styles.fieldValue}>{to}</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.dateContainer}>
        <TouchableOpacity style={styles.dateField} onPress={() => openDateModal()}>
          <FontAwesome name="calendar" size={18} color="#666" />
          <Text style={styles.fieldValue}>{departureDate}</Text> 
        </TouchableOpacity>
        <TouchableOpacity style={styles.dateField} onPress={() => openDateModal()}>
          <FontAwesome name="calendar" size={18} color="#666" />
          <Text style={styles.fieldValue}>{returnDate || 'Return'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  const OneWayForm = () => (
    <View>
      <TouchableOpacity style={styles.formRow} onPress={() => openLocationModal('from')}>
        <FontAwesome name="plane" size={20} color="#666" style={styles.fieldIcon} />
        <Text style={styles.fieldValue}>{from}</Text> 
      </TouchableOpacity>
      <TouchableOpacity style={styles.formRow} onPress={() => openLocationModal('to')}>
        <FontAwesome name="plane" size={20} color="#666" style={styles.fieldIcon} />
        <Text style={styles.fieldValue}>{to}</Text> 
      </TouchableOpacity>
      <TouchableOpacity style={styles.formRow} onPress={() => openDateModal()}>
        <FontAwesome name="calendar" size={20} color="#666" style={styles.fieldIcon} />
        <Text style={styles.fieldValue}>{departureDate}</Text> 
      </TouchableOpacity>
    </View>
  );

  const MultiCityForm = () => (
    <View>
      {multiCityFlights.map((flight, index) => (
        <View key={flight.id} style={styles.multiFlightContainer}>
          <Text style={styles.multiFlightHeader}>Flight {index + 1}</Text>
          <TouchableOpacity style={styles.formRow} onPress={() => openLocationModal('from', index)}>
            <FontAwesome name="plane" size={20} color="#666" style={styles.fieldIcon} />
            <Text style={styles.fieldValue}>{flight.from}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.formRow} onPress={() => openLocationModal('to', index)}>
            <FontAwesome name="plane" size={20} color="#666" style={styles.fieldIcon} />
            <Text style={styles.fieldValue}>{flight.to}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.formRow} onPress={() => openDateModal(index)}>
            <FontAwesome name="calendar" size={20} color="#666" style={styles.fieldIcon} />
            <Text style={styles.fieldValue}>{flight.date}</Text>
          </TouchableOpacity>
        </View>
      ))}
      <TouchableOpacity 
        style={styles.addFlightButton}
        onPress={() => {
          setMultiCityFlights([
            ...multiCityFlights,
            { id: Date.now(), from: 'From', to: 'To', date: 'Select Date' }
          ]);
        }}
      >
        <FontAwesome name="plus" size={16} color="#007AFF" />
        <Text style={styles.addFlightText}>Add flight</Text>
      </TouchableOpacity>
    </View>
  );


  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TabSelector />
        <View style={styles.formContainer}>
          {activeTab === 'Round-trip' && <RoundTripForm />}
          {activeTab === 'One-way' && <OneWayForm />}
          {activeTab === 'Multi-city' && <MultiCityForm />}
        </View>
        <View style={styles.optionsContainer}>
          <TouchableOpacity style={styles.optionButton} onPress={openTravellerModal}>
            <FontAwesome name="user" size={18} color="#666" />
            <Text style={styles.optionText}>{travellersText}</Text>
          </TouchableOpacity>
          <View style={styles.optionSeparator} />
          <TouchableOpacity style={styles.optionButton} onPress={openTravellerModal}>
            <FontAwesome name="briefcase" size={18} color="#666" />
            <Text style={styles.optionText}>{cabinClass}</Text> 
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Text style={styles.searchButtonText}>Search flights</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  scrollContent: { padding: 20 },
  tabContainer: { flexDirection: 'row', backgroundColor: '#F3F4F6', borderRadius: 10, padding: 4, marginBottom: 20 },
  tab: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  activeTab: { backgroundColor: '#FFFFFF', shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 3, elevation: 3 },
  tabText: { fontSize: 14, fontWeight: '600', color: '#666' },
  activeTabText: { color: '#1E1E1E' },
  formContainer: { marginBottom: 20 },
  locationContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F3F4F6', borderRadius: 15, padding: 10 },
  locationField: { flex: 1, padding: 10 },
  fieldLabel: { fontSize: 14, color: '#888', marginBottom: 4 },
  fieldValue: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  exchangeIcon: { marginHorizontal: 10 },
  dateContainer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15, gap: 10 },
  dateField: { flex: 1, flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 15, padding: 20, gap: 12 },
  formRow: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 15, padding: 20, marginBottom: 15 },
  fieldIcon: { marginRight: 15 },
  multiFlightContainer: { marginBottom: 10, padding: 15, backgroundColor: '#FFF', borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 15 },
  multiFlightHeader: { fontSize: 16, fontWeight: 'bold', marginBottom: 10, color: '#007AFF' },
  addFlightButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, borderRadius: 10, backgroundColor: '#E6F2FF', marginTop: 10 },
  addFlightText: { color: '#007AFF', fontSize: 16, fontWeight: 'bold', marginLeft: 8 },
  optionsContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 15, paddingHorizontal: 20, paddingVertical: 10 },
  optionButton: { flex: 1, flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
  optionText: { fontSize: 16, fontWeight: '600', color: '#333' },
  optionSeparator: { width: 1, height: '60%', backgroundColor: '#D1D5DB', marginHorizontal: 10 },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#F0F0F0', backgroundColor: '#FFFFFF' },
  searchButton: { backgroundColor: '#007AFF', padding: 18, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  searchButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});