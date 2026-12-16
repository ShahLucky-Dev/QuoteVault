import { useState, useEffect } from "react";
import QuoteCard from "./components/QuoteCard.jsx";
import FavoritesList from "./components/FavoritesList.jsx";

function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem("quotevault_favorites");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch a random quote from public API
  const fetchRandomQuote = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch("https://dummyjson.com/quotes/random");
      if (!response.ok) {
        throw new Error("Failed to fetch quote");
      }
      const data = await response.json();
      setQuote(data);
    } catch (err) {
      setError("Could not load quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // Load one quote when app opens
  useEffect(() => {
    fetchRandomQuote();
  }, []);

  // Save favorites to localStorage whenever favorites change
  useEffect(() => {
    localStorage.setItem("quotevault_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const isSaved = quote
    ? favorites.some((item) => item.id === quote.id)
    : false;

  const handleSave = () => {
    if (!quote || isSaved) return;
    setFavorites([quote, ...favorites]);
  };

  const handleRemove = (id) => {
    const updated = favorites.filter((item) => item.id !== id);
    setFavorites(updated);
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1>QuoteVault</h1>
        <p>Discover Quotes & Save Your Favorites</p>
      </header>

      <QuoteCard
        quote={quote}
        loading={loading}
        error={error}
        isSaved={isSaved}
        onNewQuote={fetchRandomQuote}
        onSave={handleSave}
      />

      <FavoritesList
        favorites={favorites}
        search={search}
        onSearchChange={setSearch}
        onRemove={handleRemove}
      />
    </div>
  );
}

export default App;
