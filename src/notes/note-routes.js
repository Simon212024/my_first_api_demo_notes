import express from "express";
import NotesController from "./note-controller.js";
import { createNoteSchema, mongoIdSchema, updateNoteSchema } from "../validators/note_validator.js";
import validate from "../middlewares/validate_middleware.js";
import { protect } from "../middlewares/auth_middleware.js";

const router = express.Router();

/**
 * @route   GET /api/notes
 * @desc    Get all notes
 */
router.get(protect, "/", NotesController.getAllNotes);

/**
 * @route   GET /api/notes/:noteId
 * @desc    Get a single note by ID
 */
router.get(protect, "/:noteId",validate(mongoIdSchema) ,NotesController.getNote);

/**
 * @route   POST /api/notes
 * @desc    Create a new note
 */
router.post(protect, "/", validate(createNoteSchema),NotesController.createNewNote);

/**
 * @route   PATCH /api/notes/:noteId
 * @desc    Update an existing note
 */
router.patch(protect, "/:noteId",validate(mongoIdSchema),validate(updateNoteSchema), NotesController.updateOldNote);

/**
 * @route   DELETE /api/notes/:noteId
 * @desc    Delete a note
 */
router.delete(protect, "/:noteId",validate(mongoIdSchema), NotesController.deleteOldNote);

export default router;