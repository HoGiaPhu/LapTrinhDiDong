import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter, useSegments } from 'expo-router';

interface AuthContextType {
  token: string | null;
  userEmail: string | null; // <-- THÊM MỚI
  isLoading: boolean;
  signIn: (token: string, email: string) => Promise<void>; // <-- CẬP NHẬT
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null); // <-- THÊM MỚI
  const [isLoading, setIsLoading] = useState(true);
  
  const segments = useSegments(); // <-- DI CHUYỂN HOOKS RA NGOÀI
  const router = useRouter(); // <-- DI CHUYỂN HOOKS RA NGOÀI

  useEffect(() => {
    // Tải token và email từ storage khi mở app
    const loadStorage = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedEmail = await AsyncStorage.getItem('userEmail'); // <-- THÊM MỚI
        
        if (storedToken) setToken(storedToken);
        if (storedEmail) setUserEmail(storedEmail); // <-- THÊM MỚI
        
      } catch (e) {
        console.error('Failed to load token/email', e);
      } finally {
        setIsLoading(false); 
      }
    };
    loadStorage();
  }, []);

  // Logic gác cổng (đã chuyển vào trong useEffect)
  useEffect(() => {
    if (isLoading) return; // Đợi cho đến khi tải xong token/email

    const inAuthGroup = String(segments[0]) === '(auth)';

    if (!token && !inAuthGroup) {
      router.replace('/(auth)/login' as any);
    } else if (token && inAuthGroup) {
      router.replace('/(tabs)' as any);
    }
  }, [token, isLoading, segments, router]); // <-- Thêm isLoading

  const signIn = async (newToken: string, email: string) => { // <-- CẬP NHẬT
    setToken(newToken);
    setUserEmail(email); // <-- THÊM MỚI
    await AsyncStorage.setItem('userToken', newToken);
    await AsyncStorage.setItem('userEmail', email); // <-- THÊM MỚI
  };

  const signOut = async () => {
    setToken(null);
    setUserEmail(null); // <-- THÊM MỚI
    await AsyncStorage.removeItem('userToken');
    await AsyncStorage.removeItem('userEmail'); // <-- THÊM MỚI
  };

  return (
    <AuthContext.Provider value={{ token, userEmail, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

// Hook để các trang con sử dụng
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};