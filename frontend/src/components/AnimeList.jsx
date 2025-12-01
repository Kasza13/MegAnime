import React from "react";
import AnimeCard from "./AnimeCard";

function AnimeList({ animeList }) {
  return (
    <div className="anime-list">
      {animeList.map((anime) => (
        <AnimeCard key={anime.mal_id} anime={anime} />
      ))}
    </div>
  );
}

export default AnimeList;
