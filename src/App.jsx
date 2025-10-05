import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./header";
import Highlight from "./Highlight";
import Form from "./form";
import SearchPage from "./SearchPage";
import "./styles.css";

function App() {
  const [location, setLocation] = useState(null);
  const [locationError, setLocationError] = useState(null);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Get user location on mount
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({
            lat: pos.coords.latitude,
            lon: pos.coords.longitude,
          });
        },
        () => {
          setLocationError("Unable to fetch location");
        }
      );
    } else {
      setLocationError("Geolocation not supported");
    }
  }, []);

  // Handle movie selection
  const handleMovieClick = (movie) => {
    setSelectedMovie(movie);
  };

  // Close the booking form
  const handleCloseForm = () => {
    setSelectedMovie(null);
  };

  // Save booking (send to backend)
  const handleSaveBooking = async (data) => {
    console.log("Booking confirmed:", data);

    try {
      const response = await fetch("http://localhost:5000/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert(
          `Booking confirmed for ${data.movie}! Seats: ${data.seatsBooked.join(
            ", "
          )}`
        );
      } else {
        alert("Failed to save booking. Try again.");
      }
    } catch (err) {
      console.error("Error saving booking:", err);
      alert("Error connecting to server");
    }
  };

  return (
    <div>
      <Header />

      <Routes>
        {/* Home page */}
        <Route
          path="/"
          element={
            <>
              <Highlight onMovieClick={handleMovieClick} />
              {selectedMovie && location && (
                <Form
                  movie={selectedMovie}
                  location={location}
                  onClose={handleCloseForm}
                  onSave={handleSaveBooking}
                />
              )}
              {locationError && (
                <p style={{ color: "red", textAlign: "center" }}>
                  {locationError}
                </p>
              )}
            </>
          }
        />

        {/* Search page */}
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </div>
  );
}

export default App;
