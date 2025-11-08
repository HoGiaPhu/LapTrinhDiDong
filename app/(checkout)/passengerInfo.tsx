import React, { useState, useEffect } from 'react';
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
import { useBooking } from '../../context/BookingContext'; 

export default function PassengerInfoScreen() {
  const router = useRouter();
  const { state, setPassengerInfo, updateTotalPrice } = useBooking(); 
  
  const { price, flightId } = useLocalSearchParams();

  useEffect(() => {
    updateTotalPrice(parseFloat(price as string));
  }, []);

  const [firstName, setFirstName] = useState(state.passenger.firstName);
  const [lastName, setLastName] = useState(state.passenger.lastName);
  const [gender, setGender] = useState(''); 
  const [email, setEmail] = useState(state.passenger.email);
  const [phone, setPhone] = useState(state.passenger.phone);
  
  const [errors, setErrors] = useState({ firstName: false, email: false });

  const handleNext = () => {
    const newErrors = { firstName: firstName === '', email: !email.includes('@') };
    setErrors(newErrors);

    if (!newErrors.firstName && !newErrors.email) {
      setPassengerInfo({ firstName, lastName, email, phone });
      
      router.push({
        pathname: '/(checkout)/baggage',
        params: { price, flightId },
      });
    }
  };
  
  const travellerCountText = `${state.adults + state.children + state.infants} traveller(s)`;

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollContainer}>
        <View style={styles.summaryCard}>
          <FontAwesome name="user-circle" size={32} color="#007AFF" />
          <View style={styles.summaryInfo}>
            <Text style={styles.summaryTitle}>Traveller: {travellerCountText}</Text>
          </View>
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Traveller: {state.adults} adult</Text> 
          <TextInput
            style={[styles.input, errors.firstName && styles.inputError]}
            placeholder="First name"
            placeholderTextColor="#888"
            value={firstName}
            onChangeText={setFirstName}
          />
          <TextInput
            style={styles.input}
            placeholder="Last name"
            placeholderTextColor="#888"
            value={lastName}
            onChangeText={setLastName}
          />
          <TextInput
            style={styles.input}
            placeholder="Gender (e.g., Male, Female)"
            placeholderTextColor="#888"
            value={gender}
            onChangeText={setGender}
          />
        </View>

        <View style={styles.formSection}>
          <Text style={styles.sectionTitle}>Contact details</Text> 
          <TextInput
            style={[styles.input, errors.email && styles.inputError]}
            placeholder="Your email"
            placeholderTextColor="#888"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <View style={styles.phoneInputContainer}>
            <View style={styles.countryCode}><Text style={styles.countryCodeText}>+07</Text></View>
            <TextInput
              style={styles.phoneInput}
              placeholder="Contact phone"
              placeholderTextColor="#888"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
          </View>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalPrice}>${price}</Text> 
          <Text style={styles.priceLabel}>{travellerCountText}</Text> 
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
  summaryCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#E6F2FF', padding: 15, borderRadius: 10, marginBottom: 20 },
  summaryInfo: { marginLeft: 15 },
  summaryTitle: { fontSize: 16, fontWeight: 'bold', color: '#005298' },
  formSection: { backgroundColor: '#FFFFFF', borderRadius: 10, padding: 15, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#1E1E1E', marginBottom: 15 },
  input: { backgroundColor: '#F3F4F6', borderRadius: 10, padding: 15, fontSize: 16, marginBottom: 10, borderWidth: 1, borderColor: '#F3F4F6' },
  inputError: { borderColor: '#E53E3E' },
  phoneInputContainer: { flexDirection: 'row' },
  countryCode: { backgroundColor: '#F3F4F6', borderRadius: 10, padding: 15, marginRight: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: '#F3F4F6' },
  countryCodeText: { fontSize: 16, color: '#333' },
  phoneInput: { flex: 1, backgroundColor: '#F3F4F6', borderRadius: 10, padding: 15, fontSize: 16, borderWidth: 1, borderColor: '#F3F4F6' },
  footer: { padding: 20, paddingBottom: 30, borderTopWidth: 1, borderTopColor: '#E0E0E0', backgroundColor: '#FFFFFF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalPrice: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E' },
  priceLabel: { fontSize: 14, color: '#666' },
  nextButton: { backgroundColor: '#007AFF', paddingHorizontal: 50, paddingVertical: 15, borderRadius: 15 },
  nextButtonText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
});