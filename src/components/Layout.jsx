import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const linkClass = ({ isActive }) =>
  `rounded-full px-3 py-1 text-sm font-medium transition ${
    isActive ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-secondary"
  }`;

// Reusable page wrapper. `children` is whatever page content is placed inside it.
export default function Layout({ children }) {
  const navigate = useNavigate();
  const name = localStorage.getItem("name");

  // Redirect to Home if no name was entered
  useEffect(() => {
    if (!name) navigate("/");
  }, [name, navigate]);

  return (
    <div className="mx-auto max-w-lg space-y-4 p-4 pb-10">
      <header className="flex items-center justify-between pt-2">
        <h1 className="text-xl font-bold">Hi, {name} 👋</h1>
        <Button variant="outline" size="sm" onClick={() => navigate("/")}>
          Switch user
        </Button>
      </header>

      <nav className="flex gap-2">
        <NavLink to="/expenses" end className={linkClass}>
          Expenses
        </NavLink>
        <NavLink to="/" end className={linkClass}>
          Home
        </NavLink>
      </nav>

      <main className="space-y-4">{children}</main>
    </div>
  );
}
