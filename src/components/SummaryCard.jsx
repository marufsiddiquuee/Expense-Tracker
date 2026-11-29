export default function SummaryCard({ total, count }) {
  return (
    <div className="rounded-3xl bg-gradient-to-br from-indigo-500 to-violet-600 p-6 text-white shadow-lg">
      <p className="text-sm opacity-80">Total spent</p>
      <p className="text-4xl font-bold tracking-tight">${total.toFixed(2)}</p>
      <p className="mt-1 text-sm opacity-80">
        {count} {count === 1 ? "expense" : "expenses"}
      </p>
    </div>
  );
}
