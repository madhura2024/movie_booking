import express from "express";
import Booking from "./Booking.js";

const router = express.Router();

// POST a new booking
router.post("/", async (req, res) => {
  try {
    const { movie, name, phone, seats, hall, location, seatsBooked } = req.body;

    // Ensure seats is a number
    const seatsCount = parseInt(seats, 10) || 1;

    // Ensure seatsBooked array exists
    const bookedSeats = Array.isArray(seatsBooked) && seatsBooked.length > 0 ? seatsBooked : [];

    // Create a new Booking document without sending any _id
    const booking = new Booking({
      movie,
      name,
      phone,
      seats: seatsCount,
      hall,
      location: location || { lat: null, lon: null },
      seatsBooked: bookedSeats,
    });

    const savedBooking = await booking.save();
    console.log("Booking saved:", savedBooking);
    res.status(201).json(savedBooking);
  } catch (err) {
    console.error("Error saving booking:", err);
    res.status(500).json({ message: "Internal server error", error: err.message });
  }
});

export default router;
