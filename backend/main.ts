import "reflect-metadata";
import "dotenv/config";
import express from "express";
import cookieParser from 'cookie-parser';
import cors from 'cors';

import authRouter from "./src/auth/auth.router.ts";

const app = express();
const PORT = process.env.PORT || 3000;

//config
app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true
}))
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());


//routes
app.use("/auth", authRouter);

//test route
app.get("/health", (_req, res) => {
    res.status(200).json({
        status: "OK",
        message: "Server is running"
    });
});

//server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});