import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import express from "express";
import { connectDB } from "./config/db.js";
import userRoutes from "./routes/Routes.js";
import propertyRoutes from "./routes/propertRoutes.js";
dotenv.config();

const port = process.env.PORT;
connectDB();
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use("/api/users", userRoutes);
app.use("/api/property", propertyRoutes);

app.listen(port, () => console.log("server is  on  port", port));
