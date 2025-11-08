import React, { useState } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../context/BookingContext';

type SortOption = 'Best' | 'Cheapest' | 'Fastest';
type StopsOption = 'Any stops' | '1 stop or nonstop' | 'Nonstop only';
type Airline = { id: string, name: string };

const sortOptions: SortOption[] = ['Best', 'Cheapest', 'Fastest'];
const stopsOptions: StopsOption[] = ['Any stops', '1 stop or nonstop', 'Nonstop only'];
const airlines: Airline[] = [
  { id: 'sky', name: 'SkyHaven' },
  { id: 'eco', name: 'EcoWings' },
  { id: 'cca', name: 'CC Air' },
  { id: 'fen', name: 'Fendi Air' },
];

export default function FilterModal() {
  const router = useRouter();
  const { state, setAddons } = useBooking();
  const [selectedSort, setSelectedSort] = useState<SortOption>('Best');
  const [selectedStops, setSelectedStops] = useState<StopsOption>('Nonstop only');
  const [selectedAirlines, setSelectedAirlines] = useState<string[]>(['sky', 'eco']);

  const handleShowResults = () => {
    router.back();
  };

  const toggleAirline = (id: string) => {
    setSelectedAirlines(prev => 
      prev.includes(id) 
        ? prev.filter(airlineId => airlineId !== id)
        : [...prev, id]
    );
  };
  
  const handleSelectAll = () => setSelectedAirlines(airlines.map(a => a.id));
  const handleClearAll = () => setSelectedAirlines([]);

  const RadioGroup = ({ title, options, selected, onSelect }: {
    title: string, options: string[], selected: string, onSelect: (option: any) => void
  }) => (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {options.map((option) => (
        <TouchableOpacity key={option} style={styles.optionRow} onPress={() => onSelect(option)}>
          <Text style={styles.optionText}>{option}</Text>
          <View style={styles.radio}>
            {selected === option && <View style={styles.radioInner} />}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );

  const CheckboxGroup = ({ title, options, selected, onToggle, onSelectAll, onClearAll }: {
    title: string, options: Airline[], selected: string[], onToggle: (id: string) => void, onSelectAll: () => void, onClearAll: () => void
  }) => (
    <View style={styles.section}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.headerActions}>
          <TouchableOpacity onPress={onSelectAll}><Text style={styles.actionText}>Select all</Text></TouchableOpacity>
          <Text style={styles.actionSeparator}>|</Text>
          <TouchableOpacity onPress={onClearAll}><Text style={styles.actionText}>Clear all</Text></TouchableOpacity>
        </View>
      </View>
      {options.map((option) => (
        <TouchableOpacity key={option.id} style={styles.optionRow} onPress={() => onToggle(option.id)}>
          <Text style={styles.optionText}>{option.name}</Text>
          <View style={[styles.checkbox, selected.includes(option.id) && styles.checkboxChecked]}>
            {selected.includes(option.id) && <FontAwesome name="check" size={14} color="#FFFFFF" />}
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <FontAwesome name="close" size={24} color="#555" />
        </TouchableOpacity>
        <Text style={styles.title}>Sorts & Filters</Text>
      </View>
      
      <ScrollView style={styles.scrollContainer}>
        <RadioGroup title="Sort by" options={sortOptions} selected={selectedSort} onSelect={setSelectedSort} />
        <RadioGroup title="Stops" options={stopsOptions} selected={selectedStops} onSelect={setSelectedStops} />
        <CheckboxGroup 
          title="Airlines"
          options={airlines}
          selected={selectedAirlines}
          onToggle={toggleAirline}
          onSelectAll={handleSelectAll}
          onClearAll={handleClearAll}
        />
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.doneButton} onPress={handleShowResults}>
          <Text style={styles.doneButtonText}>Show 20 of 30</Text>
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
  section: { backgroundColor: '#FFFFFF', borderRadius: 10, marginHorizontal: 15, marginTop: 15, padding: 15 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333' },
  headerActions: { flexDirection: 'row', gap: 6 },
  actionText: { fontSize: 14, color: '#007AFF', fontWeight: '500' },
  actionSeparator: { color: '#D1D5DB' },
  optionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  optionText: { fontSize: 16, color: '#333' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#007AFF', alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#007AFF' },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 2, borderColor: '#007AFF', backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  checkboxChecked: { backgroundColor: '#007AFF' },
  footer: { padding: 20, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF' },
  doneButton: { backgroundColor: '#007AFF', padding: 18, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  doneButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});