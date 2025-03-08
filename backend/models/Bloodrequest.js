const mongoose = require('mongoose');
const { Schema } = mongoose;

const DoctorSchema = new Schema({
    patient: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'patient',
        required: true
    },
    patient_name: {
        type: String,
        required: [true, 'Patient name is required'],
    },
    blood_group: {
        type: String,
        required: [true, 'Blood group is required'],
    },
    confirmation_status: {
        type: String,
        default: 'Pending', // possible values -> 'pending', 'confirmed', 'declined'
      },
});

// Export the blood_request model
module.exports = mongoose.model('blood_request', DoctorSchema);
