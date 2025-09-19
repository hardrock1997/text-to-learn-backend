import express from "express";
import { jwtCheck, fetchUserInfo } from "../middlewares/middlewares.js";
import { courses } from "../controllers/courseController.js";

const router = express.Router();

router.get("/", jwtCheck, fetchUserInfo, courses);


export default router