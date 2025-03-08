const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Appointment Schema
const SosSchema = new Schema({
  time: {
    type: String,
    required: true,
  },
  patient: {
    type: Schema.Types.ObjectId, 
    ref: 'patient', // refrence patient table
    required: true,
  },
  status: {
    type: String,
    default: 'pending', // possible values -> 'reached', 'canceled', 'confirmed'
  },
  latitude: {
    type: String,
    default: null, 
  },
  longitude : {
    type: String,
    default: null, 
  },
  action : {
    type: String,
    default: null, 
  },
  emergency_contacts_notified : {
    type: String,
    default: false, 
  },
  location : {
    type: String,
    default: null, 
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Sos', SosSchema);