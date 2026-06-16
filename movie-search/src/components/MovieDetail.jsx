import React from "react";
import styles from "./MovieDetail.module.css";

function MovieDetail({ movie, onClose }) {
  const poster =
    movie.Poster !== "N/A"
      ? movie.Poster
      : "https://via.placeholder.com/300x450?text=No+Image";

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button className={styles.close} onClick={onClose}>✕</button>
        <div className={styles.content}>
          <img className={styles.poster} src={poster} alt={movie.Title} />
          <div className={styles.info}>
            <h2 className={styles.title}>{movie.Title}</h2>
            <div className={styles.meta}>
              <span className={styles.badge}>{movie.Year}</span>
              <span className={styles.badge}>{movie.Rated}</span>
              <span className={styles.badge}>{movie.Runtime}</span>
            </div>
            <p className={styles.genre}>🎭 {movie.Genre}</p>
            <p className={styles.director}>🎬 Sutradara: {movie.Director}</p>
            <p className={styles.actors}>⭐ Pemeran: {movie.Actors}</p>
            <div className={styles.rating}>
              <span>⭐ IMDb: {movie.imdbRating}/10</span>
            </div>
            <p className={styles.plot}>{movie.Plot}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
