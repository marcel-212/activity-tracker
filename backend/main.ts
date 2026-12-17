import "reflect-metadata";
import "dotenv/config";
import express from "express";
import cors from 'cors';

import authRouter from "./src/auth/auth.router.ts";
import activityRouter from './src/activity/activity.router.ts';
import profileRouter from './src/profile/profile.router.ts';

const app = express();
const PORT = process.env.PORT || 3000;

//config
const allowedOrigins = (process.env.FRONTEND_URL ?? '')
    .split(',')
    .map((origin) => origin.trim());

app.use(cors({
    origin: (origin, callback) => {
        // Expo Go (aplikacja natywna) nie wysyła Origin.
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error('CORS: Origin not allowed'));
        }
    },
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


//routes
app.use("/auth", authRouter);
app.use('/activity', activityRouter);
app.use('/profile', profileRouter);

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