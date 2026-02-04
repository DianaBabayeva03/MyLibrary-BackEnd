import bookModel from "../models/bookModel.js";

const createBook = async (req, res) => {
    try {
        const {bookTitle, bookAuthor, bookGenre, bookYear, isbnCode, notes, bookCover} = req.body;

        const newBook = await bookModel.create({
            bookTitle,
            bookAuthor,
            bookGenre,
            bookYear,
            isbnCode,
            notes,
            bookCover,
            user: req.user._id,
        });

        res.status(201).json(newBook);
    } catch (err) {
        console.log(err);
        res.status(500).json({message:"Kitab yaradilarken xeta bash vermishdir:", error: err.message});
    }
}

export default createBook;