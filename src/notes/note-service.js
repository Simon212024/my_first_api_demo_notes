import Note from "../models/note.js";
import AppError from "../utils/AppError.js";

/**
 * NoteService
 * Handles business logic and database operations.
 * Communicates directly with the Note model (MongoDB).
 */
class NoteService {

  /**
   * Fetch all notes
   */
  fetchAllNotes = async (userId) => {
    // Retrieve all notes from database
    const notes = await Note.find({author: userId});

    return notes;
  };

  /**
   * Fetch a single note by ID
   */
  fetchNote = async (noteId, userId) => {
        const note = await Note.findOne(noteId)

    if (!note) {
      throw new AppError("No note ID found ", 400)
    }

    if(note.author.toString() !== userId.toString()){
      throw new Error("You donot have permission to edit this note please", 403)
    }

    // Find note by MongoDB ObjectId
    //const note = await Note.findById(noteId);

    // If note not found, throw error
    

   note;
  };

  /**
   * Create a new note
   */
  createNote = async (data, userId) => {

    // Validate required fields
    

    // Create new note instance
   /* const newNote = new Note({
      title: title.trim(),
      content: content ? content.trim() : "",
      author: author.trim(),
      category,
      tags,
      isFavorite: isFavorite ,
      isPinned: isPinned ,
    });
*/
    const newNote = new Note({...data, author : userId});

    // Save to database
    const savedNote = await newNote.save();

    return savedNote;
  };

  /**
   * Delete a note by ID
   */
  deleteNote = async (noteId) => {
            const note = await Note.findOne(noteId)

    if(!note){
      throw new Error("Note not found", 404)
    }

    if(note.author.toString() !== userId.toString()){
      throw new Error("You donot have permission to delete this note please", 403)
    }
    if (!noteId) {
      throw new AppError("Note ID is required for deletion.",400);
    }

    const deletedNote = await Note.findByIdAndDelete(noteId);

    return deletedNote;
  };

  /**
   * Update an existing note
   */
  updateNote = async (noteId, data, userId) => {
    const note = await Note.findOne(noteId);

    if(!note){
      throw new Error("Note not found", 404)
    }

    if(note.author.toString() !== userId.toString()){
      throw new Error("You donot have permission to edit this note please", 403)
    }
    
    const updatedNote = await Note.findByIdAndUpdate(
      noteId,
      { $set: data }, // only update provided fields
      { new: true, runValidators: true } // return updated doc & validate schema
    );

    return updatedNote;
  };
}

export default new NoteService();