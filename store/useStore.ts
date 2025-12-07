import { create } from 'zustand';
import { User, FilterState, Property } from '../types';
import { MOCK_PROPERTIES } from '../services/mockData';

interface AppState {
  user: User | null;
  favorites: string[];
  theme: 'light' | 'dark';
  filters: FilterState;
  properties: Property[];
  
  // Actions
  login: (user: User) => void;
  logout: () => void;
  toggleTheme: () => void;
  toggleFavorite: (id: string) => void;
  setFilters: (filters: Partial<FilterState>) => void;
  resetFilters: () => void;
  updateUserRole: (userId: string, newRole: User['role']) => void; // Added for admin demo
}

export const useStore = create<AppState>((set) => ({
  user: null,
  favorites: [],
  theme: 'light',
  properties: MOCK_PROPERTIES,
  filters: {
    search: '',
    minPrice: 0,
    maxPrice: 10000000,
    type: 'All',
    bedrooms: 'Any',
  },

  login: (user) => set({ user }),
  logout: () => set({ user: null }),
  toggleTheme: () => set((state) => {
    const newTheme = state.theme === 'light' ? 'dark' : 'light';
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    return { theme: newTheme };
  }),
  toggleFavorite: (id) => set((state) => {
    const isFav = state.favorites.includes(id);
    return {
      favorites: isFav 
        ? state.favorites.filter(favId => favId !== id)
        : [...state.favorites, id]
    };
  }),
  setFilters: (newFilters) => set((state) => ({
    filters: { ...state.filters, ...newFilters }
  })),
  resetFilters: () => set({
    filters: {
      search: '',
      minPrice: 0,
      maxPrice: 10000000,
      type: 'All',
      bedrooms: 'Any',
    }
  }),
  updateUserRole: (userId, newRole) => set((state) => {
    // In a real app, this would be an API call
    // If updating self
    if (state.user && state.user.id === userId) {
      return { user: { ...state.user, role: newRole } };
    }
    return {};
  })
}));