import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-2 p-4 text-center">
      <p className="text-6xl">🤷</p>
      <h1 className="text-2xl font-bold">404 - Page not found</h1>
      <p className="text-sm text-muted-foreground">The page you are looking for does not exist.</p>
      <Link to="/" className="mt-2 text-primary underline">
        Go to Home
      </Link>
    </div>
  );
}
