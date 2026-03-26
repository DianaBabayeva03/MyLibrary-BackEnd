import express from 'express'
import { createUser, getUser, loginUser, logoutUser, updatePassword, updateProfile } from '../controllers/userController.js'
import userControl from '../middleware/authMiddleware.js'
import multer from 'multer';
import path from "path"

const router = express.Router()

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + ext);
  },
});

const upload = multer({ storage });

router.route('/signup').post(createUser)
router.route('/login').post(loginUser)
router.route('/logout').post(logoutUser)
router.route('/updatePassword').post(userControl, updatePassword)

// router.route('/updateProfile').put(userControl, updateProfile)
router.route('/updateProfile').put(
  userControl,
  upload.single("avatar"),
  updateProfile
)

router.route('/getuser').get(userControl, getUser)

export default router