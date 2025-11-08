import React, { useState, useMemo } from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../../context/BookingContext';

type CheckedBagOption = 'none' | 'one_bag';
type InsuranceOption = 'none' | 'plus';

const CHECKED_BAG_PRICE = 19.99;
const INSURANCE_PRICE = 25.50;

export default function BaggageScreen() {
  const router = useRouter();
  const { state, setAddons, updateTotalPrice } = useBooking();
  
  const { price, flightId } = useLocalSearchParams();
  const basePrice = parseFloat(price as string || '806');

  const [checkedBag, setCheckedBag] = useState<CheckedBagOption>(state.checkedBag);
  const [insurance, setInsurance] = useState<InsuranceOption>(state.insurance);

  const totalPrice = useMemo(() => {
    let total = basePrice; // Bắt đầu từ giá gốc
    if (checkedBag === 'one_bag') total += CHECKED_BAG_PRICE;
    if (insurance === 'plus') total += INSURANCE_PRICE;
    return total.toFixed(2);
  }, [basePrice, checkedBag, insurance]);

  const handleNext = () => {
    setAddons({ ...state, checkedBag: checkedBag, insurance: insurance });
    updateTotalPrice(parseFloat(totalPrice)); 
    
    router.push({
      pathname: '/(checkout)/seatSelection',
      params: { price: totalPrice, flightId },
    });
  };

  const OptionCard = ({ title, price, description, isSelected, onPress }: {
    title: string, price: string, description?: string, isSelected: boolean, onPress: () => void
  }) => (
    <TouchableOpacity 
      style={[styles.optionCard, isSelected && styles.optionCardSelected]}
      onPress={onPress}
    >
      <View style={styles.radio}>
        {isSelected && <View style={styles.radioInner} />}
      </View>
      <View style={styles.optionInfo}>
        <Text style={styles.optionTitle}>{title}</Text>
        {description && <Text style={styles.optionDesc}>{description}</Text>}
      </View>
      <Text style={styles.optionPrice}>{price}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Cabin bags</Text>
          <View style={[styles.optionCard, styles.optionCardIncluded]}>
            <FontAwesome name="check-circle" size={22} color="#2E7D32" />
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>Personal item only</Text>
              <Text style={styles.optionDesc}>Included per traveller</Text>
            </View>
            <Text style={styles.optionPrice}>Included</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Checked bags</Text>
          <OptionCard
            title="No checked bag"
            description="Max weight 22.1 lbs"
            price="$00.00"
            isSelected={checkedBag === 'none'}
            onPress={() => setCheckedBag('none')}
          />
          <OptionCard
            title="1 checked bag"
            description="Max weight 22.1 lbs"
            price={`from $${CHECKED_BAG_PRICE.toFixed(2)}`}
            isSelected={checkedBag === 'one_bag'}
            onPress={() => setCheckedBag('one_bag')}
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Travel protection</Text>
          <View style={styles.insuranceInfoBox}>
            <Text style={styles.insuranceText}>☑ Duis aute irure dolor in reprehenderit...</Text>
          </View>
          <OptionCard
            title="Basic Protection"
            price={`$${INSURANCE_PRICE.toFixed(2)}`}
            isSelected={insurance === 'plus'}
            onPress={() => setInsurance('plus')}
          />
          <OptionCard
            title="No insurance"
            price="$00.00"
            isSelected={insurance === 'none'}
            onPress={() => setInsurance('none')}
          />
        </View>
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
  scrollContainer: { flex: 1, padding: 15 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 15, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E', marginBottom: 15 },
  optionCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0E0E0', marginBottom: 10 },
  optionCardSelected: { borderColor: '#007AFF', backgroundColor: '#E6F2FF' },
  optionCardIncluded: { borderColor: '#C8E6C9', backgroundColor: '#F1F8E9', gap: 12 },
  optionInfo: { flex: 1, marginHorizontal: 12 },
  optionTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  optionDesc: { fontSize: 14, color: '#777', marginTop: 2 },
  optionPrice: { fontSize: 16, fontWeight: 'bold', color: '#1E1E1E' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#007AFF', alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#007AFF' },
  insuranceInfoBox: { padding: 15, backgroundColor: '#F3F4F6', borderRadius: 8, marginBottom: 15 },
  insuranceText: { fontSize: 14, color: '#555', lineHeight: 20, marginBottom: 5 },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  priceLabel: { fontSize: 14, color: '#666' },
  nextButton: { backgroundColor: '#007AFF', paddingHorizontal: 50, paddingVertical: 15, borderRadius: 15 },
  nextButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});