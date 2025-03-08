const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Appointment Schema
const AppointmentSchema = new Schema({
  date: {
    type: String, // format -> yyyy-mm-dd
    required: true,
  },
  time: {
    type: String,
    required: true,
  },
  slot: {
    type: Schema.Types.ObjectId, // refrenceto slot table
    ref: 'Slot',
    required: true,
  },
  doctor: {
    type: Schema.Types.ObjectId, // refrenceto doctor table
    ref: 'Doctor',
    required: true,
  },
  user:{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
  },
  patient: {
    type: Schema.Types.ObjectId, 
    ref: 'patient', // refrence patient table
    required: true,
  },
  status: {
    type: String,
    default: 'booked', // possible values -> 'booked', 'canceled', 'completed'
  },
  confirmation_status: {
    type: String,
    default: 'Pending', // possible values -> 'pending', 'confirmed', 'declined'
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Appointment', AppointmentSchema);