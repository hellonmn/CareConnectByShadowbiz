const express = require('express');
const router = express.Router();
const Sos = require('../models/Sos'); 
const Patient = require('../models/Patient'); 
const { body, validationResult } = require('express-validator');
const fetchuser = require('../middleware/fetchuser'); 
const mongoose = require('mongoose');



router.get("/getAll", async (req, res) => {
  try {
    const sosData = await Sos.find().populate("patient", "name phone");
    res.json(sosData);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred.");
  }
});

router.post(
  '/store',
  fetchuser,
  [
    body('latitude', 'Latitude is required and must be a number').not().isEmpty().isNumeric(),
    body('longitude', 'Longitude is required and must be a number').not().isEmpty().isNumeric(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { latitude, longitude, location, emergency_contacts_notified = [], timestamp = Date.now() } = req.body;
      const userId = req.user?.id;

      if (!userId) {
        return res.status(401).json({ error: 'Unauthorized access' });
      }

      const newSos = new Sos({
        time: timestamp,
        emergency_contacts_notified,
        longitude,
        latitude,
        location,
        patient: userId,
      });

      const savedSos = await newSos.save();
      res.json(savedSos);
    } catch (error) {
      console.error('Error saving SOS:', error.message);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }
);

router.post("/webhook", async (req, res) => {
  try {
      let { status, sosId } = req.body;

      sosId = sosId?.trim();

      if (!status || !sosId) {
          return res.status(400).json({ error: "Invalid request" });
      }

      if (!mongoose.Types.ObjectId.isValid(sosId)) {
          return res.status(400).json({ error: "Invalid SOS ID format" });
      }

      const sosEntry = await Sos.findById(sosId);
      if (!sosEntry) {
          return res.status(404).json({ error: "SOS entry not found" });
      }

      sosEntry.status = status;
      await sosEntry.save();

      res.json({ success: true, message: "Status updated successfully" });

  } catch (error) {
      console.error("Webhook Error:", error);
      res.status(500).json({ error: "Internal server error" });
  }
});



module.exports = router;
