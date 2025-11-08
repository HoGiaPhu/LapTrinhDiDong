import React from 'react';
import { Stack } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { useRouter } from 'expo-router';

export default function CheckoutStackLayout() {
  const router = useRouter();
  
  return (
    <Stack
      screenOptions={{
        headerLeft: () => (
          <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 15 }}>
            <FontAwesome name="angle-left" size={24} />
          </TouchableOpacity>
        )
      }}
    >
      <Stack.Screen name="passengerInfo" options={{ title: 'Traveller Information' }} />
      <Stack.Screen name="baggage" options={{ title: 'Baggage' }} />
      <Stack.Screen name="seatSelection" options={{ title: 'Select Seat' }} />
      <Stack.Screen name="payment" options={{ title: 'Payment' }} />
      <Stack.Screen name="bookingSuccess" options={{ headerShown: false }} />
    </Stack>
  );
}