// import express from 'express'
// import authMiddleware from '../middleware/authMiddleware.js'
// import {createBook, deleteBook, getBookDetails, getUserBooks, updateBookStatus, updateProgress} from '../controllers/bookController.js'
// import multer from "multer"
// import path from "path"

// const router = express.Router()

// // ================= MULTER CONFIG =================
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "uploads/"); // serverde uploads qovluğuna dushecek
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname);
//     cb(null, Date.now() + ext); // unikal ad
//   },
// });

// const upload = multer({ storage });
// // ==================================================

// // router.route('/newBook').post(authMiddleware, createBook)
// router.route('/newBook').post(authMiddleware, upload.single("bookCover"), createBook);

// router.route('/getUserBooks').get(authMiddleware, getUserBooks)
// router.route('/getBookDetails/:id').get(authMiddleware, getBookDetails)

// router.delete("/deleteBook/:id", authMiddleware, deleteBook);

// router.put("/updateStatus/:id", authMiddleware, updateBookStatus);
// router.put("/updateProgress/:id", authMiddleware, updateProgress);

// export default router
// import express from 'express'
// import authMiddleware from '../middleware/authMiddleware.js'
// import {
//   createBook,
//   deleteBook,
//   getBookDetails,
//   getUserBooks,
//   updateBookStatus,
//   updateProgress
// } from '../controllers/bookController.js'

// import multer from "multer"
// import { CloudinaryStorage } from "multer-storage-cloudinary"
// import cloudinary from "../utils/cloudinary.js"
// import upload from '../utils/upload.js'

// const router = express.Router()




// router.route('/newBook').post(
//   authMiddleware,
//   upload.single("bookCover"), // eyni qalır
//   createBook
// );

// router.route('/getUserBooks').get(authMiddleware, getUserBooks)
// router.route('/getBookDetails/:id').get(authMiddleware, getBookDetails)

// router.delete("/deleteBook/:id", authMiddleware, deleteBook);

// router.put("/updateStatus/:id", authMiddleware, updateBookStatus);
// router.put("/updateProgress/:id", authMiddleware, updateProgress);

// export default router

import express from 'express'
import authMiddleware from '../middleware/authMiddleware.js'
import {
  createBook,
  deleteBook,
  getBookDetails,
  getUserBooks,
  updateBookStatus,
  updateProgress
} from '../controllers/bookController.js'

import upload from '../utils/upload.js'

const router = express.Router()

router.route('/newBook').post(
  authMiddleware,
  upload.single("bookCover"),
  createBook
)

router.route('/getUserBooks').get(authMiddleware, getUserBooks)
router.route('/getBookDetails/:id').get(authMiddleware, getBookDetails)

router.delete("/deleteBook/:id", authMiddleware, deleteBook)

router.put("/updateStatus/:id", authMiddleware, updateBookStatus)
router.put("/updateProgress/:id", authMiddleware, updateProgress)

export default router