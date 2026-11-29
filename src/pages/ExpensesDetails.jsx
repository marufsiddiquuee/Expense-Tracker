import { Link, useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";
import { CATEGORIES } from "@/lib/categories";

export default function ExpenseDetail({ expenses, removeExpense }) {
  const { id } = useParams(); // value from the URL: /expenses/:id
  const navigate = useNavigate();
  const expense = expenses.find((x) => x.id === Number(id));

  if (!expense) {
    return (
      <Layout>
        <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-black/5">
          <p className="mb-3">Expense not found.</p>
          <Link to="/expenses" className="text-primary underline">
            ← Back to expenses
          </Link>
        </div>
      </Layout>
    );
  }

  const cat = CATEGORIES[expense.category] || CATEGORIES.Other;

  function handleDelete() {
    removeExpense(expense.id);
    navigate("/expenses");
  }

  return (
    <Layout>
      <div className="space-y-3 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
        <div className="text-4xl">{cat.emoji}</div>
        <h2 className="text-2xl font-bold">{expense.title}</h2>
        <Badge className={cat.color}>{expense.category}</Badge>
        <p className="text-3xl font-semibold">${expense.amount.toFixed(2)}</p>
        <p className="text-sm text-muted-foreground">
          Added on {new Date(expense.id).toLocaleString()}
        </p>
        <div className="flex gap-2 pt-2">
          <Button variant="outline" onClick={() => navigate("/expenses")}>
            ← Back
          </Button>
          <Button variant="destructive" onClick={handleDelete}>
            Delete
          </Button>
        </div>
      </div>
    </Layout>
  );
}
