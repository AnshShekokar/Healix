import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import mongoose from 'mongoose'
import connectDB, { getLastDbError } from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import doctorRouter from './routes/doctorRoute.js'
import userRouter from './routes/userRoute.js'

// app config
const app = express()
const port = process.env.PORT || 4000

// middlewares
app.use(express.json())
app.use(cors())

const requireDbConnection = (req, res, next) => {
    if (mongoose.connection.readyState === 1) {
        return next()
    }
    return res.status(503).json({
        success: false,
        code: 'DB_UNAVAILABLE',
        message: 'Database is currently unavailable (MongoDB Atlas cluster may be paused or reconnecting). Please try again shortly.'
    })
}

// api endpoints
app.use('/api/admin', requireDbConnection, adminRouter)
app.use('/api/doctor', requireDbConnection, doctorRouter)
app.use('/api/user', requireDbConnection, userRouter)
// localhost:4000/api/admin/login
app.get('/', (req, res) => {
    res.send('API Working')
})

app.get('/api/health', async (req, res) => {
    if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
            success: false,
            dbConnected: false,
            dbState: mongoose.connection.readyState,
            message: getLastDbError() || 'Database not connected'
        })
    }

    try {
        await mongoose.connection.db.admin().ping()
        return res.status(200).json({
            success: true,
            dbConnected: true,
            dbState: mongoose.connection.readyState
        })
    } catch (error) {
        return res.status(503).json({
            success: false,
            dbConnected: false,
            dbState: mongoose.connection.readyState,
            message: error.message
        })
    }
})

connectCloudinary()
connectDB()
app.listen(port, () => console.log('Server Started on PORT ', port))
