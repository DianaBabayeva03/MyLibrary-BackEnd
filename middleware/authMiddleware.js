import jwt from 'jsonwebtoken'
import userModel from '../models/userModel.js'

const userControl = async (req, res, next) => {
    let token

    token = req.cookies.jwt

    if (!token) return res.status(401).json({ message: 'Token tapilmadi' })


    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        req.user = await userModel.findById(decoded.id).select('-password')

        next()
    } catch (error) {
        console.log(error);
        return res.status(401).json({ message: 'Token yanlisdir veya bitib' })
    }
}

export default userControl