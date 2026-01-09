import dotenv from 'dotenv';
import express from 'express'
import cors from 'cors'
import connectDB from './config/connectDB.js'
import userRouter from './router/userRoutes.js'
import cookieParser from 'cookie-parser'

const app = express()

app.use(express.json())
// app.use(cors('*'))
// app.use(cors({ origin: '*' , credentials: true }))
app.use(cors({
  origin: 'http://localhost:3000', // frontend URL
  credentials: true
}));


app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

const PORT = process.env.PORT

// app.use('/readora/users', userRouter)
app.use('/readora/users', userRouter)


connectDB()

app.listen(PORT, () => {
    console.log(`backend qaldirildi, port:${PORT}`);
})