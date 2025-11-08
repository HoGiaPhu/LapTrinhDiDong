import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- 1. Định nghĩa cấu trúc dữ liệu (State) ---
interface BookingState {
  from: string;
  to: string;
  departureDate: string;
  returnDate: string | null;
  adults: number;
  children: number;
  infants: number;
  cabinClass: string;
  selectedOutboundFlight: string | null;
  selectedInboundFlight: string | null;
  passenger: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
  };
  checkedBag: 'none' | 'one_bag';
  insurance: 'none' | 'plus';
  outboundSeat: { seatNumber: string; price: number } | null;
  inboundSeat: { seatNumber: string; price: number } | null;
  totalPrice: number;
}

interface BookingContextType {
  state: BookingState;
  setSearchDetails: (details: Partial<BookingState>) => void; 
  setPassengers: (details: Partial<BookingState>) => void;  
  setPassengerInfo: (info: BookingState['passenger']) => void;
  setAddons: (details: Partial<BookingState>) => void;
  selectSeat: (type: 'outbound' | 'inbound', seat: BookingState['outboundSeat']) => void;
  updateTotalPrice: (newPrice: number) => void;
  resetBooking: () => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const initialState: BookingState = {
  from: 'London',
  to: 'New York',
  departureDate: 'Fri, Jul 14',
  returnDate: 'Fri, Jul 17',
  adults: 1,
  children: 0,
  infants: 0,
  cabinClass: 'Economy',
  selectedOutboundFlight: null,
  selectedInboundFlight: null,
  passenger: {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
  },
  checkedBag: 'none',
  insurance: 'none',
  outboundSeat: null,
  inboundSeat: null,
  totalPrice: 0,
};

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [state, setState] = useState<BookingState>(initialState);

  const setSearchDetails = (details: Partial<BookingState>) => { 
    setState(prev => ({ ...prev, ...details }));
  };
  const setPassengers = (details: Partial<BookingState>) => { 
    setState(prev => ({ ...prev, ...details }));
  };
  const setPassengerInfo = (info: BookingState['passenger']) => {
    setState(prev => ({ ...prev, passenger: info }));
  };
  const setAddons = (details: Partial<BookingState>) => {
    setState(prev => ({ ...prev, ...details }));
  };
  const selectSeat = (type: 'outbound' | 'inbound', seat: BookingState['outboundSeat']) => {
    if (type === 'outbound') {
      setState(prev => ({ ...prev, outboundSeat: seat }));
    } else {
      setState(prev => ({ ...prev, inboundSeat: seat }));
    }
  };
  const updateTotalPrice = (newPrice: number) => {
    setState(prev => ({ ...prev, totalPrice: newPrice }));
  };
  const resetBooking = () => {
    setState(initialState);
  };

  const value = {
    state,
    setSearchDetails,
    setPassengers,
    setPassengerInfo,
    setAddons,
    selectSeat,
    updateTotalPrice,
    resetBooking,
  };
  
  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (context === undefined) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return context;
};