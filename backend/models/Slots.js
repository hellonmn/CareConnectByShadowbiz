const mongoose = require("mongoose");
const Schema = mongoose.Schema;

// Slot Schema
const SlotSchema = new Schema({
  day: {
    type: String,
    required: true,
  },
  from: {
    type: String, 
    required: true,
  },
  to: {
    type: String,
    required: true,
  },
  slotDuration: {
    type: Number, 
    required: true,
  },
  gapBetweenSlots: {
    type: Number, 
    required: true,
  },
  breakFrom: {
    type: String, 
  },
  breakTo: {
    type: String,
  },
});

module.exports = mongoose.model("Slot", SlotSchema);
