import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useUIStore = create(
    persist(
        (set) => ({
            sidebarOpen: true,
            theme: 'light',
            notifications: [],

            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
            setTheme: (theme) => set({ theme }),
            addNotification: (message) => set((state) => ({
                notifications: [...state.notifications, { id: Date.now(), message }]
            })),
            clearNotifications: () => set({ notifications: [] })
        }),
        {
            name: 'ui-storage',
            partialize: (state) => ({ theme: state.theme }), // Only persist theme
        }
    )
);

export default useUIStore;
