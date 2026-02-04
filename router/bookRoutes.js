import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import {createBook, deleteBook, getUserBooks} from '../controllers/bookController.js'

const router = express.Router()

router.route('/newBook').post(authMiddleware, createBook)

router.route('/getUserBooks').get(authMiddleware, getUserBooks)

router.delete("/deleteBook/:id", authMiddleware, deleteBook);

export default router