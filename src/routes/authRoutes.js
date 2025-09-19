import express from "express";
import { User } from "../models/user.js";
import {signup} from "../controllers/authController.js"

const router = express.Router();

router.post("/signup", signup);


export default router;
