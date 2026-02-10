import mongoose from "mongoose";

const bookSchema = mongoose.Schema(
  {
    bookTitle: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    bookAuthor: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 50,
    },
    bookGenre: {
      type: String,
      required: true,
      trim: true,
    },
    bookYear: {
      type: Number,
      max: new Date().getFullYear(),
    },
    isbnCode: {
      type: String,
      maxlength: 13,
    },
    notes: {
      type: String,
      required: true,
      minlength: 5,
    },
    bookCover: {
      type: String,
      default: "https://upittpress.org/wp-content/themes/pittspress/images/no_cover_available.png",
    },
    bookRating: {
      type: Number,
      default: 0, // sonradan elave etdiyim uchun evvelkilerde prblm yaranmasin deye 0 etmishem
    },
    bookStatus: {
      type: String,
      default: "Oxuyacağam"
    },
    bookPageCount: {
      type: Number,
      default: 0,
    },
    readingPage: {
      type:Number,
      default: 0,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "userModel",
      required: true,
    },
  },
  { timestamps: true }
);

const bookModel = mongoose.model("books", bookSchema);
export default bookModel;