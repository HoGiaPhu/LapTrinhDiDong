import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  ScrollView,
  ActivityIndicator,
  TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useAuth } from '../context/AuthContext'; // Cần token

// Kiểu dữ liệu cho 1 booking (lấy từ server)
type Booking = {
  _id: string;
  from: string;
  to: string;
  departureDate: string;
  totalPrice: number;
  passenger: {
    firstName: string;
    lastName: string;
  };
  createdAt: string;
};

// === Component con: Render 1 thẻ Booking ===
const BookingCard = ({ booking }: { booking: Booking }) => (
  <TouchableOpacity style={styles.card}>
    <View style={styles.cardHeader}>
      <Text style={styles.cardTitle}>{booking.from} <FontAwesome name="plane" /> {booking.to}</Text>
      <Text style={styles.cardPrice}>${booking.totalPrice.toFixed(2)}</Text>
    </View>
    <View style={styles.cardBody}>
      <Text style={styles.cardText}>Ngày đi: {booking.departureDate}</Text>
      <Text style={styles.cardText}>Hành khách: {booking.passenger.firstName} {booking.passenger.lastName}</Text>
      <Text style={styles.cardText}>Đặt ngày: {new Date(booking.createdAt).toLocaleDateString()}</Text>
    </View>
  </TouchableOpacity>
);

export default function BookingDetailScreen() {
  const { token } = useAuth(); // Lấy token để xác thực
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Chỉ gọi API khi đã có token
    if (token) {
      const fetchBookings = async () => {
        try {
          const response = await fetch('http://localhost:4000/api/my-bookings', {
            headers: {
              // *** GỬI TOKEN ĐỂ XÁC THỰC ***
              'Authorization': `Bearer ${token}`
            }
          });
          
          if (!response.ok) {
            throw new Error('Không thể tải lịch sử');
          }
          
          const data = await response.json();
          setBookings(data);
        } catch (err) {
          console.error(err);
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchBookings();
    }
  }, [token]); // Chạy lại nếu token thay đổi

  const renderContent = () => {
    if (isLoading) {
      return <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 50 }} />;
    }
    
    if (bookings.length === 0) {
      return <Text style={styles.emptyText}>Bạn chưa có chuyến bay nào đã đặt.</Text>;
    }
    
    return bookings.map(booking => (
      <BookingCard key={booking._id} booking={booking} />
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {renderContent()}
      </ScrollView>
    </SafeAreaView>
  );
}

// === Stylesheet ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  scrollContainer: {
    padding: 15,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 50,
    fontSize: 16,
    color: '#666',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    paddingBottom: 10,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  cardPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  cardBody: {
    paddingTop: 10,
  },
  cardText: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
});