import quoteModel from "../models/quoteModel.js";


const createQuote = async (req, res) => {
  try {
    const { bookQuote, bookPageNumber, bookId } = req.body;

    if (!bookQuote || !bookId) {
      return res.status(400).json({error:"book ve bookQuote mutleqdir"});
    };

    const newQuote = await quoteModel.create({
      bookQuote,
      bookPageNumber,
      createdBy: req.user._id,
      book: bookId,
    });

    res.status(201).json(newQuote);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "quote yaradilarken xeta bash verdi:", error: error.message});   
  }
}

const getAllQuotes = async (req, res) => {
  try {
    const quotes = await quoteModel.find({createdBy: req.user._id}).sort({ createdAt: -1 })
    .populate({
        path: "book",
        select: "bookTitle bookCover bookAuthor",
      })
      .populate({
        path: "createdBy",
        select: "name avatar",
      });

    res.status(200).json(quotes);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Quotes-ları alarkən xəta baş verdi", error: error.message });
  }
};

const deleteQuote = async (req, res) => {
  try {
    const {id} = req.params;
    await quoteModel.findByIdAndDelete({
      _id: id,
      createdBy: req.user._id

    });

    res.status(200).json({ message:"quotes silindi"});
  } catch (error) {
    console.log(error);
    res.status(500).json({message:"quotes silinmedi", error: error.message});
    
  }
}

export {createQuote, getAllQuotes, deleteQuote};