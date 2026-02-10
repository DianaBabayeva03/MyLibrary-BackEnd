import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import {createBook, deleteBook, getBookDetails, getUserBooks, updateBookStatus, updateProgress} from '../controllers/bookController.js'

const router = express.Router()

router.route('/newBook').post(authMiddleware, createBook)

router.route('/getUserBooks').get(authMiddleware, getUserBooks)
router.route('/getBookDetails/:id').get(authMiddleware, getBookDetails)

router.delete("/deleteBook/:id", authMiddleware, deleteBook);

router.put("/updateStatus/:id", authMiddleware, updateBookStatus);
router.put("/updateProgress/:id", authMiddleware, updateProgress);

export default router