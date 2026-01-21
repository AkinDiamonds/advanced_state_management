import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addExpense, removeExpense, setBudget } from './expenseSlice';

function Exercise2UI() {
    const items = useSelector(state => state.expenses.items);
    const totalBudget = useSelector(state => state.expenses.totalBudget);
    const dispatch = useDispatch();

    const [desc, setDesc] = useState('');
    const [amt, setAmt] = useState('');

    // Selectors/Calculations
    const totalSpent = items.reduce((sum, item) => sum + Number(item.amount), 0);
    const remainingBudget = totalBudget - totalSpent;

    const handleAdd = () => {
        if (!desc || !amt) return;
        dispatch(addExpense({ description: desc, amount: amt }));
        setDesc('');
        setAmt('');
    };

    return (
        <div style={{ border: '5px dashed blue', padding: '10px', backgroundColor: '#eef' }}>
            <h1>Exercise 2: Redux Expense Tracker</h1>

            <div>
                <strong>Budget: ₦{totalBudget}</strong>
                <button onClick={() => dispatch(setBudget(Number(prompt('New budget:'))))}>Set Budget</button>
            </div>

            <div style={{ margin: '10px 0' }}>
                <input value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Description" />
                <input type="number" value={amt} onChange={(e) => setAmt(e.target.value)} placeholder="Amount" />
                <button onClick={handleAdd}>Add Expense</button>
            </div>

            <h2>Expenses List</h2>
            <ul>
                {items.map(e => (
                    <li key={e.id}>
                        {e.description} - ₦{e.amount}
                        <button onClick={() => dispatch(removeExpense(e.id))}>Delete</button>
                    </li>
                ))}
            </ul>

            <div style={{ marginTop: '20px' }}>
                <p>Spent: ₦{totalSpent}</p>
                <p>Left: ₦{remainingBudget}</p>
            </div>
        </div>
    );
}

export default Exercise2UI;
