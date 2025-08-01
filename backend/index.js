import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
import connectdb from './config/db.js';
import userRouter from './routes/user.routes.js';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import useRouter from './routes/use.routes.js';
import geminiResponse from './gemini.js';


const app = express();
const PORT = process.env.PORT || 3000 ;
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: 'https://virtualassistance-1-frontend.onrender.com', // Adjust this to your frontend URL
  credentials: true, // Allow credentials (cookies, authorization headers, etc.)
}))


app.use("/api/auth", userRouter);
app.use("/api/user", useRouter);



app.listen(PORT, () => {
    connectdb()
  console.log(`Server is running on port ${PORT}`);
});

