import express from "express";
import cors from "cors";
import { connectToMongodb } from "./config/mongodb.js"; // Add `.js` at the end for ES modules

import connectCloudinary from "./config/cloudinary.js";
import adminRouter from "./routes/adminRoute.js";
import doctorRouter from "./routes/doctorRoute.js";
import userRouter from "./routes/userRoute.js";

import dotenv from "dotenv";

dotenv.config();

// app config
const app = express();
const port = 4000;

// database connection
connectToMongodb("mongodb://localhost:27017/prescripto").then(() => {
  console.log("Mongodb Connected");
});

// cloudinary connection
connectCloudinary();

// middlewares
app.use(express.json());
app.use(cors());

// api endpoints
app.use("/api/admin", adminRouter);
app.use("/api/doctor", doctorRouter);
app.use("/api/user", userRouter);

app.get("/", (req, res) => {
  res.send("API WORKING");
});

// start server
app.listen(port, () => console.log("Server started on port", port));
