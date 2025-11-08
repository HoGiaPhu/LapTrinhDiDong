import { Stack } from 'expo-router';
import React from 'react';

// Đây là layout đơn giản cho 2 trang auth
export default function AuthLayout() {
  return (
    <Stack>
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="register" options={{ headerShown: false }} />
    </Stack>
  );
}