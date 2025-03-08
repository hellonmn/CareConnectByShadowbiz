const express = require("express");
const router = express.Router();
const fetchuser = require("../middleware/fetchuser");
const Bloodrequest = require("../models/Bloodrequest");
const Doctor = require("../models/Doctor");
const { body, validationResult } = require("express-validator");

router.get('/getallrequests', fetchuser, async (req, res) => {
    try {
        const bloodrequests = await Bloodrequest.find({patient: req.user.id}); 
        res.json(bloodrequests);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("An error occurred.");
    }
});

// Route 2: Create a new doctor using POST "/doctors/create".
router.post('/create', fetchuser, [
    body('blood_group', 'Enter a valid blood group').isLength({ min: 1 }),
    body('patient_name', 'Enter a valid patient name').isLength({ min: 1 })
], async (req, res) => {
    try {
        const { blood_group, patient_name } = req.body;

        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array() });
        }

        const bloodRequest = new Bloodrequest({
            patient: req.user.id, 
            patient_name,
            blood_group
        });
        const savedRequest = await bloodRequest.save(); 
        res.json(savedRequest);
    } catch (error) {
        console.error(error.message);
        res.status(500).send("An error occurred.");
    }
});

router.put('/update/:id', fetchuser, async (req, res) => {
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

        doctor = await Doctor.findByIdAndUpdate(req.params.id, { $set: updatedDoctor }, { new: true });
        res.json(doctor);

    } catch (error) {
        console.error(error.message);
        res.status(500).send("An error occurred.");
    }
});

module.exports = router;
