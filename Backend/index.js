import express from 'express';
import dotenv from 'dotenv';
import connectDb from './config/db.js';
import authRouter from './routes/auth.routes.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import messageRouter from './routes/message.routes.js';
import { app, server } from './socket/socket.js';
import path from 'path';

dotenv.config();

const port = process.env.PORT || 8000;

app.use(cors({
    origin: ['https://realtime-chatapplication-gn97.onrender.com'],
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Serve static files from public folder
const __dirname = path.resolve();
app.use("/public", express.static(path.join(__dirname, "public")));

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/messages", messageRouter);

app.get("/", (req, res) => {
    res.send("API Working ");
});

// Use server.listen instead of app.listen for Socket.io
server.listen(port, () => {
    connectDb();
    console.log(`Server is running on port ${port}`);
});