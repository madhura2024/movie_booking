import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Form from "./form";

function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q")?.trim() || "";
  const [results, setResults] = useState([]);
  const [selectedAnime, setSelectedAnime] = useState(null);
  const [location, setLocation] = useState(null);

  // 🔹 Get user location
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) =>
          setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
        () => console.error("Location permission denied")
      );
    }
  }, []);

  // 🔹 Fetch anime when query changes
  useEffect(() => {
    if (!query) return;

    fetch(
      `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(query)}&limit=5`
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.data) {
          setResults(
            data.data.map((anime) => ({
              id: anime.mal_id,
              title: anime.title,
              poster: anime.images.jpg.image_url,
            }))
          );
        }
      })
      .catch((err) => console.error("Error fetching search results:", err));
  }, [query]);

  return (
    <div style={{ padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Search Results for: <span style={{ color: "#2ec4b6" }}>{query}</span>
      </h2>

      {/* 🔹 Center movie cards */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px",
          justifyContent: "center", // ✅ Centers horizontally
          alignItems: "flex-start",
        }}
      >
        {results.map((anime) => (
          <div
            key={anime.id}
            onClick={() => setSelectedAnime(anime)} // ✅ open form
            style={{
              width: "180px",
              cursor: "pointer",
              background: "white",
              borderRadius: "10px",
              boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
              textAlign: "center",
              padding: "10px",
              transition: "transform 0.2s ease",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <img
              src={anime.poster}
              alt={anime.title}
              style={{
                width: "100%",
                height: "250px",
                objectFit: "cover",
                borderRadius: "10px",
                marginBottom: "10px",
              }}
            />
            <h4 style={{ fontSize: "14px" }}>{anime.title}</h4>
          </div>
        ))}
      </div>

      {/* 🔹 Show booking form */}
      {selectedAnime && (
        <Form
          movie={selectedAnime}
          location={location}
          onClose={() => setSelectedAnime(null)}
          onSave={(data) => console.log("Booking saved:", data)}
        />
      )}
    </div>
  );
}

export default SearchPage;
