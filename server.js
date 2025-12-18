import express from 'express'
import cors from 'cors'
import connectDB from './config/connectDB.js'
import userRouter from './router/userRoutes.js'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json())
app.use(cors('*'))
app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

const PORT = process.env.PORT

app.use('/api/users', userRouter)

connectDB()

app.listen(PORT, () => {
    console.log(`backend qaldirildi, port:${PORT}`);
})