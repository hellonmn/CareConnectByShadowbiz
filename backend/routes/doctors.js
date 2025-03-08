const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Doctor = require("../models/Doctor");
const Slots = require("../models/Slots");
const { body, validationResult } = require("express-validator");

router.get("/getalldoctors", async (req, res) => {
  try {
    const doctors = await Doctor.find(); 
    res.json(doctors);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred.");
  }
});

router.get("/hospital/get", fetchuser, async (req, res) => {
  try {
    const doctors = await Doctor.find({user: req.user.id}); 
    res.json(doctors);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred.");
  }
});

router.post(
  "/create2",
  fetchuser,
  [
    body("name", "Enter a valid name").isLength({ min: 3 }),
    body("specialization", "Enter a valid specialization").isLength({ min: 5 }),
  ],
  async (req, res) => {
    try {
      const { name, specialization, rating, distance, image } = req.body;

      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const doctor = new Doctor({
        user: req.user.id, 
        name,
        specialization,
        rating,
        distance,
        image,
      });
      const savedDoctor = await doctor.save(); 
      res.json(savedDoctor);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("An error occurred.");
    }
  }
);

router.put("/update2/:id", fetchuser, async (req, res) => {
  const { name, specialization, rating, distance, image } = req.body;

  try {
    const updatedDoctor = {};
    if (name) updatedDoctor.name = name;
    if (specialization) updatedDoctor.specialization = specialization;
    if (rating) updatedDoctor.rating = rating;
    if (distance) updatedDoctor.distance = distance;
    if (image) updatedDoctor.image = image;

    let doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    if (doctor.user.toString() !== req.user.id) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    doctor = await Doctor.findByIdAndUpdate(
      req.params.id,
      { $set: updatedDoctor },
      { new: true }
    );
    res.json(doctor);
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred.");
  }
});

router.put(
  "/update/:doctorId", fetchuser,
  [
    body("doctorName", "Doctor name is required").not().isEmpty(),
    body("specialty", "Specialty is required").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { doctorId } = req.params;
      const { doctorName, specialty, bio, availableDays, slots } = req.body;

      const doctor = await Doctor.findById(doctorId);

      if (!doctor) {
        return res.status(404).json({ message: "Doctor not found" });
      }

      doctor.doctorName = doctorName;
      doctor.specialty = specialty;
      doctor.bio = bio;
      doctor.availableDays = availableDays;

      let updatedSlots = [];
      if (slots && slots.length > 0) {
        for (const slot of slots) {
          if (slot._id) {
            const existingSlot = await Slots.findById(slot._id);
            if (existingSlot) {
              existingSlot.day = slot.day;
              existingSlot.from = slot.from;
              existingSlot.to = slot.to;
              existingSlot.breakFrom = slot.breakFrom;
              existingSlot.breakTo = slot.breakTo;
              existingSlot.slotDuration = slot.slotDuration;
              existingSlot.gapBetweenSlots = slot.gapBetweenSlots;
              await existingSlot.save();
              updatedSlots.push(existingSlot._id);
            }
          } else {
            const newSlot = new Slots(slot);
            const savedSlot = await newSlot.save();
            updatedSlots.push(savedSlot._id);
          }
        }
      }

      doctor.slots = updatedSlots;

      const updatedDoctor = await doctor.save();
      res.json(updatedDoctor);
    } catch (error) {
      console.error("Error updating doctor details:", error.message);
      res.status(500).send("An error occurred while updating the doctor.");
    }
  }
);

router.get("/:id", fetchuser, async (req, res) => {
    try {
        const doctor = await Doctor.findById(req.params.id);
        
        if (!doctor) {
            return res.status(404).send("Doctor not found");
        }
    
        const slotPromises = doctor.slots.map(async (slotId) => {
            const slot = await Slots.findById(slotId);
            return slot; 
        });
    
        const slots = await Promise.all(slotPromises);
    
        doctor.slots = slots;
    
        res.json(doctor);
    } catch (error) {
        console.error(error); 
        res.status(500).send("Internal Server Error");
    }
    
});

router.post(
  "/create", fetchuser,
  [
    body("doctorName", "Doctor name is required").not().isEmpty(),
    body("specialty", "Specialty is required").not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    try {
      const { doctorName, specialty, bio, availableDays, slots } = req.body;

      let savedSlots = [];
      if (slots && slots.length > 0) {
        for (const slot of slots) {
          const newSlot = new Slots(slot);
          const savedSlot = await newSlot.save();
          savedSlots.push(savedSlot._id); 
        }
      }

      const doctor = new Doctor({
        doctorName,
        user: req.user.id,
        specialty,
        bio,
        availableDays,
        slots: savedSlots,
      });

      const savedDoctor = await doctor.save();
      res.json(savedDoctor);
    } catch (error) {
      console.error("Error:", error.message);
      res.status(500).send("An error occurred.");
    }
  }
);

router.get("/edit/:doctorId", async (req, res) => {
  try {
    const { doctorId } = req.params;

    const doctor = await Doctor.findById(doctorId).populate("slots");

    if (!doctor) {
      return res.status(404).json({ message: "Doctor not found" });
    }

    res.json(doctor);
  } catch (error) {
    console.error("Error fetching doctor details:", error.message);
    res.status(500).send("An error occurred while fetching the doctor details.");
  }
});


router.delete("/delete/:id", fetchuser, async (req, res) => {
  try {
    const doctorId = req.params.id;

    let doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({ error: "Doctor not found" });
    }

    // if (doctor.user.toString() !== req.user.id) {
    //   return res.status(401).json({ error: "Not authorized to delete this doctor" });
    // }

    await Doctor.findByIdAndDelete(doctorId);

    res.json({ message: "Doctor has been deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred while deleting the doctor");
  }
});
module.exports = router;
