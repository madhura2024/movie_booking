import axios from "axios";
import React, { useEffect, useState } from "react";

function Form({ movie, location, onClose, onSave }) {
  const [nearbyHalls, setNearbyHalls] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    seats: "",
    hall: "",
  });
  const [generatedSeats, setGeneratedSeats] = useState([]);

  // Fetch nearby cinemas
  useEffect(() => {
    if (location) {
      const { lat, lon } = location;
      const query = `[out:json]; node["amenity"="cinema"](around:5000, ${lat}, ${lon}); out;`;

      fetch("https://overpass-api.de/api/interpreter", { method: "POST", body: query })
        .then((res) => res.json())
        .then((data) => {
          if (data.elements && data.elements.length > 0) {
            const halls = data.elements.map((el) => ({ name: el.tags.name || "Unnamed Cinema" }));
            setNearbyHalls(halls.slice(0, 7));
          } else {
            setNearbyHalls([{ name: "No cinemas found nearby" }]);
          }
        })
        .catch(() => setNearbyHalls([{ name: "Error fetching halls" }]));
    }
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (name === "seats") setGeneratedSeats([]);
  };

  const generateSeats = (count) => {
    const seatList = [];
    const rows = ["A", "B", "C", "D", "E"];
    for (let i = 0; i < count; i++) {
      const row = rows[Math.floor(Math.random() * rows.length)];
      const num = Math.floor(Math.random() * 15) + 1;
      seatList.push(`${row}${num}`);
    }
    return seatList;
  };

  const handleSubmit = async () => {
    const seatsCount = parseInt(formData.seats, 10);
    if (!seatsCount || seatsCount <= 0) {
      alert("Please enter a valid number of seats");
      return;
    }

    // Generate seats if not already generated
    const seatList = generatedSeats.length ? generatedSeats : generateSeats(seatsCount);
    setGeneratedSeats(seatList);

    const bookingData = {
      movie: movie.title,
      name: formData.name,
      phone: formData.phone,
      seats: seatsCount,
      hall: formData.hall,
      location: location || { lat: null, lon: null },
      seatsBooked: seatList,
    };

    try {
      const res = await axios.post("http://localhost:5000/api/bookings", bookingData);
      console.log("Booking saved:", res.data);

      onSave?.(res.data);

      // Hide form content and show success
      const content = document.getElementById("form-content");
      if (content) content.style.display = "none";

      const msg = document.getElementById("success-msg");
      if (msg) msg.style.display = "block";

      setTimeout(() => onClose(), 2000);
    } catch (err) {
      console.error("Booking failed:", err.response ? err.response.data : err);
      alert("Booking failed. Check console for details.");
    }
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
      }}
    >
      <form
        style={{
          maxHeight: "80vh",
          overflowY: "auto",
          background: "linear-gradient(90deg, #ffffff, #d2edeb)",
          padding: "20px",
          borderRadius: "10px",
          width: "400px",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div id="form-content">
          <h2
            style={{
              textAlign: "center",
              fontSize: "22px",
              textTransform: "uppercase",
              textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
            }}
          >
            {movie.title}
          </h2>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
            style={{
              width: "90%",
              margin: "8px auto",
              padding: "8px",
              display: "block",
              borderRadius: "10px",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            style={{
              width: "90%",
              margin: "8px auto",
              padding: "8px",
              display: "block",
              borderRadius: "10px",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          />

          <input
            type="number"
            name="seats"
            placeholder="Number of Seats"
            value={formData.seats}
            onChange={handleChange}
            required
            style={{
              width: "90%",
              margin: "8px auto",
              padding: "8px",
              display: "block",
              borderRadius: "10px",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          />

          <h4 style={{ textShadow: "1px 1px 2px rgba(0,0,0,0.3)" }}>Select Hall</h4>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px 20px",
              padding: "10px",
            }}
          >
            {nearbyHalls.map((hall) => (
              <label
                key={hall.name}
                style={{
                  flex: "1 1 45%",
                  textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                }}
              >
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
          </div>

          {generatedSeats.length > 0 && (
            <p style={{ marginTop: "10px" }}>🎟 Seats booked: {generatedSeats.join(", ")}</p>
          )}

          <button
            type="button"
            onClick={handleSubmit}
            style={{
              width: "90%",
              margin: "8px auto",
              padding: "8px",
              display: "block",
              borderRadius: "10px",
              background: "#3f807a",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          >
            Confirm Booking
          </button>

          <button
            type="button"
            onClick={onClose}
            style={{
              width: "90%",
              margin: "8px auto",
              padding: "8px",
              display: "block",
              borderRadius: "10px",
              textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
            }}
          >
            Cancel
          </button>
        </div>

        <p
          id="success-msg"
          style={{
            display: "none",
            textAlign: "center",
            fontWeight: "bold",
            color: "green",
            fontSize: "18px",
            marginTop: "20px",
          }}
        >
          ✅ Booking Successful!
        </p>
      </form>
    </div>
  );
}

export default Form;
