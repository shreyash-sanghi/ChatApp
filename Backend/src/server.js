// server.js
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import AllRouter from "./routes/main.route.js";
import { app, server } from "./SocketIo/server.js";

// CORS Setup
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.options("*", cors());

app.use(express.json());
app.use(cookieParser());

// API Routes
app.use("/api", AllRouter);

export { server };
