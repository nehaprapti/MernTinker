import express from "express";
import { getAllNotes } from "../controllers/notes_controllers.js";
import { getNoteById } from "../controllers/notes_controllers.js";
import { createNotes } from "../controllers/notes_controllers.js";
import { deleteNotes } from "../controllers/notes_controllers.js";
import { updateNotes } from "../controllers/notes_controllers.js";

const router = express.Router();

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post ("/", createNotes);

router.delete ("/:id", deleteNotes);

router.put ("/:id", updateNotes);

export default router;  
