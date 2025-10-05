// Booking.js
import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
  movie: { type: String, required: true },
  name: { type: String, required: true },
  phone: { type: String, required: true },
  seats: { type: Number, required: true },
  hall: { type: String, required: true },
  location: {
    lat: { type: Number },
    lon: { type: Number },
  },
  seatsBooked: [{ type: String }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.model("Booking", BookingSchema);
