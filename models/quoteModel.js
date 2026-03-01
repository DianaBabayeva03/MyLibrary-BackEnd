import mongoose from "mongoose";

const quoteSchema = mongoose.Schema(
    {
        bookQuote: {
            type: String,
            required: true,
            trim: true,
            minlength: 2,
        },
        bookPageNumber: {
            type: Number,
            default: 0,
        },
        book: {
            required: true,
            ref: "books",
            type: mongoose.Schema.Types.ObjectId,
        },
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref:"user",
            required: true,
        }
    },
    {
        timestamps: true
    }
);

const quoteModel = mongoose.model("quotes", quoteSchema);
export default quoteModel;