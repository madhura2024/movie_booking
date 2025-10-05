import React, { useEffect, useState } from "react";

function Form({ movie, location, onClose, onSave }) {
  const [nearbyHalls, setNearbyHalls] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    seats: 1,
    hall: "",
  });
  const [generatedSeats, setGeneratedSeats] = useState([]);

  // Fetch nearby cinemas using Overpass API
  useEffect(() => {
    if (location) {
      const { lat, lon } = location;
      const query = `[out:json]; node["amenity"="cinema"](around:5000, ${lat}, ${lon}); out;`;

      fetch("https://overpass-api.de/api/interpreter", {
        method: "POST",
        body: query,
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.elements && data.elements.length > 0) {
            const halls = data.elements.map((el) => ({
              name: el.tags.name || "Unnamed Cinema",
            }));
            setNearbyHalls(halls.slice(0, 5));
          } else {
            setNearbyHalls([{ name: "No cinemas found nearby" }]);
          }
        })
        .catch(() => setNearbyHalls([{ name: "Error fetching halls" }]));
    }
  }, [location]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "seats") setGeneratedSeats([]);
  };

  // Generate random seat numbers
  const generateSeats = () => {
    const seatsCount = parseInt(formData.seats, 10);
    const seatList = [];
    const rows = ["A", "B", "C", "D", "E"];
    for (let i = 0; i < seatsCount; i++) {
      const row = rows[Math.floor(Math.random() * rows.length)];
      const num = Math.floor(Math.random() * 15) + 1;
      seatList.push(`${row}${num}`);
    }
    setGeneratedSeats(seatList);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!generatedSeats.length) generateSeats();

    const bookingData = {
      movie: movie.title,
      location,
      ...formData,
      seatsBooked: generatedSeats,
    };
    onSave(bookingData);
    onClose();
  };

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          backgroundImage: "linear-gradient(120deg, #a1c4fd, #c2e9fb)", // keep gradient
          padding: "20px", // spacing inside
          borderRadius: "10px", // rounded corners
          width: "350px", // fixed size
          boxShadow: "0 2px 6px rgba(0,0,0,0.3)", // card shadow
          display: "flex",
          flexDirection: "column", // stack inputs vertically
        }}
      >
        <h2>Book: {movie.title}</h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "8px 0", padding: "8px" }}
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "8px 0", padding: "8px" }}
        />

        <input
          type="number"
          name="seats"
          placeholder="Number of Seats"
          value={formData.seats}
          min="1"
          onChange={handleChange}
          required
          style={{ width: "100%", margin: "8px 0", padding: "8px" }}
        />

        <h4>Select Hall</h4>
        {nearbyHalls.map((hall) => (
          <label key={hall.name} style={{ display: "block", margin: "4px 0" }}>
            <input
              type="radio"
              name="hall"
              value={hall.name}
              checked={formData.hall === hall.name}
              onChange={handleChange}
              required
            />{" "}
            {hall.name}
          </label>
        ))}

        {generatedSeats.length > 0 && (
          <p style={{ marginTop: "10px" }}>
            🎟 Seats booked: {generatedSeats.join(", ")}
          </p>
        )}

        <button
          type="submit"
          style={{
            marginTop: "10px",
            padding: "10px",
            width: "100%",
            background: "#ff4444",
            color: "white",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Confirm Booking
        </button>
        <button
          type="button"
          onClick={onClose}
          style={{
            marginTop: "8px",
            padding: "8px",
            width: "100%",
            background: "#ddd",
            border: "none",
            borderRadius: "6px",
          }}
        >
          Cancel
        </button>
      </form>
    </div>
  );
}

export default Form;
