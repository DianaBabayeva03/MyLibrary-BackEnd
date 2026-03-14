import dotenv from 'dotenv';
import express from 'express'
import cors from 'cors'
import connectDB from './config/connectDB.js'
import userRouter from './router/userRoutes.js'
import cookieParser from 'cookie-parser'
import bookRouter from './router/bookRoutes.js'
import path from "path"
import quoteRouter from './router/quoteRoutes.js'
const app = express()

app.use(express.json())

const __dirname = path.resolve();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use(cors({
  origin: [
    "http://localhost:3000", // local development üçün
    "https://my-library-next-hy11ojzzr-dianababayeva03s-projects.vercel.app", // deployed frontend
  ],
  credentials: true
}));


app.use(express.urlencoded({extended:true}))
app.use(cookieParser())

const PORT = process.env.PORT

app.use('/readora/users', userRouter)
app.use('/readora/books', bookRouter)
app.use('/readora/quotes', quoteRouter)

connectDB()

app.listen(PORT, () => {
    console.log(`backend qaldirildi, port:${PORT}`);
})