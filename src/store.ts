import { create } from 'zustand';

export type Role = 'admin' | 'client' | null;

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface Booking {
  id: string;
  userId: string;
  service: string;
  date: string;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
}

export interface Message {
  id: string;
  name: string;
  email: string;
  subject: string;
  content: string;
  date: string;
  read: boolean;
}

interface AppState {
  user: User | null;
  bookings: Booking[];
  messages: Message[];
  login: (email: string, role: Role) => void;
  logout: () => void;
  addBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  updateBookingStatus: (id: string, status: Booking['status']) => void;
  addMessage: (message: Omit<Message, 'id' | 'date' | 'read'>) => void;
  markMessageRead: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  user: null,
  bookings: [
    { id: '1', userId: 'client1', service: 'Entretien annuel', date: '2026-04-10', status: 'confirmed' },
    { id: '2', userId: 'client1', service: 'Recherche de fuite', date: '2026-04-15', status: 'pending' },
  ],
  messages: [
    { id: '1', name: 'Jean Dupont', email: 'jean@example.com', subject: 'Devis rénovation', content: 'Bonjour, je souhaite un devis pour...', date: '2026-03-14', read: false },
  ],
  login: (email, role) => set({ user: { id: role === 'admin' ? 'admin1' : 'client1', name: role === 'admin' ? 'Johan' : 'Client Test', email, role } }),
  logout: () => set({ user: null }),
  addBooking: (booking) => set((state) => ({
    bookings: [...state.bookings, { ...booking, id: Math.random().toString(36).substr(2, 9), status: 'pending' }]
  })),
  updateBookingStatus: (id, status) => set((state) => ({
    bookings: state.bookings.map((b) => b.id === id ? { ...b, status } : b)
  })),
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, { ...message, id: Math.random().toString(36).substr(2, 9), date: new Date().toISOString().split('T')[0], read: false }]
  })),
  markMessageRead: (id) => set((state) => ({
    messages: state.messages.map((m) => m.id === id ? { ...m, read: true } : m)
  })),
}));
