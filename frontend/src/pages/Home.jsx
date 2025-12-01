// Home.jsx
import React, { useEffect, useState } from "react";
import AnimeCard from "./components/AnimeCard";
import Blossom from "./components/Blossom";

const Home = () => {
  const [animeList, setAnimeList] = useState([]);

  useEffect(() => {
    fetch("http://localhost/backend/api.php")
      .then(res => res.json())
      .then(data => setAnimeList(data.data || []))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container">
      <h1>MegAnime Top Anime</h1>
      <Blossom />
      <div className="anime-list">
        {animeList.map(anime => (
          <AnimeCard key={anime.id} anime={anime} />
        ))}
      </div>
    </div>
  );
};

// Render a root div-be
ReactDOM.createRoot(document.getElementById("root")).render(<Home />);
