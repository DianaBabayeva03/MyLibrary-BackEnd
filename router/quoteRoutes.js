import express from "express";
import  authMiddleware  from "../middleware/authMiddleware.js";
import { createQuote, deleteQuote, getAllQuotes } from "../controllers/quoteController.js";

const router = express.Router();

router.route('/newQuote').post(authMiddleware, createQuote)

router.route('/getAllQuotes').get(authMiddleware, getAllQuotes)

router.route('/deleteQuote/:id').delete(authMiddleware, deleteQuote)


export default router;