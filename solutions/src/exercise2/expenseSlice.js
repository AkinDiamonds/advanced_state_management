import { createSlice } from '@reduxjs/toolkit';

const expenseSlice = createSlice({
    name: 'expenses',
    initialState: {
        items: [],
        totalBudget: 500000
    },
    reducers: {
        addExpense: (state, action) => {
            state.items.push({ ...action.payload, id: Date.now() });
        },
        removeExpense: (state, action) => {
            state.items = state.items.filter(item => item.id !== action.payload);
        },
        setBudget: (state, action) => {
            state.totalBudget = action.payload;
        }
    }
});

export const { addExpense, removeExpense, setBudget } = expenseSlice.actions;
export default expenseSlice.reducer;
