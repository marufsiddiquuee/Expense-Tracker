import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import FormField from "@/components/FormField";

export default function Home() {
  const [name, setName] = useState(localStorage.getItem("name") || "");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function start(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return setError("Name is required");
    if (trimmed.length < 2) return setError("Name must be at least 2 characters");
    if (!/^[\p{L}\s'-]+$/u.test(trimmed)) return setError("Name can only contain letters");

    localStorage.setItem("name", trimmed);
    navigate("/expenses");
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-3xl bg-white/80 p-8 text-center shadow-xl ring-1 ring-black/5 backdrop-blur">
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 text-3xl shadow-lg">
          💸
        </div>
        <h1 className="text-2xl font-bold tracking-tight">Expense Tracker</h1>
        <p className="mb-6 mt-1 text-sm text-muted-foreground">Know where your money goes.</p>
        <form onSubmit={start} noValidate className="space-y-3 text-left">
          <FormField label="Your name" error={error}>
            <Input
              className="h-11"
              placeholder="Enter your name"
              value={name}
              aria-invalid={!!error}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
            />
          </FormField>
          <Button type="submit" className="h-11 w-full text-base">
            Get Started →
          </Button>
        </form>
      </div>
    </div>
  );
}
