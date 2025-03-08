const { type } = require("@testing-library/user-event/dist/type");
const mongoose = require("mongoose");
const { Schema } = mongoose;

const PatientSchema = new Schema({
  name: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    unique: true,
  },
  date: {
    type: Date,
    default: Date.now,
  },
  appointments: [
    {
      type: Schema.Types.ObjectId,
      ref: "Appointment",
    },
  ],
  dob: { 
    type: Date 
  },
  gender: { 
    type: String, 
    enum: ["Male", "Female", "Other"] 
  },
  bloodGroup: { 
    type: String 
  },
  allergies: { 
    type: [String] 
  },
  chronicDiseases: { 
    type: [String] 
  },
  medications: { 
    type: [String] 
  },
  smoking: { 
    type: Boolean, 
    default: false 
  },
  alcohol: { 
    type: Boolean, 
    default: false 
  },
  emergencyContacts: [
    { name: String, 
      relation: String, 
      phone: String 
    }
  ],
  doctorVisits: [
    { doctor: String, 
      date: Date, 
      diagnosis: String, 
      prescription: String 
    }
  ],
  labReports: [
    { testName: String, 
      date: Date, 
      result: String, 
      fileUrl: String 
    }
  ]
});

// const User = mongoose.model("User", UserSchema);
// User.createIndexes();
// module.exports = User;

module.exports = mongoose.model('patient', PatientSchema);
