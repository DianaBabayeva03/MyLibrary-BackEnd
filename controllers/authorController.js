import authorNoteModel from "../models/authorNoteModel.js";
import bookModel from "../models/bookModel.js";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ─────────────────────────────────────────────
// GET /readora/authors
// Kitablardan unikal müəllifləri çək
// ─────────────────────────────────────────────
export const getAuthors = async (req, res) => {
  try {
    const books = await bookModel.find({ user: req.user._id }).select("bookAuthor bookCover");

    // Unikal müəlliflər + kitab sayı
    const authorMap = {};
    books.forEach((book) => {
      const name = book.bookAuthor?.trim();
      if (!name) return;
      if (!authorMap[name]) {
        authorMap[name] = { name, bookCount: 0 };
      }
      authorMap[name].bookCount++;
    });

    const authors = Object.values(authorMap).sort((a, b) =>
      a.name.localeCompare(b.name)
    );

    res.status(200).json({ authors });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────────
// GET /readora/authors/:name/books
// Həmin müəllifin kitabları (name = URL encoded ad)
// ─────────────────────────────────────────────
export const getAuthorBooks = async (req, res) => {
  try {
    const authorName = decodeURIComponent(req.params.name);

    const books = await bookModel
      .find({
        bookAuthor: { $regex: new RegExp(`^${authorName}$`, "i") },
        user: req.user._id,
      })
      .select("bookTitle bookCover bookStatus bookRating bookYear");

    const mapped = books.map((b) => ({
      _id: b._id,
      title: b.bookTitle,
      cover: b.bookCover,
      status: b.bookStatus,
      rating: b.bookRating,
      year: b.bookYear,
    }));

    res.status(200).json({ books: mapped });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────────
// GET /readora/authors/:name/notes
// ─────────────────────────────────────────────
export const getAuthorNotes = async (req, res) => {
  try {
    const authorName = decodeURIComponent(req.params.name);

    const notes = await authorNoteModel
      .find({ authorName, user: req.user._id })
      .sort({ createdAt: -1 });

    res.status(200).json({ notes });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────────
// POST /readora/authors/:name/notes
// ─────────────────────────────────────────────
export const createAuthorNote = async (req, res) => {
  try {
    const authorName = decodeURIComponent(req.params.name);
    const { title, content, type } = req.body;

    if (!content) {
      return res.status(400).json({ message: "Qeyd mətni tələb olunur" });
    }

    const note = await authorNoteModel.create({
      authorName,
      user: req.user._id,
      title: title || "",
      content,
      type: type || "note",
    });

    res.status(201).json({ note });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ─────────────────────────────────────────────
// DELETE /readora/authors/:name/notes/:noteId
// ─────────────────────────────────────────────
export const deleteAuthorNote = async (req, res) => {
  try {
    const note = await authorNoteModel.findOneAndDelete({
      _id: req.params.noteId,
      user: req.user._id,
    });

    if (!note) return res.status(404).json({ message: "Qeyd tapılmadı" });

    res.status(200).json({ message: "Qeyd silindi" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};