import React, { useState, useMemo } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  ScrollView,
  TextInput,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../context/BookingContext';

// Kiểu dữ liệu cho một địa điểm
type Location = {
  id: string;
  type: 'city' | 'airport' | 'special';
  name: string;
  description: string;
  distance?: string;
  code?: string;
};

// --- Dữ liệu giả (ĐÃ CẬP NHẬT) ---
// (Vì chúng ta không có API cho sân bay)
const allLocations: Location[] = [
  // Đã có
  { id: 'lon_uk', type: 'city', name: 'London', description: 'United Kingdom' },
  { id: 'lcy', type: 'airport', name: 'London City Airport', description: '20 km to destination', code: 'LCY' },
  { id: 'lhr', type: 'airport', name: 'Heathrow Airport', description: '11 km to destination', code: 'LHR' },
  { id: 'nyc_usa', type: 'city', name: 'New York', description: 'USA' },
  { id: 'jfk', type: 'airport', name: 'John F. Kennedy Internation...', description: '20 km to destination', code: 'JFK' },
  { id: 'lga', type: 'airport', name: 'LaGuardia Airport', description: '13 km to destination', code: 'LGA' },
  
  { id: 'hkg', type: 'city', name: 'HongKong', description: 'Hong Kong SAR China' },
  { id: 'tky', type: 'city', name: 'Tokyo', description: 'Japan' },
  { id: 'par', type: 'city', name: 'Paris', description: 'France' },
  { id: 'sat', type: 'city', name: 'San Antonio', description: 'USA' },
  
  { id: 'anywhere', type: 'special', name: 'Anywhere', description: 'Trips to anywhere in the world' },
];


export default function LocationSearchModal() {
  const router = useRouter();
  const { state, setSearchDetails } = useBooking();
  
  const params = useLocalSearchParams();
  const field = params.field as 'from' | 'to';
  
  const [searchQuery, setSearchQuery] = useState('');

  const filteredLocations = useMemo(() => {
    if (!searchQuery) return allLocations;
    const query = searchQuery.toLowerCase();
    return allLocations.filter(
      (loc) =>
        loc.name.toLowerCase().includes(query) ||
        loc.description.toLowerCase().includes(query) ||
        loc.code?.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const title = field === 'from' ? 'Where from?' : 'Where to?';

  const handleSelectLocation = (location: Location) => {
    // Chỉ cập nhật `from` hoặc `to`, giữ nguyên phần còn lại của state
    // *** QUAN TRỌNG: Lưu "name" (ví dụ: "London", "Tokyo")
    // để khớp với dữ liệu database của bạn
    if (field === 'from') {
      setSearchDetails({ ...state, from: location.name });
    } else {
      setSearchDetails({ ...state, to: location.name });
    }
    router.back();
  };

  const renderLocationItem = (location: Location) => (
    <TouchableOpacity 
      key={location.id} 
      style={styles.resultItem}
      onPress={() => handleSelectLocation(location)}
    >
      <View style={styles.iconContainer}>
        {location.type === 'city' && <FontAwesome name="building" size={20} color="#555" />}
        {location.type === 'airport' && <FontAwesome name="plane" size={20} color="#555" />}
        {location.type === 'special' && <FontAwesome name="globe" size={20} color="#555" />}
      </View>
      <View style={styles.resultInfo}>
        <Text style={styles.resultName}>{location.name}</Text>
        <Text style={styles.resultDescription}>{location.description}</Text>
      </View>
      {location.code && (
        <Text style={styles.resultCode}>{location.code}</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <FontAwesome name="close" size={24} color="#555" />
        </TouchableOpacity>
      </View>

      <View style={styles.searchContainer}>
        <FontAwesome name="search" size={18} color="#888" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={title}
          placeholderTextColor="#888"
          value={searchQuery}
          onChangeText={setSearchQuery}
          autoFocus={true}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <FontAwesome name="times-circle" size={18} color="#AAA" />
          </TouchableOpacity>
        )}
      </View>

      <ScrollView 
        style={styles.resultsList}
        keyboardShouldPersistTaps="handled"
      >
        {filteredLocations.length > 0 ? (
          filteredLocations.map(renderLocationItem)
        ) : (
          <Text style={styles.noResultsText}>No results found.</Text>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// === Stylesheet (Không thay đổi) ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0', position: 'relative' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  closeButton: { position: 'absolute', left: 15, padding: 5 },
  searchContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#F3F4F6', borderRadius: 10, margin: 15, paddingHorizontal: 15 },
  searchIcon: { marginRight: 10 },
  searchInput: { flex: 1, height: 50, fontSize: 16, color: '#1E1E1E' },
  resultsList: { flex: 1 },
  resultItem: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 20, paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  iconContainer: { width: 40, height: 40, borderRadius: 8, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 15 },
  resultInfo: { flex: 1 },
  resultName: { fontSize: 16, fontWeight: '600', color: '#333' },
  resultDescription: { fontSize: 14, color: '#777', marginTop: 2 },
  resultCode: { fontSize: 14, fontWeight: 'bold', color: '#555' },
  noResultsText: { textAlign: 'center', marginTop: 30, fontSize: 16, color: '#888' },
});