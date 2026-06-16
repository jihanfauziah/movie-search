import React from "react";
import styles from "./SearchBar.module.css";

function SearchBar({ onSearch, query, setQuery }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <input
        className={styles.input}
        type="text"
        placeholder="Cari judul film... (contoh: Avengers)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className={styles.button} type="submit">
        🔍 Cari
      </button>
    </form>
  );
}

export default SearchBar;
