import express from "express";
import {
  addDoctor,
  adminDashboard,
  allDoctors,
  appointmentCancel,
  appointmentsAdmin,
  loginAdmin,
} from "../controllers/adminController.js";
import upload from "../middlewares/multer.js";
import authAdmin from "../middlewares/authAdmin.js";
import { changeAvailablity } from "../controllers/doctorController.js";

const adminRouter = express.Router();

// Admin Login
adminRouter.post("/login", loginAdmin);

// To Add Doctor
adminRouter.post("/add-doctor", authAdmin, upload.single("image"), addDoctor);

// To get all doctors
adminRouter.post("/all-doctors", authAdmin, allDoctors);

// change availability
adminRouter.post("/change-availability", authAdmin, changeAvailablity);

// get all appointments
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);

// to cancel a appointment
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);

// to get dashboard data
adminRouter.get("/dashboard", authAdmin, adminDashboard);

export default adminRouter;
