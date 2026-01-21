import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useExpenseStore = create(
    persist(
        (set, get) => ({
            expenses: [],
            totalBudget: 500000, // Default 500k Naira

            addExpense: (expense) => set((state) => ({
                expenses: [...state.expenses, { ...expense, id: Date.now() }]
            })),

            removeExpense: (id) => set((state) => ({
                expenses: state.expenses.filter((e) => e.id !== id)
            })),

            setBudget: (amount) => set({ totalBudget: amount }),

            // Computed values as functions
            getTotalSpent: () => {
                return get().expenses.reduce((total, item) => total + Number(item.amount), 0);
            },

            getRemainingBudget: () => {
                return get().totalBudget - get().getTotalSpent();
            }
        }),
        {
            name: 'expense-storage', // key in local storage
        }
    )
);

export default useExpenseStore;
