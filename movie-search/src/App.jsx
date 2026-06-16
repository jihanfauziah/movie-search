import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./components/MovieDetail";
import styles from "./App.module.css";

const API_KEY = "159b8bad";

function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [query, setQuery] = useState("");

  const searchMovies = async (searchTerm) => {
    if (!searchTerm.trim()) return;
    setLoading(true);
    setError("");
    setMovies([]);
    setSelectedMovie(null);

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(searchTerm)}&type=movie`
      );
      const data = await res.json();

      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "Film tidak ditemukan.");
      }
    } catch (err) {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const fetchDetail = async (imdbID) => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`
      );
      const data = await res.json();
      setSelectedMovie(data);
    } catch (err) {
      setError("Gagal memuat detail film.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <h1 className={styles.title}>🎬 Movie Search</h1>
        <p className={styles.subtitle}>Cari film favoritmu</p>
      </header>

      <SearchBar onSearch={searchMovies} query={query} setQuery={setQuery} />

      {loading && <p className={styles.loading}>⏳ Mencari film...</p>}
      {error && <p className={styles.error}>❌ {error}</p>}

      {selectedMovie && (
        <MovieDetail movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}

      {!selectedMovie && movies.length > 0 && (
        <>
          <p className={styles.count}>Ditemukan {movies.length} film</p>
          <div className={styles.grid}>
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} onClick={fetchDetail} />
            ))}
          </div>
        </>
      )}

      {!loading && !error && movies.length === 0 && !selectedMovie && (
        <div className={styles.empty}>
          <p>🍿 Ketik judul film untuk mulai mencari</p>
        </div>
      )}
    </div>
  );
}

export default App;
