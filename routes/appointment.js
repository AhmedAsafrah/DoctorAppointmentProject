const express = require("express");

const router = express.Router();
const { auth } = require("../auth/middleware");

const Appointment = require("../models/AppointmentSchema");

router.post("/createAppointment", auth(), async (req, res) => {
  try {
    const { doctor, date, reason } = req.body;
    if (!doctor || !date || !reason) {
      return res.status(400).send("All fields are required");
    }

    const newAppointment = new Appointment({
      user: req.user.id,
      doctor,
      date,
      reason,
    });

    await newAppointment.save();

    // Populate the doctor and user info before sending response
    const populatedAppointment = await Appointment.findById(newAppointment._id)
      .populate("doctor", "name email specialization")
      .populate("user", "name email");

    res.status(201).send({
      message: "Appointment created successfully",
      appointment: populatedAppointment,
    });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

router.get("/getAppointments", auth(), async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id })
      .populate("doctor", "name email specialization")
      .populate("user", "name email");
    res.status(200).send({ appointments });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

router.post("/deleteAppointment/:id", auth(), async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndDelete(req.params.id);
    if (!appointment) {
      return res.status(404).send({ message: "Appointment not found" });
    }
    res.status(200).send({ message: "Appointment deleted successfully" });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;
