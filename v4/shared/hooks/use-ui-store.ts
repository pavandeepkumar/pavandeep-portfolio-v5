import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  // Theme
  theme: 'light' | 'dark' | 'system'
  setTheme: (theme: 'light' | 'dark' | 'system') => void

  // Navigation
  mobileMenuOpen: boolean
  setMobileMenuOpen: (open: boolean) => void

  // Product Filters
  selectedCategory: string | null
  setSelectedCategory: (category: string | null) => void

  selectedStatus: string | null
  setSelectedStatus: (status: string | null) => void

  searchQuery: string
  setSearchQuery: (query: string) => void

  // UI Preferences
  viewMode: 'grid' | 'list'
  setViewMode: (mode: 'grid' | 'list') => void

  // Reset filters
  resetFilters: () => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      // Theme
      theme: 'dark',
      setTheme: (theme) => set({ theme }),

      // Navigation
      mobileMenuOpen: false,
      setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),

      // Product Filters
      selectedCategory: null,
      setSelectedCategory: (category) => set({ selectedCategory: category }),

      selectedStatus: null,
      setSelectedStatus: (status) => set({ selectedStatus: status }),

      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // UI Preferences
      viewMode: 'grid',
      setViewMode: (mode) => set({ viewMode: mode }),

      // Reset
      resetFilters: () =>
        set({
          selectedCategory: null,
          selectedStatus: null,
          searchQuery: '',
        }),
    }),
    {
      name: 'portfolio-ui-storage',
      partialize: (state) => ({
        theme: state.theme,
        viewMode: state.viewMode,
      }),
    },
  ),
)
