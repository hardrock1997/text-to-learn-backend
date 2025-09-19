import express from "express";
import cors from 'cors'
import { connectDB } from "./config/database.js"

import authRoutes from "./routes/authRoutes.js";
import courseRoutes from "./routes/courseRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";


const app = express();
app.use(cors())

app.use(express.json());

await connectDB()

app.use("/auth", authRoutes);
app.use("/courses", courseRoutes);
app.use("/ai", aiRoutes);

app.use((error,req,res,next)=>{
    const status = error.status||500
    const message=error.message||'Internal Server Error'
    res.status(status).send(message)
})

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));

