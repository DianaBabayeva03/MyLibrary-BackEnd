import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import createBook from '../controllers/bookController.js'

const router = express.Router()

router.route('/newBook').post(authMiddleware, createBook)

export default router