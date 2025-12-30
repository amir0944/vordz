import React, { useEffect, useState } from "react";
import { FaGithub, FaBook } from "react-icons/fa";

const builtInDictionary = {
  cat: "گربه",
  cats: "گربه‌ها",
  feline: "گربه‌سان",
  felines: "گربه‌سانان",
  kitten: "بچه گربه",
  tail: "دم",
  paws: "پنجه‌ها",
  fur: "خز",
  whiskers: "ریش",
  hunt: "شکار کردن",
  sleep: "خواب",
  jump: "پریدن",
  animal: "جانور",
  mammal: "پستاندار",
  behavior: "رفتار",
  curious: "کنجکاو",
  playful: "شوخ‌طبع",
};

export default function App() {
  const [fact, setFact] = useState("");
  const [randomWord, setRandomWord] = useState("");
  const [translation, setTranslation] = useState("");
  const [userInput, setUserInput] = useState("");
  const [showInput, setShowInput] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const loadUserDictionary = () => {
    const saved = localStorage.getItem("userWordDictionary");
    return saved ? JSON.parse(saved) : {};
  };

  const saveUserDictionary = (dict) => {
    localStorage.setItem("userWordDictionary", JSON.stringify(dict));
  };

  const pickRandomWord = (sentence) => {
    const words = sentence
      .replace(/[^\w\s]/g, "")
      .split(" ")
      .filter(Boolean)
      .filter((word) => word.length > 2 && /^[a-zA-Z]+$/.test(word));
    if (words.length === 0) return "";
    const index = Math.floor(Math.random() * words.length);
    return words[index];
  };

  const fetchFact = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://catfact.ninja/fact");
      const data = await res.json();

      setFact(data.fact);
      const word = pickRandomWord(data.fact);
      setRandomWord(word);
      setUserInput("");
      setShowInput(false);

      const lowerWord = word.toLowerCase();
      const userDict = loadUserDictionary();
      const allDict = { ...builtInDictionary, ...userDict };
      const finalTranslation = allDict[lowerWord] || "";

      if (finalTranslation) {
        setTranslation(finalTranslation);
        setShowInput(false);
      } else {
        setTranslation("");
        setShowInput(true);
      }
    } catch (err) {
      setFact("Failed to load cat fact 😿");
      setRandomWord("");
      setTranslation("");
      setShowInput(false);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveTranslation = () => {
    if (!userInput.trim() || !randomWord) return;

    const lowerWord = randomWord.toLowerCase();
    const userDict = loadUserDictionary();
    userDict[lowerWord] = userInput.trim();
    saveUserDictionary(userDict);

    setTranslation(userInput.trim());
    setShowInput(false);
    setUserInput("");
  };

  const openModal = () => setShowModal(true);
  const closeModal = () => setShowModal(false);

  const userDict = loadUserDictionary();
  const allWords = { ...builtInDictionary, ...userDict };
  const savedWords = Object.entries(allWords).sort(([a], [b]) => a.localeCompare(b));

  useEffect(() => {
    fetchFact();
  }, []);

  useEffect(() => {
    if (showModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showModal]);

  return (
    <div style={styles.container}>
      {/* برف‌ها */}
      <div style={snowStyles.snowflakes}>
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            style={{
              ...snowStyles.snowflake,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 7}s`,
              fontSize: `${0.5 + Math.random() * 1}rem`,
              opacity: 0.7 + Math.random() * 0.3,
            }}
          >
            ❄
          </div>
        ))}
      </div>

      <a
        href="https://github.com/amir0944"
        target="_blank"
        rel="noopener noreferrer"
        style={styles.github}
      >
        <FaGithub size={28} />
      </a>

      <button onClick={openModal} style={styles.wordsButton}>
        <FaBook size={20} />
      </button>

      <div style={styles.card}>
        <div style={styles.header}>
          <h1 style={styles.title}>🐱</h1>
          {randomWord && <div style={styles.wordBox}>{randomWord}</div>}
        </div>

        <p style={styles.fact}>{loading ? "بارگیری..." : fact}</p>

        <button onClick={fetchFact} style={styles.button}>
          جمله جدید
        </button>

        {randomWord && (
          <div style={styles.translationSection}>
            {translation && (
              <p style={styles.translationText}>{translation}</p>
            )}

            {showInput && (
              <div style={styles.inputWrapper}>
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="ترجمه فارسی کلمه را وارد کنید..."
                  style={styles.input}
                />
                <button onClick={handleSaveTranslation} style={styles.saveButton}>
                  ذخیره
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {showModal && (
        <div style={styles.modalOverlay} onClick={closeModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>کلمات ذخیره‌شده</h2>
              <button onClick={closeModal} style={styles.closeButton}>
                ✕
              </button>
            </div>

            <div style={styles.wordList}>
              {savedWords.length > 0 ? (
                savedWords.map(([word, trans]) => (
                  <div key={word} style={styles.wordItem}>
                    <span style={styles.wordEn}>{word}</span>
                    <span style={styles.wordFa}>{trans}</span>
                  </div>
                ))
              ) : (
                <p style={styles.emptyText}>هنوز کلمه‌ای ذخیره نشده است.</p>
              )}
            </div>
          </div>
        </div>
      )}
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
    color: "#fff",
    padding: "20px",
    textAlign: "center",
    background: "#0c111a",
    // fontFamily: '"Vazirmatn", "Segoe UI", Tahoma, sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  github: {
    position: "absolute",
    top: "20px",
    left: "20px",
    color: "#fff",
    cursor: "pointer",
    opacity: 0.8,
    zIndex: 10,
  },
  wordsButton: {
    position: "absolute",
    top: "20px",
    left: "60px",
    background: "#334155",
    border: "none",
    borderRadius: "8px",
    width: "40px",
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    cursor: "pointer",
    opacity: 0.9,
    transition: "opacity 0.2s, background 0.2s",
    zIndex: 10,
  },
  card: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    background: "#1e293b",
    padding: "24px",
    borderRadius: "16px",
    width: "90%",
    maxWidth: "600px",
    boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
    zIndex: 10,
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "12px",
  },
  title: {
    fontSize: "2rem",
  },
  wordBox: {
    fontSize: "2rem",
    fontWeight: "bold",
    color: "#22c55e",
    textTransform: "uppercase",
  },
  fact: {
    fontSize: "1.3rem",
    lineHeight: "1.6",
    color: "#e2e8f0",
    direction: "ltr",
    textAlign: "left",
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
  translationSection: {
    marginTop: "20px",
    paddingTop: "20px",
    borderTop: "1px solid #334155",
  },
  translationText: {
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#f1f5f9",
    direction: "rtl",
    textAlign: "right",
    backgroundColor: "rgba(30, 41, 59, 0.6)",
    padding: "12px",
    borderRadius: "8px",
  },
  inputWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "10px",
  },
  input: {
    padding: "10px",
    fontSize: "1.1rem",
    borderRadius: "8px",
    border: "1px solid #475569",
    background: "#0f172a",
    color: "#fff",
    direction: "rtl",
    textAlign: "right",
  },
  saveButton: {
    padding: "10px",
    fontSize: "1rem",
    background: "#3b82f6",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    color: "#fff",
    fontWeight: "bold",
  },
  modalOverlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    animation: "fadeIn 0.3s ease",
  },
  modalContent: {
    width: "90%",
    maxWidth: "500px",
    maxHeight: "80vh",
    backgroundColor: "#1e293b",
    borderRadius: "16px",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    animation: "slideUp 0.3s ease",
  },
  modalHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px",
    borderBottom: "1px solid #334155",
  },
  modalTitle: {
    fontSize: "1.4rem",
    color: "#fff",
    margin: 0,
  },
  closeButton: {
    background: "none",
    border: "none",
    fontSize: "1.8rem",
    color: "#94a3b8",
    cursor: "pointer",
    padding: 0,
    width: "30px",
    height: "30px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  wordList: {
    padding: "20px",
    overflowY: "auto",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  wordItem: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px",
    background: "rgba(30, 41, 59, 0.5)",
    borderRadius: "8px",
    direction: "ltr",
  },
  wordEn: {
    color: "#22c55e",
    fontWeight: "bold",
  },
  wordFa: {
    color: "#f1f5f9",
    fontWeight: "500",
    direction: "rtl",
    textAlign: "left",
    unicodeBidi: "bidi-override",
  },
  emptyText: {
    color: "#94a3b8",
    textAlign: "center",
    fontStyle: "italic",
    padding: "20px",
  },
};

// استایل برف
const snowStyles = {
  snowflakes: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: 1,
  },
  snowflake: {
    position: "absolute",
    top: "-20px",
    color: "#fff",
    userSelect: "none",
    animation: "fall linear infinite",
  },
};