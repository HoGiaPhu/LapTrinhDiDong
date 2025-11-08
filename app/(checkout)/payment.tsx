import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  ScrollView,
  TextInput,
  ActivityIndicator,
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../../context/BookingContext';
import { useAuth } from '../../context/AuthContext'; // <-- 1. IMPORT AUTH CONTEXT

const savedPayment = { type: 'MasterCard', lastFour: '9876' };

export default function PaymentScreen() {
  const router = useRouter();
  const { state } = useBooking(); 
  const { token } = useAuth(); // <-- 2. LẤY TOKEN
  
  const finalPrice = state.totalPrice.toFixed(2);
  const [paymentMethod, setPaymentMethod] = useState<'saved' | 'new'>('saved');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCheckout = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      // *** GỌI API ĐỂ LƯU BOOKING ***
      const response = await fetch('http://localhost:4000/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}` // <-- 3. GỬI TOKEN
        },
        body: JSON.stringify(state), // Gửi toàn bộ state từ Context
      });

      if (!response.ok) {
        throw new Error('Thanh toán thất bại, vui lòng thử lại.');
      }

      const result = await response.json();
      console.log('Booking thành công, ID:', result.bookingId);
      
      router.push({
        pathname: '/(checkout)/bookingSuccess',
      });

    } catch (err: any) {
      console.error(err);
      alert(err.message); 
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Payment</Text>
        <Text style={styles.headerSubtitle}>Confirm and pay</Text>
      </View>

      <ScrollView style={styles.scrollContainer}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment method</Text>
          <TouchableOpacity 
            style={[styles.optionCard, paymentMethod === 'saved' && styles.optionCardSelected]}
            onPress={() => setPaymentMethod('saved')}
          >
            <FontAwesome name="credit-card" size={24} color="#007AFF" />
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>{`${savedPayment.type} * ${savedPayment.lastFour}`}</Text>
            </View>
            <View style={styles.radio}>
              {paymentMethod === 'saved' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.optionCard, paymentMethod === 'new' && styles.optionCardSelected]}
            onPress={() => setPaymentMethod('new')}
          >
            <FontAwesome name="plus-circle" size={24} color="#555" />
            <View style={styles.optionInfo}>
              <Text style={styles.optionTitle}>New card</Text>
            </View>
            <View style={styles.radio}>
              {paymentMethod === 'new' && <View style={styles.radioInner} />}
            </View>
          </TouchableOpacity>
          {paymentMethod === 'new' && (
            <View style={styles.newCardForm}>
              <Text style={styles.formLabel}>Card Number</Text><TextInput style={styles.input} placeholder="XXXX XXXX XXXX XXXX" />
              <View style={styles.inputRow}>
                <View style={styles.inputHalf}><Text style={styles.formLabel}>Expiry</Text><TextInput style={styles.input} placeholder="MM/YY" /></View>
                <View style={styles.inputHalf}><Text style={styles.formLabel}>CVV</Text><TextInput style={styles.input} placeholder="123" /></View>
              </View>
            </View>
          )}
        </View>

        {/* === TÓM TẮT TỪ CONTEXT === */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Traveller details</Text>
          <View style={styles.infoRow}>
            <FontAwesome name="user-o" size={16} color="#666" />
            <Text style={styles.infoText}>{`${state.passenger.firstName} ${state.passenger.lastName}`}</Text>
            <Text style={styles.infoSubText}>{`${state.adults} Adult`}</Text>
          </View>
        </View>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact details</Text>
          <View style={styles.infoRow}>
            <FontAwesome name="envelope-o" size={16} color="#666" />
            <Text style={styles.infoText}>{state.passenger.email}</Text>
          </View>
          <View style={styles.infoRow}>
            <FontAwesome name="phone-square" size={16} color="#666" />
            <Text style={styles.infoText}>{state.passenger.phone}</Text>
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalPrice}>${finalPrice}</Text>
          <Text style={styles.priceLabel}>{`${state.adults + state.children + state.infants} traveller(s)`}</Text>
        </View>
        <TouchableOpacity style={styles.nextButton} onPress={handleCheckout} disabled={isSubmitting}>
          {isSubmitting ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.nextButtonText}>Checkout</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

// === Stylesheet ===
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  header: { backgroundColor: '#FFFFFF', padding: 20, borderBottomWidth: 1, borderBottomColor: '#E0E0E0' },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  headerSubtitle: { fontSize: 16, color: '#666', marginTop: 4 },
  scrollContainer: { flex: 1, padding: 15 },
  section: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 15, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E', marginBottom: 15 },
  optionCard: { flexDirection: 'row', alignItems: 'center', padding: 15, borderRadius: 10, borderWidth: 1.5, borderColor: '#E0E0E0', marginBottom: 10, gap: 15 },
  optionCardSelected: { borderColor: '#007AFF', backgroundColor: '#E6F2FF' },
  optionInfo: { flex: 1 },
  optionTitle: { fontSize: 16, fontWeight: '600', color: '#333' },
  radio: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: '#007AFF', alignItems: 'center', justifyContent: 'center' },
  radioInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: '#007AFF' },
  newCardForm: { marginTop: 10, paddingTop: 15, borderTopWidth: 1, borderTopColor: '#F0F0F0' },
  formLabel: { fontSize: 14, color: '#666', marginBottom: 5 },
  input: { backgroundColor: '#F3F4F6', borderRadius: 10, padding: 12, fontSize: 16, marginBottom: 10 },
  inputRow: { flexDirection: 'row', gap: 10 },
  inputHalf: { flex: 1 },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, gap: 12 },
  infoText: { fontSize: 16, color: '#333' },
  infoSubText: { fontSize: 14, color: '#777', marginLeft: 'auto' },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  priceLabel: { fontSize: 14, color: '#666' },
  nextButton: { backgroundColor: '#007AFF', paddingHorizontal: 40, paddingVertical: 15, borderRadius: 15, minWidth: 130, alignItems: 'center' },
  nextButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});