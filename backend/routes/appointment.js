const express = require('express');
const router = express.Router();
const Appointment = require('../models/Appointment'); 
const Slot = require('../models/Slots'); 
const Doctor = require('../models/Doctor'); 
const { body, validationResult } = require('express-validator');
const fetchuser = require('../middleware/fetchuser'); 
const mongoose = require('mongoose');


router.get('/:doctorId/:date', fetchuser, async (req, res) => {
  const { doctorId, date } = req.params;
  try {
    
    const appointments = await Appointment.find({
      doctor: doctorId,
      date: date,
    }).populate('slot'); 

    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error.message);
    res.status(500).send('Server error');
  }
});

router.get('/fetch', fetchuser, async (req, res) => {
  const { doctorId, date } = req.params;
  try {
    
    const appointments = await Appointment.find({
      doctor: doctorId,
      date: date,
    }).populate('slot'); 

    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error.message);
    res.status(500).send('Server error');
  }
});

router.get('/hospital', fetchuser, async (req, res) => {
  try {
    
    const appointments = await Appointment.find({
      user: req.user.id,
    }).populate('patient').populate('doctor');

    res.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error.message);
    res.status(500).send('Server error');
  }
});



// API Route to Book Appointment
router.post(
  '/book',
  fetchuser,
  [
    body('date', 'Date is required').not().isEmpty(),
    body('time', 'Time is required').not().isEmpty(),
    body('slotId', 'Slot ID is required').not().isEmpty(),
    body('doctorId', 'Doctor ID is required').not().isEmpty(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { date, time, slotId, doctorId, hospitalId } = req.body;
    const userId = req.user.id;

    try {
      
      const slot = await Slot.findById(slotId);
      if (!slot) {
        return res.status(404).json({ msg: 'Slot not found' });
      }

      
      const doctor = await Doctor.findById(doctorId).populate('slots');
      if (!doctor) {
        return res.status(404).json({ msg: 'Doctor not found' });
      }

      
      const doctorHasSlot = doctor.slots.some((slot) => slot._id.equals(new mongoose.Types.ObjectId(slotId)));
      
      if (!doctorHasSlot) {
        return res.status(404).json({ msg: 'Doctor does not have this slot available' });
      }

      
      const newAppointment = new Appointment({
        date,
        time,
        slot: slotId,
        doctor: doctorId,
        patient: userId,
        user: hospitalId,
      });

      const savedAppointment = await newAppointment.save();
      res.json(savedAppointment);
    } catch (error) {
      console.error('Error booking appointment:', error.message);
      res.status(500).send('Server error');
    }
  }
);


router.delete("/delete/:id", fetchuser, async (req, res) => {
  try {
    const appointmentId = req.params.id;

    
    let appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(400).json({ error: "Appointment not found" });
    }

    
    // if (doctor.user.toString() !== req.user.id) {
    //   return res.status(401).json({ error: "Not authorized to delete this doctor" });
    // }

    // Delete the doctor
    await Appointment.findByIdAndDelete(appointmentId);

    res.json({ message: "Appointment has been deleted successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred while deleting the appointment");
  }
});

router.put("/confirm/:id", fetchuser, async (req, res) => {
  try {
    const appointmentId = req.params.id;

    
    let appointment = await Appointment.findById(appointmentId);

    if (!appointment) {
      return res.status(400).json({ error: "Appointment not found" });
    }

    appointment = await Appointment.findByIdAndUpdate(appointmentId, 
      {
       $set: { confirmation_status: "Confirmed" }
      }
    );

    
    // if (doctor.user.toString() !== req.user.id) {
    //   return res.status(401).json({ error: "Not authorized to delete this doctor" });
    // }

    

    res.json({ message: "Appointment has been updated successfully" });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("An error occurred while updating the appointment");
  }
});

module.exports = router;
