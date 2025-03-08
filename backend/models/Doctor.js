const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Doctor Schema
const DoctorSchema = new Schema({
  doctorName: {
    type: String,
    required: true,
  },
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
  },
  availableDays: {
    type: [String],
    required: true,
  },
  specialty: {
    type: String,
    required: true,
  },
  rating: {
    type: Number,
    default: 0,
  },
  distance: {
    type: String,
    default: 0,
  },
  bio: {
    type: String,
    default: 0,
  },
  imageUrl: {
    type: String,
    default: 0,
  },
  slots: [
    {
      type: Schema.Types.ObjectId,
      ref: "Slot",
    },
  ],
});

module.exports = mongoose.model("Doctor", DoctorSchema);
