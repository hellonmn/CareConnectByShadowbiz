const mongoose = require("mongoose");

const MedicalRecordSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Patient",
        required: true,
    },
    personalInfo: {
        fullName: { type: String, required: true },
        dob: { type: Date, required: true },
        gender: { type: String, enum: ["Male", "Female", "Other"], required: true },
        bloodGroup: { type: String, enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"], required: true },
        allergies: { type: [String], default: [] },
        emergencyContacts: [
            {
                name: { type: String, required: true },
                relation: { type: String, required: true },
                phone: { type: String, required: true },
            },
        ],
    },
    medicalHistory: {
        chronicDiseases: { type: [String], default: [] }, // e.g., Diabetes, Hypertension
        pastSurgeries: { type: [String], default: [] },
        medications: { type: [String], default: [] },
        smoking: { type: Boolean, default: false },
        alcohol: { type: Boolean, default: false },
    },
    doctorVisits: [
        {
            doctor: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
            date: { type: Date, required: true },
            diagnosis: { type: String },
            prescription: { type: String },
            notes: { type: String },
        },
    ],
    labReports: [
        {
            testName: { type: String, required: true },
            date: { type: Date, required: true },
            result: { type: String, required: true },
            fileUrl: { type: String }, 
        },
    ],
    createdAt: { type: Date, default: Date.now },
});

const MedicalRecord = mongoose.model("MedicalRecord", MedicalRecordSchema);
module.exports = MedicalRecord;
