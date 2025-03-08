const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Patient = require("../models/Patient");
const { body, validationResult } = require("express-validator");

router.get("/getAll", async (req, res) => {
  try {
    const patienta = await Patient.find(); 
    res.json(patienta);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred.");
  }
});

router.post("/:id/medicalRecord", async (req, res) => {
  try {
    const { id } = req.params;
    const patient = await Patient.findById(id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    // console.log(req.body);
    Object.assign(patient, req.body);
    await patient.save();

    res.status(200).json({ message: "Medical record saved successfully", patient });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/:id", fetchuser, async (req, res) => {
    try {
        const patient = await Patient.findById(req.params.id);
        
        if (!patient) {
            return res.status(404).send("Patient not found");
        }
        res.json(patient);
    } catch (error) {
        console.error(error); 
        res.status(500).send("Internal Server Error");
    }
    
});

module.exports = router;
