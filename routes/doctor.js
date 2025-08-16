const express = require("express");
const router = express.Router();
const multer = require("multer");

const Doctor = require("../models/DoctorSchema");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "./uploads");
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix);
  },
});

const upload = multer({ storage: storage });

router.post("/addDoctors", upload.single("image"), async (req, res) => {
  try {
    const { name, speciality, experienceYears } = req.body;
    const image = req.file ? req.file.path : null;

    if (!name || !speciality || !image || !experienceYears) {
      return res.status(400).send("All fields are required");
    }

    const newDoctor = new Doctor({
      name,
      speciality,
      image,
      experienceYears,
    });

    await newDoctor.save();
    res
      .status(201)
      .send({ message: "Doctor added successfully", doctor: newDoctor });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

router.get("/getDoctors", async (req, res) => {
  try {
    const doctors = await Doctor.find();
    res.status(200).send({ doctors });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

router.get("/getDoctor/:id", async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).send({ message: "Doctor not found" });
    }
    res.status(200).send({ doctor });
  } catch (error) {
    res.status(500).send({ message: error.message });
  }
});

module.exports = router;
