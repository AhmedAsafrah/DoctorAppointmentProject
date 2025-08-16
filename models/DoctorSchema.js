const mongoose = require("mongoose");

const DoctorSchema = new mongoose.Schema(
  {
    name: String,
    speciality: String,
    image: String,
    experienceYears: Number,
  },
  {
    timestamps: true,
  }
);

const Doctor = mongoose.model("Doctor", DoctorSchema);
module.exports = Doctor;