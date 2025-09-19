import express from "express";
import { jwtCheck, fetchUserInfo } from "../middlewares/middlewares.js";
import {generateCourse} from "../controllers/aiController.js"

const router = express.Router();

// Generate course with AI
router.post("/generate", jwtCheck, fetchUserInfo, generateCourse);

export default router;
