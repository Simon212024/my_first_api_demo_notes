import NoteService from "./note-service.js";
import catchAsync from "../utils/catchAsync.js";

/**
 * NotesController
 * Handles HTTP requests and responses.
 * Delegates business logic to the NoteService layer.
 */
class NotesController {

  /**
   * GET /api/notes
   * Fetch all notes from the database
   */
  getAllNotes = catchAsync(async (req, res, next) => {
    const userId = req.user._id;
    const data = await NoteService.fetchAllNotes(userId);

    res.status(200).json({
      status: "success",
      results: data.length,
      data: data,
    });
  });

  /**
   * GET /api/notes/:noteId
   * Fetch a single note using its ID
   */
  getNote = catchAsync(async (req, res, next) => {
    const { noteId } = req.params;
    const userId = req.user._id;

    const data = await NoteService.fetchNote(noteId, userId);

    if (!data) {
      return res.status(404).json({
        status: "fail",
        message: "Note not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: data,
    });
  });

  /**
   * POST /api/notes
   * Create a new note
   */
  createNewNote = catchAsync(async (req, res, next) => {
    const noteData = req.body;
        const userId = req.user._id;


    const createdNote = await NoteService.createNote(noteData);

    res.status(201).json({
      status: "success",
      data: createdNote,
    });
  });

  /**
   * PATCH /api/notes/:noteId
   * Update an existing note
   */
  updateOldNote = catchAsync(async (req, res, next) => {
    const { noteId } = req.params;
    const updateData = req.body;
        const userId = req.user._id;


    const updatedNote = await NoteService.updateNote(noteId, updateData);

    if (!updatedNote) {
      return res.status(404).json({
        status: "fail",
        message: "Note not found",
      });
    }

    res.status(200).json({
      status: "success",
      data: updatedNote,
    });
  });

  /**
   * DELETE /api/notes/:noteId
   * Remove a note from the database
   */
  deleteOldNote = catchAsync(async (req, res, next) => {
    const { noteId } = req.params;
        const userId = req.user._id;


    const deletedNote = await NoteService.deleteNote(noteId);

    if (!deletedNote) {
      return res.status(404).json({
        status: "fail",
        message: "Note not found",
      });
    }

    res.status(204).json();
  });
}

export default new NotesController();