import React, { useState } from 'react';
import useExpenseStore from './expenseStore';

function Exercise1UI() {
    const {
        expenses,
        totalBudget,
        addExpense,
        removeExpense,
        setBudget,
        getTotalSpent,
        getRemainingBudget
    } = useExpenseStore();

    const [desc, setDesc] = useState('');
    const [amt, setAmt] = useState('');

    const handleAdd = () => {
        if (!desc || !amt) return;
        addExpense({ description: desc, amount: amt, category: 'General', date: new Date().toLocaleDateString() });
        setDesc('');
        setAmt('');
    };

    return (
        <div style={{ border: '5px solid red', padding: '10px', backgroundColor: '#ccc' }}>
            <h1>Exercise 1: Zustand Expense Tracker</h1>

            <div>
                <strong>Budget: ₦{totalBudget}</strong>
                <button onClick={() => setBudget(Number(prompt('Enter new budget:')))}>Change Budget</button>
            </div>

            <div style={{ margin: '10px 0' }}>
                <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
                <input type="number" value={amt} onChange={(e) => setAmt(e.target.value)} placeholder="Amount" />
                <button onClick={handleAdd}>Add Expense</button>
            </div>

            <h2>Expenses</h2>
            <ul>
                {expenses.map(e => (
                    <li key={e.id}>
                        {e.description} - ₦{e.amount}
                        <button onClick={() => removeExpense(e.id)}>X</button>
                    </li>
                ))}
            </ul>

            <div style={{ marginTop: '20px', fontWeight: 'bold' }}>
                <p>Total Spent: ₦{getTotalSpent()}</p>
                <p>Remaining: ₦{getRemainingBudget()}</p>
            </div>
        </div>
    );
}

export default Exercise1UI;
