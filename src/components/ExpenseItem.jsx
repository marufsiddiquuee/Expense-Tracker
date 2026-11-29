import { Link } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { CATEGORIES } from "@/lib/categories";

// Props: expense (object) and onDelete (function) come from the parent page.
export default function ExpenseItem({ expense, onDelete }) {
  const cat = CATEGORIES[expense.category] || CATEGORIES.Other;

  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-sm ring-1 ring-black/5">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-secondary text-xl">
        {cat.emoji}
      </div>
      <div className="min-w-0 flex-1">
        <Link to={`/expenses/${expense.id}`} className="block truncate font-medium hover:underline">
          {expense.title}
        </Link>
        <Badge className={cat.color}>{expense.category}</Badge>
      </div>
      <span className="font-semibold">${expense.amount.toFixed(2)}</span>
      <button
        onClick={() => onDelete(expense.id)}
        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-red-50 hover:text-destructive"
        aria-label="Delete expense"
      >
        ✕
      </button>
    </div>
  );
}
