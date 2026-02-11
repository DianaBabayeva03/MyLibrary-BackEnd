import bookModel from "../models/bookModel.js";

// const createBook = async (req, res) => {
//     try {
//         const {bookTitle, bookAuthor, bookGenre, bookYear, isbnCode, notes,bookRating, bookStatus, bookCover, bookPageCount} = req.body;

//         const newBook = await bookModel.create({
//             bookTitle,
//             bookAuthor,
//             bookGenre,
//             bookYear,
//             isbnCode,
//             notes,
//             bookCover,
//             bookRating,
//             bookStatus,
//             bookPageCount,
//             readingPage:0,
//             user: req.user._id,
//         });

//         res.status(201).json(newBook);
//     } catch (err) {
//         console.log(err);
//         res.status(500).json({message:"Kitab yaradilarken xeta bash vermishdir:", error: err.message});
//     }
// }
const createBook = async (req, res) => {
    try {
        const { bookTitle, bookAuthor, bookGenre, bookYear, isbnCode, notes, bookRating, bookStatus, bookPageCount } = req.body;

        // Multer faylı alır
        // const bookCover = req.file ? req.file.filename : "https://upittpress.org/wp-content/themes/pittspress/images/no_cover_available.png";

        const bookCover = req.file 
      ? `/uploads/${req.file.filename}`  // serverdəki path
      : "https://upittpress.org/wp-content/themes/pittspress/images/no_cover_available.png";

        const newBook = await bookModel.create({
            bookTitle,
            bookAuthor,
            bookGenre,
            bookYear,
            isbnCode,
            notes,
            bookCover,
            bookRating,
            bookStatus,
            bookPageCount,
            readingPage: 0,
            user: req.user._id,
        });

        res.status(201).json(newBook);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Kitab yaradilarken xeta bash vermishdir:", error: err.message });
    }
};


const getUserBooks = async (req, res) => {
    try {
        const books = await bookModel.find({user: req.user._id}).sort({createdAt: -1});
        res.status(200).json(books)
    } catch (err) {
        console.log(err);
        res.status(500).json({message:"kitablari getirmek mumkun olmadi", error: err.message})
        
    }
}

const getBookDetails = async (req, res) => {
    try {
        const {id} = req.params;
        const book = await bookModel.findOne({
            _id:id,
            user: req.user.id,
        });
        if(!book) {
            return res.status(404).json({message: "Book not found"});
        }
        res.status(200).json({bookdetail: book});
    } catch (err) {
        res.status(500).json({message: err.message});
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

const updateBookStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { bookStatus } = req.body;

    const book = await bookModel.findOne({ _id: id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    book.bookStatus = bookStatus;

    if (bookStatus === "read") {
      book.readingPage = book.bookPageCount;
    }

    if (bookStatus === "reading" || bookStatus === "willRead") {
      book.readingPage = 0;
    }

    await book.save();

    res.status(200).json({ bookdetail: book });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


const updateProgress = async (req, res) => {
  try {
    const { id } = req.params;
    const { readingPage } = req.body;

    const book = await bookModel.findOne({ _id: id, user: req.user._id });
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    if (readingPage < 0 || readingPage > book.bookPageCount) {
      return res.status(400).json({
        message: "Oxunan səhifə sayı düzgün deyil",
      });
    }

    book.readingPage = readingPage;
    await book.save();

    res.status(200).json({
      message: "Reading progress updated",
      readingPage: book.readingPage,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export {createBook, getUserBooks, getBookDetails, deleteBook, updateBookStatus, updateProgress};