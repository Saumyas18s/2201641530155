import { useState } from "react";

function App() {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  const handleShorten = async (e) => {
    e.preventDefault();
    setError("");
    setShortUrl("");

    try {
      const res = await fetch("http://localhost:5001/shorten", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: longUrl }),
      });

      const data = await res.json();
      if (data.data && data.data.tiny_url) {
        setShortUrl(data.data.tiny_url);
      } else {
        setError(data.errors?.[0]?.message || "Failed to shorten URL");
      }
    } catch (err) {
      setError("Error: " + err.message);
    }
  };

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "flex-start",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "#333",
      padding: "40px 20px",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
      background: "rgba(255,255,255,0.95)",
      borderRadius: "20px",
      padding: "40px",
      maxWidth: "600px",
      width: "100%",
      boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
      border: "1px solid rgba(255,255,255,0.2)",
      textAlign: "center",
    },
    title: {
      fontSize: "2.2rem",
      fontWeight: "800",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      marginBottom: "10px",
    },
    form: {
      marginTop: "20px",
      display: "flex",
      gap: "10px",
      justifyContent: "center",
    },
    input: {
      flex: 1,
      padding: "15px 20px",
      borderRadius: "12px",
      border: "2px solid #e1e5e9",
      fontSize: "16px",
      outline: "none",
      transition: "0.3s",
    },
    button: {
      padding: "15px 25px",
      border: "none",
      borderRadius: "12px",
      background: "linear-gradient(135deg, #667eea, #764ba2)",
      color: "white",
      fontWeight: "600",
      cursor: "pointer",
      fontSize: "16px",
      transition: "0.3s",
    },
    result: {
      marginTop: "30px",
      padding: "20px",
      borderRadius: "12px",
      background: "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
      border: "1px solid rgba(102, 126, 234, 0.2)",
    },
    shortLink: {
      display: "inline-block",
      marginTop: "10px",
      padding: "10px 15px",
      background: "#fff",
      borderRadius: "8px",
      fontFamily: "monospace",
      fontSize: "16px",
      color: "#667eea",
      fontWeight: "600",
      textDecoration: "none",
      boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    },
    error: {
      marginTop: "20px",
      color: "red",
      fontWeight: "600",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>SnapLink 🔗</h1>
        <form onSubmit={handleShorten} style={styles.form}>
          <input
            type="url"
            placeholder="Enter a long URL"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            required
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Shorten
          </button>
        </form>

        {shortUrl && (
          <div style={styles.result}>
            <h3>Your Shortened URL:</h3>
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={styles.shortLink}
            >
              {shortUrl}
            </a>
          </div>
        )}

        {error && <div style={styles.error}>{error}</div>}
      </div>
    </div>
  );
}

export default App;
