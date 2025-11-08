import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView,
  Image, // <-- 1. Import Image
} from 'react-native';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* === 2. THAY THẾ NỘI DUNG Ở ĐÂY === */}
        <View style={styles.content}>
          <Text style={styles.title}>Khám phá</Text>
          
          {/* Bài đăng mẫu */}
          <View style={styles.postCard}>
            {/* Ảnh bìa (từ assets) */}
            <Image 
              source={require('../../assets/images/explore.jpg')} 
              style={styles.postImage} 
            />
            
            <View style={styles.postContent}>
              <Text style={styles.postTitle}>10 Điểm đến bạn không thể bỏ lỡ 2025</Text>
              <Text style={styles.postMeta}>Đăng bởi Admin | 08/11/2025</Text>
              <Text style={styles.postBody}>
                Du lịch không chỉ là đến một nơi mới, mà là trải nghiệm một nền văn hóa mới. 
                Từ những bãi biển nhiệt đới ở Bali đến các thành phố cổ kính ở Rome, 
                thế giới luôn đầy ắp những điều kỳ diệu chờ bạn khám phá...
              </Text>
              <Text style={styles.postReadMore}>Đọc thêm...</Text>
            </View>
          </View>
          
          {/* (Bạn có thể sao chép <View style={styles.postCard}>...</View> để thêm các bài đăng khác) */}

        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// === 3. CẬP NHẬT STYLESHEET ===
const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F3F4F6', // Đổi nền sang xám nhạt
  },
  content: { 
    padding: 20 
  },
  title: { 
    fontSize: 28, // Cho to hơn
    fontWeight: 'bold',
    marginBottom: 20,
  },
  
  // Styles cho bài đăng
  postCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    overflow: 'hidden', // Giữ cho ảnh bo góc
  },
  postImage: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  postContent: {
    padding: 15,
  },
  postTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E1E1E',
  },
  postMeta: {
    fontSize: 12,
    color: '#888',
    marginTop: 5,
    marginBottom: 10,
  },
  postBody: {
    fontSize: 14,
    color: '#555',
    lineHeight: 20,
  },
  postReadMore: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: 'bold',
    marginTop: 10,
  }
});