import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Calendar, DateData } from 'react-native-calendars';
import { MarkedDates } from 'react-native-calendars/src/types';
import { useBooking } from '../context/BookingContext';

const getFormattedDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};
const TODAY = getFormattedDate(new Date());

export default function DatePickerModal() {
  const router = useRouter();
  const { state, setSearchDetails } = useBooking();
  
  const { mode = 'single' } = useLocalSearchParams<{ mode: 'single' | 'range' | string }>();

  const [selectedDay, setSelectedDay] = useState(state.departureDate);
  const [startDate, setStartDate] = useState(state.departureDate);
  const [endDate, setEndDate] = useState(state.returnDate || '');
  const [markedDates, setMarkedDates] = useState<MarkedDates>({});

  const handleDayPress = (day: DateData) => {
    if (mode === 'single') {
      setSelectedDay(day.dateString);
      setMarkedDates({ [day.dateString]: { selected: true, selectedColor: '#007AFF', textColor: '#FFFFFF' } });
    } else {
      if (!startDate || (startDate && endDate)) {
        setStartDate(day.dateString);
        setEndDate('');
        setMarkedDates({ [day.dateString]: { startingDay: true, color: '#007AFF', textColor: '#FFFFFF' } });
      } else if (!endDate) {
        if (new Date(day.dateString) < new Date(startDate)) {
          setStartDate(day.dateString);
          setMarkedDates({ [day.dateString]: { startingDay: true, color: '#007AFF', textColor: '#FFFFFF' } });
          return;
        }
        setEndDate(day.dateString);
        const dates = createDateRange(startDate, day.dateString);
        setMarkedDates(dates);
      }
    }
  };

  const createDateRange = (start: string, end: string): MarkedDates => {
    const dates: MarkedDates = {};
    let currentDate = new Date(start);
    const endDate = new Date(end);
    while (currentDate <= endDate) {
      const dateString = getFormattedDate(currentDate);
      if (dateString === start) {
        dates[dateString] = { startingDay: true, color: '#007AFF', textColor: '#FFFFFF' };
      } else if (dateString === end) {
        dates[dateString] = { endingDay: true, color: '#007AFF', textColor: '#FFFFFF' };
      } else {
        dates[dateString] = { color: '#E6F2FF', textColor: '#007AFF' };
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return dates;
  };

  const handleDone = () => {
    if (mode === 'single') {
      setSearchDetails({ ...state, departureDate: selectedDay, returnDate: null });
    } else {
      setSearchDetails({ ...state, departureDate: startDate, returnDate: endDate });
    }
    router.back();
  };

  const renderSelectedDates = () => {
    if (mode === 'single') return selectedDay;
    if (!startDate) return 'Select departure date';
    if (!endDate) return `${startDate} - ...`;
    return `${startDate} - ${endDate}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.closeButton}>
          <FontAwesome name="close" size={24} color="#555" />
        </TouchableOpacity>
        <Text style={styles.title}>Date</Text>
        <TouchableOpacity onPress={handleDone} style={styles.doneButton}>
          <Text style={styles.doneText}>Done</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.selectedDatesContainer}>
        <Text style={styles.selectedDatesText}>{renderSelectedDates()}</Text>
        {mode === 'range' && (
          <Text style={styles.tripType}>Round-trip</Text>
        )}
      </View>

      <Calendar
        key={mode} 
        current={TODAY}
        minDate={TODAY}
        onDayPress={handleDayPress}
        markingType={mode === 'range' ? 'period' : 'custom'}
        markedDates={markedDates}
        theme={{
          calendarBackground: '#FFFFFF',
          textSectionTitleColor: '#555',
          todayTextColor: '#007AFF',
          dayTextColor: '#1E1E1E',
          textDisabledColor: '#D1D5DB',
          arrowColor: '#007AFF',
          monthTextColor: '#1E1E1E',
          textDayFontWeight: '500',
          textMonthFontWeight: 'bold',
          textDayHeaderFontWeight: '600',
          textDayFontSize: 16,
          textMonthFontSize: 18,
          textDayHeaderFontSize: 14,
          // @ts-ignore
          'stylesheet.calendar.header': {
            week: {
              marginTop: Platform.OS === 'ios' ? 6 : 2,
              flexDirection: 'row',
              justifyContent: 'space-around',
              borderBottomWidth: 1,
              borderBottomColor: '#F0F0F0',
              paddingBottom: 8,
            }
          }
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  title: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E' },
  closeButton: { padding: 5 },
  doneButton: { padding: 5 },
  doneText: { fontSize: 16, fontWeight: 'bold', color: '#007AFF' },
  selectedDatesContainer: { padding: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#F0F0F0' },
  selectedDatesText: { fontSize: 16, fontWeight: '600', color: '#333' },
  tripType: { fontSize: 14, fontWeight: '500', color: '#007AFF', backgroundColor: '#E6F2FF', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6, overflow: 'hidden' },
});