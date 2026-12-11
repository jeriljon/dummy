import { useEffect, useState } from "react";
import './App.css'

function App() {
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
    <>
      <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
        <h1>{error || message}</h1>
    </main>
    </>
  )
}

export default App
