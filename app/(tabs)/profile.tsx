import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';
import { useAuth } from '../../context/AuthContext'; // <-- IMPORT AUTH
import { useRouter } from 'expo-router'; // <-- IMPORT ROUTER
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ProfileScreen() {
  const { signOut, userEmail } = useAuth(); // <-- LẤY email VÀ signOut
  const router = useRouter(); // <-- LẤY router

  // Hàm xử lý đăng xuất
  const handleLogout = () => {
    signOut();
  };
  
  // Hàm xử lý điều hướng đến trang booking detail
  const handleNavigateToBookings = () => {
    router.push('/bookingDetail' as any);
  };
      
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Tài khoản</Text>
        
        {/* === THẺ THÔNG TIN NGƯỜI DÙNG === */}
        <View style={styles.profileCard}>
          <FontAwesome name="user-circle" size={40} color="#007AFF" />
          <View style={styles.profileInfo}>
            <Text style={styles.profileLabel}>Đăng nhập với email:</Text>
            <Text style={styles.profileEmail}>{userEmail || 'Đang tải...'}</Text>
          </View>
        </View>
        
        {/* === NÚT LỊCH SỬ BOOKING === */}
        <TouchableOpacity style={styles.navButton} onPress={handleNavigateToBookings}>
          <FontAwesome name="list-alt" size={20} color="#333" />
          <Text style={styles.navButtonText}>Lịch sử đặt vé</Text>
          <FontAwesome name="angle-right" size={20} color="#888" />
        </TouchableOpacity>

        {/* === NÚT ĐĂNG XUẤT === */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

// === CẬP NHẬT STYLESHEET ===
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F3F4F6', // Nền xám nhạt
  },
  content: { 
    padding: 20 
  },
  title: { 
    fontSize: 28, 
    fontWeight: 'bold', 
    marginBottom: 20 
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileInfo: {
    marginLeft: 15,
  },
  profileLabel: {
    fontSize: 14,
    color: '#888',
  },
  profileEmail: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  navButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  navButtonText: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 15,
  },
  logoutButton: { 
    backgroundColor: '#FF3B30', // Màu đỏ
    padding: 18, 
    borderRadius: 15, 
    alignItems: 'center', 
    marginTop: 30 
  },
  logoutButtonText: { 
    color: '#FFFFFF', 
    fontSize: 18, 
    fontWeight: 'bold' 
  },
});