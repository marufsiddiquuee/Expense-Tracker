import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Expenses from "./pages/Expenses";
import ExpenseDetail from "./pages/ExpensesDetails";
import NotFound from "./pages/NotFound";
import { useExpenses } from "./hooks/useExpenses";

export default function App() {
  // State lives here and is passed down to pages as props
  const { expenses, addExpense, removeExpense } = useExpenses();

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/expenses"
        element={<Expenses expenses={expenses} addExpense={addExpense} removeExpense={removeExpense} />}
      />
      <Route
        path="/expenses/:id"
        element={<ExpenseDetail expenses={expenses} removeExpense={removeExpense} />}
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
