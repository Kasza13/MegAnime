import React, { useEffect, useState } from "react";
import Blossom from "./components/Blossom.jsx";
import Background from "./components/Background.jsx";
import Cloud from "./components/Cloud.jsx";
import AnimeCard from "./components/AnimeCard.jsx";
import "./App.css";

export default function App() {
  const [animeList, setAnimeList] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const loadAnime = async () => {
      try {
        const res = await fetch("https://api.jikan.moe/v4/anime");
        const json = await res.json();
        setAnimeList(json.data || []);
      } catch (err) {
        console.error("API error:", err);
      }
    };

    loadAnime();
  }, []);

  // Szűrt lista keresés alapján
  const filteredAnime = animeList.filter(anime =>
    anime.title.toLowerCase().includes(search.toLowerCase())
  );

  // Véletlenszerű virágok
  const flowers = Array.from({ length: 10 }, () => ({
    left: Math.random() * 100,
    size: 20 + Math.random() * 20,
    duration: 3 + Math.random() * 5
  }));

  return (
    <div className="app">
      <h1 className="app-title">MegAnime</h1>


      {/* Search bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Keresés anime címe alapján..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-bar"
        />
      </div>

      {/* Virágok */}
      {flowers.map((f, i) => (
        <Blossom key={i} left={f.left} size={f.size} duration={f.duration} />
      ))}

      {/* Anime kártyák lejjebb */}
    <div className="anime-list-container">
  <div className="anime-list">
    {(() => {
      let listToDisplay = filteredAnime;

      // Ha rövid lista (pl. 1-9 elem), duplázzuk többször
      if (listToDisplay.length > 0 && listToDisplay.length < 10) {
        while (listToDisplay.length < 10) {
          listToDisplay = [...listToDisplay, ...filteredAnime];
        }
      }

      // Mindig végtelenítéshez kétszer egymás után
      const finalList = [...listToDisplay, ...listToDisplay];

      return finalList.map((anime, i) => (
        <AnimeCard key={i + "-" + anime.mal_id} anime={anime} />
      ));
    })()}
  </div>
</div>


      {/* Felhők */}
      <Cloud top={80} duration={80} delay={0} />
      <Cloud top={100} duration={60} delay={5} />
      <Cloud top={150} duration={40} delay={2} />

      {/* Háttér */}
      <Background />
    </div>
  );
}
