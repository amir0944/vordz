import React, { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

export default function App() {
  const [fact, setFact] = useState("");
  const [randomWord, setRandomWord] = useState("");
  const [loading, setLoading] = useState(false);

  const pickRandomWord = (sentence) => {
    const words = sentence
      .replace(/[^\w\s]/g, "") // حذف علامت‌ها
      .split(" ")
      .filter(Boolean);

    const index = Math.floor(Math.random() * words.length);
    return words[index];
  };

  const fetchFact = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://catfact.ninja/fact");
      const data = await res.json();

      setFact(data.fact);
      setRandomWord(pickRandomWord(data.fact));
    } catch (err) {
      setFact("Failed to load cat fact 😿");
      setRandomWord("");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFact();
  }, []);

  return (
    <div style={styles.container}>
      <a
        className={styles.github}
        href="https://github.com/amir0944"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.github}
      >
        <FaGithub size={28} />
      </a>
      <div className="flex flex-row items-center">
        <h1 style={styles.title}>🐱</h1>

        {randomWord && <div style={styles.wordBox}>{randomWord}</div>}
      </div>

      <p style={styles.fact}>{loading ? "Loading..." : fact}</p>

      <button onClick={fetchFact} style={styles.button}>
        New Fact
      </button>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    color: "#fff",
    padding: "20px",
    textAlign: "center",
  },
  title: {
    fontSize: "2rem",
  },
  wordBox: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#22c55e",
    // borderBottom: "3px solid #22c55e",
    textTransform: "uppercase",
  },
  fact: {
    maxWidth: "600px",
    fontSize: "1.3rem",
    marginBottom: "40px",
    lineHeight: "1.6",
    background: "#1e293b",
    padding: "20px",
    borderRadius: "10px",
  },
  button: {
    padding: "12px 30px",
    fontSize: "1.1rem",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#000",
    fontWeight: "bold",
  },
  github: {
    position: "absolute",
    top: "20px",
    left: "20px",
    color: "#fff",
    cursor: "pointer",
    opacity: 0.8,
  },
};
