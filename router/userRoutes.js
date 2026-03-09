import express from 'express'
import { createUser, getUser, loginUser, logoutUser, updatePassword, updateProfile } from '../controllers/userController.js'
import userControl from '../middleware/authMiddleware.js'

const router = express.Router()


router.route('/signup').post(createUser)
router.route('/login').post(loginUser)
router.route('/logout').post(logoutUser)
router.route('/updatePassword').post(userControl, updatePassword)

router.route('/updateProfile').put(userControl, updateProfile)

router.route('/getuser').get(userControl, getUser)

export default router