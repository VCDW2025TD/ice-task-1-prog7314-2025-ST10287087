import { Router } from "express";
import { addMeme, listMemes, fetchMemeById } from "../controllers/memes.controller.js";

const memeRouter = Router();

// Create a new meme
memeRouter.post("/", addMeme);

// Get all memes with filters/pagination
memeRouter.get("/", listMemes);

// Get a specific meme by ID
memeRouter.get("/:id", fetchMemeById);

export default memeRouter;
