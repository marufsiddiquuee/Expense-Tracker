// Reusable form field: shows a label, the input (children) and an error message.
export default function FormField({ label, error, children }) {
  return (
    <div className="space-y-1">
      <label className="block space-y-1">
        <span className="block text-sm font-medium">{label}</span>
        {children}
      </label>
      {error && (
        <p role="alert" className="text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
