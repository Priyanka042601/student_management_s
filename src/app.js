import express from "express";
import studentRoutes from "./routes/studentRoutes.js";
import {
  notFound,
  errorHandler
} from "./middleware/errorMiddleware.js";
import authRoutes from "./routes/authRoutes.js";

const app=express();

app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Welcome to Student Management System");
})

app.use("/api/students",studentRoutes);
app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;