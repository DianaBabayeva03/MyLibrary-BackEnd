import express from "express";
import protect from "../middleware/authMiddleware.js";
import {
  getAuthors,
  getAuthorBooks,
  getAuthorNotes,
  createAuthorNote,
  deleteAuthorNote,
} from "../controllers/authorController.js";

const router = express.Router();

// Müəlliflər siyahısı (kitablardan avtomatik)
router.get("/", protect, getAuthors);

// Müəllifin kitabları və qeydləri — :name = URL encoded müəllif adı
router.get("/:name/books",            protect, getAuthorBooks);
router.get("/:name/notes",            protect, getAuthorNotes);
router.post("/:name/notes",           protect, createAuthorNote);
router.delete("/:name/notes/:noteId", protect, deleteAuthorNote);

export default router;