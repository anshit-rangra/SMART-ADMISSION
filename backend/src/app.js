import express from 'express';
import authRouter from "./routes/auth.routes.js"
import cookieParser from 'cookie-parser';
import functionRoutes from './routes/function.routes.js'
import authMiddleware from './middlewares/auth.middleware.js';
import cors from 'cors';
    

const app = express()

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true,
}))
app.use(express.json())
app.use(cookieParser())

app.use("/api/auth/", authRouter)
app.use("/api/func/", authMiddleware, functionRoutes)

export default app;