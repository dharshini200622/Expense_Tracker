import React, { createContext, useContext, useState, useEffect } from 'react';

const ExpenseContext = createContext();

const initialTransactions = [
  { id: '1', title: 'Freelance Design', amount: 2500, type: 'income', category: 'Other', date: '2026-06-15' },
  { id: '2', title: 'Weekly Groceries', amount: 120, type: 'expense', category: 'Food', date: '2026-06-16' },
  { id: '3', title: 'Train Ticket', amount: 45, type: 'expense', category: 'Travel', date: '2026-06-17' },
  { id: '4', title: 'Mechanical Keyboard', amount: 150, type: 'expense', category: 'Shopping', date: '2026-06-18' },
  { id: '5', title: 'Electricity Bill', amount: 85, type: 'expense', category: 'Bills', date: '2026-06-19' }
];

export const ExpenseProvider = ({ children }) => {
  const [transactions, setTransactions] = useState(() => {
    const localData = localStorage.getItem('expense_flow_transactions');
    return localData ? JSON.parse(localData) : initialTransactions;
  });

  useEffect(() => {
    localStorage.setItem('expense_flow_transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions((prev) => [
      { ...transaction, id: Date.now().toString(), date: new Date().toISOString().split('T')[0] },
      ...prev
    ]);
  };

  const editTransaction = (updatedTransaction) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === updatedTransaction.id ? updatedTransaction : t))
    );
  };

  const deleteTransaction = (id) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const clearAllData = () => {
    setTransactions([]);
  };

  const getTotals = () => {
    let income = 0;
    let expense = 0;
    transactions.forEach((t) => {
      if (t.type === 'income') income += Number(t.amount);
      else expense += Number(t.amount);
    });
    return {
      income,
      expense,
      balance: income - expense
    };
  };

  return (
    <ExpenseContext.Provider
      value={{
        transactions,
        addTransaction,
        editTransaction,
        deleteTransaction,
        clearAllData,
        getTotals
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpenses = () => useContext(ExpenseContext);