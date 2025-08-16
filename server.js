const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const UserRoutes = require("./routes/user");
const DoctorRoutes = require("./routes/doctor");
const AppointmentRoutes = require("./routes/appointment");
const DepartmentRoutes = require("./routes/department");

const app = express();

app.use(express.json());

dotenv.config();
const PORT = process.env.PORT || 3000;

connectDB();

app.use(cors());

app.use("/user", UserRoutes);
app.use("/doctor", DoctorRoutes);
app.use("/appointment", AppointmentRoutes);
app.use("/department", DepartmentRoutes);
app.use("/uploads", express.static("uploads"));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
