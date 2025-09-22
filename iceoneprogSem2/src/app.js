import express from "express";
import cors from "cors";
import morgan from "morgan";
import memeRouter from "./routes/memes.routes.js";

const server = express();

// Middleware
server.use(cors());
server.use(express.json());
server.use(morgan("tiny"));

// Health check / root endpoint
server.get("/", (_req, res) => {
  res.status(200).json({
    status: "online",
    service: "MemeStream Service",
  });
});

// Meme routes
server.use("/api/memes", memeRouter);

export default server;
