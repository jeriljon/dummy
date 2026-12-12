import { useEffect, useState } from "react";

interface HeaderProps {
  message: string;
  error: string;
}

function Header({ message, error }: HeaderProps) {
  return (
    <header className="h-[20vh] w-full flex items-center justify-between px-8 bg-slate-100 border-b border-slate-300">
      <h1 className={`text-2xl font-semibold tracking-tight ${error ? "text-red-600" : "text-slate-900"}`}>
        {error || message}
      </h1>
      <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
        Full-Stack Workspace
      </span>
    </header>
  );
}

function Body() {
  return (
    <main className="h-[50vh] w-full bg-white px-8 py-6 overflow-y-auto" aria-label="Main content" />
  );
}

function Footer() {
  return (
    <footer className="h-[30vh] w-full bg-slate-50 border-t border-slate-300 px-8 py-6" aria-label="Footer" />
  );
}

export default function App() {
  const [message, setMessage] = useState<string>("Loading...");
  const [error, setError] = useState<string>("");

  useEffect(() => {
    fetch("http://localhost:8080/")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.text();
      })
      .then((text) => setMessage(text))
      .catch((err: unknown) => {
        const detail = err instanceof Error ? err.message : "Unknown error";
        setError(`Failed to load message: ${detail}`);
      });
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col">
      <Header message={message} error={error} />
      <Body />
      <Footer />
    </div>
  );
}