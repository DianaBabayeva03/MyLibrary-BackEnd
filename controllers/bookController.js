import bookModel from "../models/bookModel.js";

const createBook = async (req, res) => {
    try {
        const {bookTitle, bookAuthor, bookGenre, bookYear, isbnCode, notes,bookRating, bookCover} = req.body;

        const newBook = await bookModel.create({
            bookTitle,
            bookAuthor,
            bookGenre,
            bookYear,
            isbnCode,
            notes,
            bookCover,
            bookRating,
            user: req.user._id,
        });

        res.status(201).json(newBook);
    } catch (err) {
        console.log(err);
        res.status(500).json({message:"Kitab yaradilarken xeta bash vermishdir:", error: err.message});
    }
}

const getUserBooks = async (req, res) => {
    try {
        const books = await bookModel.find({user: req.user._id}).sort({createdAt: -1});
        res.status(200).json(books)
    } catch (err) {
        console.log(err);
        res.status(500).json({message:"kitablari getirmek mumkun olmadi", error: err.message})
        
    }
}

const deleteBook = async (req, res) => {
  try {
    const { id } = req.params;

    await bookModel.findByIdAndDelete(id);

    res.status(200).json({ message: "Kitab silindi." });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Kitab silinmedi.", error: err.message });
    }
};

export {createBook, getUserBooks, deleteBook};