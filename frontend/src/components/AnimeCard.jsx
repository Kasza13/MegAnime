import React from "react";
import "./AnimeCard.css";

export default function AnimeCard({ anime }) {
  return (
    <div className="anime-card">
      <img
        src={anime.images?.jpg?.image_url || "https://via.placeholder.com/250x120"}
        alt={anime.title || "Anime"}
        className="anime-img"
      />

      <div className="anime-info">
        <h3 className="anime-title">{anime.title || "N/A"}</h3>
        <h3 className="anime-meta">Japanese title: {anime.title_japanese || "N/A"}</h3>
        <p className="anime-score">Score: {anime.score ?? "N/A"}</p>
        <p className="anime-meta">Type: {anime.type || "N/A"}</p>
        <p className="anime-meta">Source: {anime.source || "N/A"}</p>
        <p className="anime-meta">Rating: {anime.rating || "N/A"}</p>
      </div>
    </div>
  );
}
