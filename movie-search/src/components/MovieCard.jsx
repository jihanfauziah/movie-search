import React from "react";
import styles from "./MovieCard.module.css";

function MovieCard({ movie, onClick }) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/160x240?text=No+Image";

  return (
    <div className={styles.card} onClick={() => onClick(movie.imdbID)}>
      <img className={styles.poster} src={poster} alt={movie.Title} />
      <div className={styles.info}>
        <p className={styles.title}>{movie.Title}</p>
        <p className={styles.year}>{movie.Year}</p>
      </div>
    </div>
  );
}

export default MovieCard;
