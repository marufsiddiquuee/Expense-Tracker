import { useState, useEffect } from "react";

// Custom hook: keeps the expense list in state and saves it to localStorage.
export function useExpenses() {
  const [expenses, setExpenses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("expenses")) || [];
    } catch {
      return [];
    }
  });

  // Runs after every change to `expenses`
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  function addExpense(data) {
    setExpenses((prev) => [{ id: Date.now(), ...data }, ...prev]);
  }

  function removeExpense(id) {
    setExpenses((prev) => prev.filter((x) => x.id !== id));
  }

  return { expenses, addExpense, removeExpense };
}
