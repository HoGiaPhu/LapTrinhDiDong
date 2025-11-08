import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router'; 
import * as SplashScreen from 'expo-splash-screen';
import React, { useEffect } from 'react';
import { TouchableOpacity } from 'react-native';
import { BookingProvider } from '../context/BookingContext';
import { AuthProvider, useAuth } from '../context/AuthContext'; 

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    ...FontAwesome.font,
  });

  useEffect(() => {
    if (loaded || error) {
      // (Để Splash Screen hiển thị, RootLayoutNav sẽ ẩn nó)
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <AuthProvider>
      <BookingProvider>
        <RootLayoutNav />
      </BookingProvider>
    </AuthProvider>
  );
}

function RootLayoutNav() {
  const router = useRouter();
  const segments = useSegments();
  const { isLoading, token } = useAuth(); 

  useEffect(() => {
    if (isLoading) {
      return; // Đợi tải token, SplashScreen vẫn hiển thị
    }

    const inAuthGroup = String(segments[0]) === '(auth)';

    // Logic điều hướng
    if (!token && !inAuthGroup) {
      router.replace('/(auth)/login' as any);
    } else if (token && inAuthGroup) {
      router.replace('/(tabs)' as any);
    }
    
    // Ẩn Splash Screen khi đã sẵn sàng
    SplashScreen.hideAsync();

  }, [isLoading, token, segments, router]);

  if (isLoading) {
    return null; // Trả về null khi đang loading
  }

  // Khi đã hết loading, render Navigator
  return (
    <Stack>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      
      {/* *** THÊM DÒNG NÀY VÀO *** */}
      <Stack.Screen 
        name="bookingDetail" 
        options={{ 
          title: 'Lịch sử đặt vé',
          headerLeft: () => ( // Thêm nút Back
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 15 }}>
              <FontAwesome name="angle-left" size={24} />
            </TouchableOpacity>
          )
        }} 
      />
      
      {/* (Toàn bộ các Stack.Screen khác của bạn) */}
      <Stack.Screen 
        name="flightSearch" 
        options={{ 
          title: 'Find a Flight',
          presentation: 'modal', 
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()}>
              <FontAwesome name="close" size={24} style={{ marginLeft: 15 }} />
            </TouchableOpacity>
          )
        }} 
      />
      <Stack.Screen name="searchResults" options={{ title: 'Results' }} />
      <Stack.Screen name="flightDetails" options={{ title: 'Flight Details' }} />
      <Stack.Screen name="(checkout)" options={{ headerShown: false }} />
      <Stack.Screen name="locationSearchModal" options={{ presentation: 'modal', title: 'Search Location' }} />
      <Stack.Screen name="datePickerModal" options={{ presentation: 'modal', title: 'Select Date' }} />
      <Stack.Screen name="travellerModal" options={{ presentation: 'modal', title: 'Travellers' }} />
      <Stack.Screen name="filterModal" options={{ presentation: 'modal', title: 'Sort & Filters' }} />
      <Stack.Screen name="seatMapModal" options={{ presentation: 'modal', title: 'Select Seat' }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
    </Stack>
  );
}