import React, { useEffect, useState } from "react";

function Highlight({ onMovieClick }) {
  const [movies, setMovies] = useState([]);
  const [page, setPage] = useState(1);

  const fetchMovies = (pageNum) => {
    fetch(`https://api.jikan.moe/v4/top/anime?page=${pageNum}&limit=15`)
      .then((res) => res.json())
      .then((data) => {
        const formattedMovies = data.data.map((anime) => ({
          title: anime.title,
          poster: anime.images.jpg.image_url,
          genre: anime.genres.map((g) => g.name).join(", ") || "Unknown",
          rating: anime.score ? `⭐ ${anime.score}/10` : "⭐ N/A",
          duration: anime.duration || "Unknown",
          language: "Japanese",
        }));
        setMovies((prev) => [...prev, ...formattedMovies]);
      })
      .catch((err) => console.error("Error fetching anime:", err));
  };

  useEffect(() => {
    fetchMovies(page);
  }, [page]);

  return (
    <section>
      <h2
        style={{
          fontSize: "22px",
          marginLeft: "20px",
          fontWeight: "bold",
          fontFamily: "'Delius Unicase', serif",
          display: "flex",
          gap: "10px",
        }}
      >
        <img
          src="https://cdn-icons-png.flaticon.com/512/2798/2798007.png"
          alt="Cinema Icon"
          style={{ width: "28px", height: "28px" }}
        />
        Movies trending right now...
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center",
          fontFamily: "'Delius Unicase', serif",
          fontSize: "10px",
        }}
      >
        {movies.map((movie, index) => (
          <div
            key={index}
            onClick={() => onMovieClick(movie)} // added click
            style={{
              width: "200px",
              background: "white",
              borderRadius: "8px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              textAlign: "center",
              padding: "15px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              cursor: "pointer", // added pointer
            }}
          >
            <img
              src={movie.poster}
              alt={movie.title}
              style={{
                width: "100%",
                height: "200px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h3 style={{ margin: "0" }}>{movie.title}</h3>
            <p style={{ margin: "4px 0", fontSize: "10px", color: "#555" }}>
              {movie.genre}
            </p>
            <p style={{ margin: "4px 0", fontSize: "10px" }}>{movie.rating}</p>
            <p style={{ margin: "4px 0", fontSize: "9px", color: "#777" }}>
              {movie.duration} • {movie.language}
            </p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: "center", margin: "20px" }}>
        <button
          onClick={() => setPage((prev) => prev + 1)}
          style={{
            padding: "10px 20px",
            fontSize: "14px",
            fontWeight: "bold",
            borderRadius: "6px",
            background: "#ff4757",
            color: "white",
            border: "none",
            cursor: "pointer",
            boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
          }}
        >
          Load More
        </button>
      </div>
    </section>
  );
}

export default Highlight;
