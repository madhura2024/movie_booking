import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header() {
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault(); // prevent page reload
    const query = searchText.trim();
    if (query) {
      navigate(`/search?q=${encodeURIComponent(query)}`);
      setSearchText(""); // clear input after search
    }
  };

  return (
    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "12px 24px",
        background: "linear-gradient(90deg, #2ec4b6, #cbf3f0)",
        color: "white",
        gap: "50px",
        fontFamily: "'Delius Unicase', serif",
      }}
    >
      {/* Logo */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          fontSize: "18px",
          fontWeight: "bold",
          whiteSpace: "nowrap",
          gap: "8px",
        }}
      >
        <img
          src="https://i.pinimg.com/736x/2b/44/f7/2b44f71e3424e8b4a90fa3a8246a664a.jpg"
          alt="logo"
          style={{
            width: "35px",
            height: "35px",
            borderRadius: "50%",
            objectFit: "cover",
          }}
        />
        BookMyMovie
      </div>

      {/* Search box & button */}
      <form
        onSubmit={handleSearch}
        style={{ display: "flex", flex: 1, gap: "8px", alignItems: "center" }}
      >
        <input
          type="text"
          placeholder="Search movies"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{
            flex: 1,
            padding: "6px 10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            fontFamily: "'Delius Unicase', serif",
            fontSize: "14px",
          }}
        />
        <button
          type="submit"
          style={{
            padding: "6px 12px",
            background: "#1f8a7a",
            color: "white",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
            whiteSpace: "nowrap",
            fontFamily: "'Delius Unicase', serif",
            fontSize: "14px",
          }}
        >
          Search
        </button>
      </form>
    </header>
  );
}

export default Header;
