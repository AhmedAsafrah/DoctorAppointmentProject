const express = require("express");

const router = express.Router();
const { auth, adminOnly } = require("../auth/middleware");
const multer = require("multer");
const Department = require("../models/DepartmentSchema");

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

router.post(
  "/addDepartment",
  auth(),
  adminOnly,
  upload.single("image"),
  async (req, res) => {
    const { name, description } = req.body;
    const image = req.file ? req.file.path : null;

    if (!name) {
      return res.status(400).send({ message: "name is required" });
    }

    try {
      const newDepartment = new Department({
        name,
        description,
        image,
      });
      await newDepartment.save();
      res.status(201).send(newDepartment);
    } catch (error) {
      res.status(500).send({ message: "Error creating department", error });
    }
  }
);

module.exports = router;
