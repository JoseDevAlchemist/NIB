import express from "express";
import { createProperty } from "../Controllers/propertyController.js";
import { protect } from "../Middleware/Auth.js";

const router = express.Router();

router.post("/properties", protect, createProperty);

export default router;
