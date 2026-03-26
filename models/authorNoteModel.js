import mongoose from "mongoose";

const authorNoteSchema = mongoose.Schema(
  {
    authorName: {
      type: String,
      required: true,
      trim: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
      required: true,
    },
    title: {
      type: String,
      default: "",
      trim: true,
    },
    content: {
      type: String,
      required: [true, "Qeyd mətni tələb olunur"],
      trim: true,
    },
    type: {
      type: String,
      enum: ["note", "quote"],
      default: "note",
    },
  },
  { timestamps: true }
);

const authorNoteModel = mongoose.model("authornotes", authorNoteSchema);
export default authorNoteModel;