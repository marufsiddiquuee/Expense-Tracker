import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Layout from "@/components/Layout";
import FormField from "@/components/FormField";
import SummaryCard from "@/components/SummaryCard";
import ExpenseItem from "@/components/ExpenseItem";
import { CATEGORIES, CATEGORY_NAMES } from "@/lib/categories";

export default function Expenses({ expenses, addExpense, removeExpense }) {
  // Controlled inputs
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(CATEGORY_NAMES[0]);
  const [errors, setErrors] = useState({});

  // Update the browser tab title whenever the number of expenses changes
  useEffect(() => {
    document.title = `Expenses (${expenses.length})`;
  }, [expenses.length]);

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  function validate() {
    const found = {};
    const value = parseFloat(amount);

    if (!title.trim()) found.title = "Title is required";
    else if (title.trim().length < 3) found.title = "Title must be at least 3 characters";

    if (amount === "") found.amount = "Amount is required";
    else if (isNaN(value) || value <= 0) found.amount = "Amount must be greater than 0";

    return found;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return; // stop if there are errors

    addExpense({ title: title.trim(), amount: parseFloat(amount), category });
    setTitle("");
    setAmount("");
  }

  return (
    <Layout>
      <SummaryCard total={total} count={expenses.length} />

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-3 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-black/5"
      >
        <FormField label="Title" error={errors.title}>
          <Input
            placeholder="What did you buy?"
            value={title}
            aria-invalid={!!errors.title}
            onChange={(e) => {
              setTitle(e.target.value);
              setErrors((prev) => ({ ...prev, title: undefined }));
            }}
          />
        </FormField>

        <div className="flex gap-2">
          <div className="flex-1">
            <FormField label="Amount" error={errors.amount}>
              <Input
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                aria-invalid={!!errors.amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  setErrors((prev) => ({ ...prev, amount: undefined }));
                }}
              />
            </FormField>
          </div>
          <div>
            <FormField label="Category">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="h-9 rounded-md border border-input bg-card px-2 text-sm"
              >
                {CATEGORY_NAMES.map((c) => (
                  <option key={c} value={c}>
                    {CATEGORIES[c].emoji} {c}
                  </option>
                ))}
              </select>
            </FormField>
          </div>
        </div>

        <Button type="submit" className="w-full">
          + Add Expense
        </Button>
      </form>

      <div className="space-y-2">
        {expenses.length === 0 && (
          <div className="rounded-2xl border border-dashed bg-white/60 p-8 text-center text-sm text-muted-foreground">
            <p className="mb-1 text-3xl">🪙</p>
            No expenses yet. Add your first one above.
          </div>
        )}
        {expenses.map((x) => (
          <ExpenseItem key={x.id} expense={x} onDelete={removeExpense} />
        ))}
      </div>
    </Layout>
  );
}
