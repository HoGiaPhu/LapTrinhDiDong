import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  TouchableOpacity,
  ImageBackground, // <-- Import
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useBooking } from '../../context/BookingContext'; 

export default function BookingSuccessScreen() {
  const router = useRouter();
  const { state, resetBooking } = useBooking(); 

  const handleGoHome = () => {
    resetBooking(); 
    router.replace('/(tabs)' as any); 
  };
  
  const handleBookingDetail = () => {
    router.push('/bookingDetail' as any);
  };
  
  const InfoRow = ({ label, value, icon }: { label: string, value: string, icon: string }) => (
    <View style={styles.infoRow}>
      <FontAwesome name={icon as any} size={18} color="#666" style={styles.icon} />
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );

  return (
    // === SỬA LỖI Ở ĐÂY ===
    // 1. ImageBackground là component gốc
    <ImageBackground 
      source={require('../../assets/images/backgroundbooking.jpg')} 
      style={styles.backgroundImage} // Style này sẽ phủ kín màn hình
    >
      {/* 2. SafeAreaView dùng để căn giữa nội dung */}
      <SafeAreaView style={styles.container}>
        
        {/* 3. Thẻ nội dung */}
        <View style={styles.contentCard}>
          <View style={styles.successIconCircle}>
            <FontAwesome name="check" size={50} color="#FFFFFF" />
          </View>

          <Text style={styles.title}>Booking successful</Text>
          <Text style={styles.subtitle}>
            Chúc mừng! Vé của bạn đã được xác nhận.
          </Text>

          <View style={styles.divider} />

          {/* Chi tiết chuyến bay */}
          <View style={styles.flightRow}>
            <Text style={styles.airport}>{state.from.substring(0, 3).toUpperCase()}</Text>
            <View style={styles.line}><FontAwesome name="exchange" size={18} color="#888" /></View>
            <Text style={styles.airport}>{state.to.substring(0, 3).toUpperCase()}</Text>
          </View>
          <Text style={styles.flightDate}>{`${state.departureDate} - ${state.returnDate || ''}`}</Text>
          
          <View style={styles.divider} />

          {/* Chi tiết hành khách */}
          <InfoRow 
            label="Traveller" 
            value={`${state.passenger.firstName || 'User'} ${state.passenger.lastName || ''}`} 
            icon="user-o" 
          />
          <InfoRow label="Class" value={state.cabinClass} icon="briefcase" />
          <InfoRow label="Flight" value={state.returnDate ? 'Round-trip' : 'One-way'} icon="refresh" />
          <InfoRow label="Total" value={`$${state.totalPrice.toFixed(2)}`} icon="money" />
        </View>

        {/* Các nút bấm nằm BÊN NGOÀI thẻ trắng */}
        <TouchableOpacity 
          style={styles.buttonSecondary} 
          onPress={handleBookingDetail} 
        >
          <Text style={styles.buttonSecondaryText}>Booking detail</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.buttonPrimary} onPress={handleGoHome}>
          <Text style={styles.buttonPrimaryText}>Home</Text>
        </TouchableOpacity>

      </SafeAreaView>
    </ImageBackground>
  );
}

// === CẬP NHẬT STYLESHEET ===
const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%', // Đảm bảo phủ 100%
    height: '100%', // Đảm bảo phủ 100%
    resizeMode: 'cover',
    justifyContent: 'center', // Căn giữa nội dung theo chiều dọc
    alignItems: 'center', // Căn giữa nội dung theo chiều ngang
  },
  container: { 
    flex: 1, 
    justifyContent: 'center', // Căn giữa
    alignItems: 'center', // Căn giữa
    width: '100%', // Đảm bảo SafeAreaView chiếm đủ
  },
  contentCard: { // Đây là cái thẻ trắng
    padding: 20, 
    paddingTop: 50, // Thêm padding cho icon
    alignItems: 'center', 
    backgroundColor: 'white', // Nền trắng đục
    borderRadius: 20,
    width: '90%', 
    maxWidth: 400, 
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    position: 'relative', // Để đặt icon
  },
  successIconCircle: { 
    width: 80, 
    height: 80, 
    borderRadius: 40, 
    backgroundColor: '#2E7D32', 
    alignItems: 'center', 
    justifyContent: 'center', 
    // Đặt icon nằm một nửa trong, một nửa ngoài thẻ
    position: 'absolute',
    top: -40, 
  },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1E1E1E', textAlign: 'center', marginBottom: 5 },
  subtitle: { fontSize: 14, color: '#666', textAlign: 'center', marginBottom: 20 },
  
  // Các style chi tiết
  card: { width: '100%', backgroundColor: '#F3F4F6', borderRadius: 15, padding: 20, marginBottom: 20 },
  flightRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 5 },
  airport: { fontSize: 22, fontWeight: 'bold', color: '#333' },
  line: { flex: 1, height: 1, borderBottomWidth: 1, borderBottomColor: '#D1D5DB', borderStyle: 'dashed', marginHorizontal: 10, alignItems: 'center' },
  flightDate: { textAlign: 'center', fontSize: 14, color: '#666', marginBottom: 15 },
  divider: { height: 1, backgroundColor: '#E0E0E0', marginBottom: 15, width: '100%' },
  infoRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 12, width: '100%' },
  icon: { width: 30, textAlign: 'center' },
  infoLabel: { fontSize: 14, color: '#666' },
  infoValue: { fontSize: 16, fontWeight: '600', color: '#1E1E1E' },
  
  // Các nút bấm (nằm ngoài thẻ)
  buttonPrimary: { 
    backgroundColor: '#007AFF', 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center', 
    width: '90%', // Chiếm 90%
    maxWidth: 400, // Tối đa 400px
    marginTop: 10 
  },
  buttonPrimaryText: { color: '#FFFFFF', fontSize: 18, fontWeight: 'bold' },
  buttonSecondary: { 
    backgroundColor: '#E6F2FF', 
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center', 
    width: '90%', // Chiếm 90%
    maxWidth: 400, // Tối đa 400px
    marginTop: 20, // Thêm khoảng cách
  },
  buttonSecondaryText: { color: '#007AFF', fontSize: 18, fontWeight: 'bold' },
});