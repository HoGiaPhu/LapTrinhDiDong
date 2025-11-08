import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity,
  Image,
} from 'react-native';
import { Link } from 'expo-router'; 
import FontAwesome from '@expo/vector-icons/FontAwesome'; 

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        
        {/* === 1. Header Images === */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false} 
          style={styles.headerImageScroll}
        >
          {/* (Giữ nguyên ảnh web cho header) */}
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1523906834658-6e24EF2386f9?w=500&q=80' }} 
            style={styles.headerImage} 
          />
          <Image 
            source={{ uri: 'https://images.unsplash.com/photo-1513026705753-bc3fff76606b?w=500&q=80' }} 
            style={styles.headerImage} 
          />
        </ScrollView>

        <View style={styles.contentContainer}>
          {/* === 2. Welcome Text === */}
          <Text style={styles.title}>Welcome to flight booking</Text>
          
          {/* === 3. Find a flight (Button) === */}
          <Link href="/flightSearch" asChild>
            <TouchableOpacity style={styles.searchButton}>
              <FontAwesome name="search" size={18} color="#666" />
              <Text style={styles.searchButtonText}>Find a flight</Text>
            </TouchableOpacity>
          </Link>
          
          {/* === 4. The best cities for you === */}
          <Text style={styles.sectionTitle}>The best cities for you</Text>
          
          {/* === 5. SỬA LỖI Ở ĐÂY === */}
          {/* Thẻ HongKong (Dùng ảnh local) */}
          <View style={styles.cityCard}>
            <Image 
              source={require('../../assets/images/hongkong.jpg')} 
              style={styles.cityImagePlaceholder} 
            />
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>HongKong</Text>
              <Text style={styles.cityPrice}>from $33.00 to $38.00</Text>
            </View>
          </View>
          
          {/* Thẻ San Antonio (Dùng ảnh local) */}
          <View style={styles.cityCard}>
             <Image 
               source={require('../../assets/images/San Antonio.jpg')} 
               style={styles.cityImagePlaceholder} 
             />
            <View style={styles.cityInfo}>
              <Text style={styles.cityName}>San Antonio</Text>
              <Text style={styles.cityPrice}>from $48.00 to ...</Text>
            </View>
          </View>
          {/* === KẾT THÚC SỬA LỖI === */}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// === Stylesheet (Không thay đổi) ===
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  headerImageScroll: {
    flexDirection: 'row',
  },
  headerImage: {
    width: 250,
    height: 150,
    borderRadius: 20,
    marginHorizontal: 10,
    marginTop: 10,
    resizeMode: 'cover', // Thêm để ảnh đẹp hơn
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 20,
  },
  searchButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 15,
    padding: 18,
    marginBottom: 30,
  },
  searchButtonText: {
    fontSize: 18,
    color: '#666',
    marginLeft: 12,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1E1E1E',
    marginBottom: 20,
  },
  cityCard: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    borderRadius: 15,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cityImagePlaceholder: {
    width: 90,
    height: 90,
    borderTopLeftRadius: 15,
    borderBottomLeftRadius: 15,
    resizeMode: 'cover', // Thêm để ảnh đẹp hơn
  },
  cityInfo: {
    flex: 1,
    padding: 15,
    justifyContent: 'center',
  },
  cityName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  cityPrice: {
    fontSize: 14,
    color: '#777',
    marginTop: 5,
  },
});