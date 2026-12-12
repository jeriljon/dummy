import { useEffect, useState } from "react";
import "./App.css";

function Header({ message, error }) {
  return (
    <header className="site-header">
      <h1>{error || message}</h1>
    </header>
  );
}

function Body() {
  return <main className="site-body" aria-label="Main content"></main>;
}

function Footer() {
  return <footer className="site-footer" aria-label="Footer"></footer>;
}

export default function App() {
  const [message, setMessage] = useState("Loading...");
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/")
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.text();
      })
      .then((text) => setMessage(text))
      .catch((err) => setError(`Failed to load message: ${err.message}`));
  }, []);

  return (
    <div className="landing-page">
      <Header message={message} error={error} />
      <Body />
      <Footer />
    </div>
  );
}