import React, { useState } from 'react';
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

type CabinClass = 'Economy' | 'Premium Economy' | 'Business' | 'First';
const cabinClasses: CabinClass[] = ['Economy', 'Premium Economy', 'Business', 'First'];

export default function TravellerModal() {
  const router = useRouter();
  const { state, setPassengers } = useBooking();
  const [adults, setAdults] = useState(state.adults);
  const [children, setChildren] = useState(state.children);
  const [infants, setInfants] = useState(state.infants);
  const [selectedClass, setSelectedClass] = useState<CabinClass>(state.cabinClass as CabinClass);

  const handleDone = () => {
    setPassengers({
      ...state,
      adults: adults,
      children: children,
      infants: infants,
      cabinClass: selectedClass,
    });
    router.back();
  };

  const Counter = ({ title, description, value, onIncrease, onDecrease }: {
    title: string, description: string, value: number, onIncrease: () => void, onDecrease: () => void,
  }) => (
    <View style={styles.counterRow}>
      <View style={styles.counterInfo}>
        <Text style={styles.counterTitle}>{title}</Text>
        <Text style={styles.counterDescription}>{description}</Text>
      </View>
      <View style={styles.counterControls}>
        <TouchableOpacity 
          style={[styles.counterButton, value === (title === 'Adults' ? 1 : 0) && styles.disabledButton]} 
          onPress={onDecrease}
          disabled={value === (title === 'Adults' ? 1 : 0)}
        >
          <FontAwesome name="minus" size={16} color="#007AFF" />
        </TouchableOpacity>
        <Text style={styles.counterValue}>{value}</Text>
        <TouchableOpacity style={styles.counterButton} onPress={onIncrease}>
          <FontAwesome name="plus" size={16} color="#007AFF" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <FontAwesome name="close" size={24} color="#555" />
        </TouchableOpacity>
        <Text style={styles.title}>Traveller</Text>
      </View>
      
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.section}>
          <Counter 
            title="Adults"
            description="12+ years"
            value={adults}
            onIncrease={() => setAdults(adults + 1)}
            onDecrease={() => setAdults(adults > 1 ? adults - 1 : 1)}
          />
          <Counter 
            title="Children"
            description="2-12 years"
            value={children}
            onIncrease={() => setChildren(children + 1)}
            onDecrease={() => setChildren(children > 0 ? children - 1 : 0)}
          />
          <Counter 
            title="Infants"
            description="Under 2 years"
            value={infants}
            onIncrease={() => setInfants(infants + 1)}
            onDecrease={() => setInfants(infants > 0 ? infants - 1 : 0)}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cabin Class</Text>
          {cabinClasses.map((item) => (
            <TouchableOpacity 
              key={item}
              style={[styles.classButton, selectedClass === item && styles.activeClassButton]}
              onPress={() => setSelectedClass(item)}
            >
              <Text style={[styles.classButtonText, selectedClass === item && styles.activeClassButtonText]}>
                {item}
              </Text>
              {selectedClass === item && (
                <FontAwesome name="check" size={16} color="#FFFFFF" />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
          <Text style={styles.doneButtonText}>Done</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', padding: 15, borderBottomWidth: 1, borderBottomColor: '#E0E0E0', backgroundColor: '#FFFFFF', position: 'relative' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  closeButton: { position: 'absolute', left: 15, padding: 5 },
  scrollContainer: { flex: 1 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 10, margin: 15, padding: 15, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 2 },
  counterRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  counterInfo: { flex: 1 },
  counterTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  counterDescription: { fontSize: 14, color: '#888', marginTop: 2 },
  counterControls: { flexDirection: 'row', alignItems: 'center' },
  counterButton: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#E6F2FF', alignItems: 'center', justifyContent: 'center', marginHorizontal: 10 },
  disabledButton: { backgroundColor: '#F3F4F6' },
  counterValue: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E', minWidth: 20, textAlign: 'center' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  classButton: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: 10, borderWidth: 1, borderColor: '#E0E0E0', marginBottom: 10 },
  activeClassButton: { backgroundColor: '#007AFF', borderColor: '#007AFF' },
  classButtonText: { fontSize: 16, fontWeight: '600', color: '#333' },
  activeClassButtonText: { color: '#FFFFFF' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF' },
  doneButton: { backgroundColor: '#007AFF', padding: 18, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  doneButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});